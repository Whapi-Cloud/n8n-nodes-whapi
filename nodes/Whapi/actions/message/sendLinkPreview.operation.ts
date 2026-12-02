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
		displayName: 'Body',
		name: 'body',
		type: 'string',
		required: true,
		default: '',
		description: 'Message text (must include the link)',
	},
	{
		displayName: 'Title',
		name: 'title',
		type: 'string',
		required: true,
		default: '',
		description: 'Title of the link preview',
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		options: [
			{
				displayName: 'Canonical URL',
				name: 'canonical',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Description',
				name: 'description',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Preview Image (Base64 JPEG)',
				name: 'preview',
				type: 'string',
				default: '',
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
		operation: ['sendLinkPreview'],
	},
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		const additionalFields = this.getNodeParameter('additionalFields', i, {}) as IDataObject;

		const body: IDataObject = {
			to: assertWhapiRecipient(this.getNodeParameter('to', i) as string, this.getNode(), i),
			body: this.getNodeParameter('body', i),
			title: this.getNodeParameter('title', i),
		};

		assignIfDefined(body, 'canonical', additionalFields.canonical);
		assignIfDefined(body, 'description', additionalFields.description);
		assignIfDefined(body, 'preview', additionalFields.preview);
		assignIfDefined(body, 'quoted', additionalFields.quoted);

		return (await apiRequest.call(this, 'POST', 'messages/link_preview', body, undefined, undefined, {}, i)) as IDataObject;
	});
}