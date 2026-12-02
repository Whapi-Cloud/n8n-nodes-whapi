import type { IDataObject, INodeProperties, IExecuteFunctions } from 'n8n-workflow';
import { assertWhapiRecipient } from '../../helpers/whapiValidators';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';
import { assignIfDefined } from './messageJson';

const properties: INodeProperties[] = [
	{
		displayName: 'Recipient',
		name: 'to',
		type: 'string',
		required: true,
		default: '',
	},
	{
		displayName: 'Title',
		name: 'title',
		type: 'string',
		required: true,
		default: '',
		description: 'Poll question',
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'string',
		typeOptions: { multipleValues: true },
		required: true,
		default: [],
		description: '2–12 poll options',
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		options: [
			{
				displayName: 'Selectable Options',
				name: 'count',
				type: 'options',
				options: [
					{ name: 'Single Choice', value: 1 },
					{ name: 'Multiple Choice', value: 0 },
				],
				default: 1,
				description: '1 = one option; 0 = any number',
			},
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
	show: {
		resource: ['message'],
		operation: ['sendPoll'],
	},
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		const additionalFields = this.getNodeParameter('additionalFields', i, {}) as IDataObject;
		const options = this.getNodeParameter('options', i) as unknown as string | string[];
		const optionList = Array.isArray(options) ? options : [options].filter(Boolean);

		const body: IDataObject = {
			to: assertWhapiRecipient(this.getNodeParameter('to', i) as string, this.getNode(), i),
			title: this.getNodeParameter('title', i),
			options: optionList,
		};

		if (additionalFields.count !== undefined && additionalFields.count !== '') {
			body.count = additionalFields.count;
		}
		assignIfDefined(body, 'quoted', additionalFields.quoted);

		return (await apiRequest.call(this, 'POST', 'messages/poll', body, undefined, undefined, {}, i)) as IDataObject;
	});
}