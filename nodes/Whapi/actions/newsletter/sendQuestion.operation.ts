import type { IDataObject, INodeProperties, IExecuteFunctions } from 'n8n-workflow';
import { assertWhapiNewsletterId } from '../../helpers/whapiValidators';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';
import { assignIfDefined } from '../message/messageJson';
import { channelToProperty } from './newsletterFields';

const properties: INodeProperties[] = [
	channelToProperty,
	{
		displayName: 'Question',
		name: 'body',
		type: 'string',
		required: true,
		default: '',
		description: 'Question text',
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		options: [
			{
				displayName: 'Quoted Message ID',
				name: 'quoted',
				type: 'string',
				default: '',
			},
		],
	},
];

const displayOptions = {
	show: { resource: ['newsletter'], operation: ['sendQuestion'] },
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		const additionalFields = this.getNodeParameter('additionalFields', i, {}) as IDataObject;

		const body: IDataObject = {
			to: assertWhapiNewsletterId(this.getNodeParameter('to', i) as string, this.getNode(), i),
			body: this.getNodeParameter('body', i),
		};

		assignIfDefined(body, 'quoted', additionalFields.quoted);

		return (await apiRequest.call(
			this,
			'POST',
			'messages/question',
			body,
			undefined,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}