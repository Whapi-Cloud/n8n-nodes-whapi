import type { IDataObject, INodeProperties, IExecuteFunctions } from 'n8n-workflow';
import { assertWhapiNewsletterInviteCode, assertWhapiRecipient } from '../../helpers/whapiValidators';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';
import { assignIfDefined } from '../message/messageJson';
import { inviteCodeProperty } from './newsletterFields';

const properties: INodeProperties[] = [
	inviteCodeProperty,
	{
		displayName: 'Recipient',
		name: 'to',
		type: 'string',
		required: true,
		default: '',
		description: 'Phone or Chat ID to send the newsletter invite link to',
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		options: [
			{
				displayName: 'Body',
				name: 'body',
				type: 'string',
				default: '',
				description: 'Invite text; use %URL% for the invite link',
			},
			{
				displayName: 'Preview',
				name: 'preview',
				type: 'string',
				default: '',
				description: 'Base64 JPEG for small preview when preview type is thumbnail',
			},
			{
				displayName: 'Preview Type',
				name: 'preview_type',
				type: 'options',
				options: [
					{ name: 'Media', value: 'media' },
					{ name: 'Newsletter Picture', value: 'newsletter_picture' },
					{ name: 'None', value: 'none' },
					{ name: 'Style 1', value: 'style1' },
					{ name: 'Style 2', value: 'style2' },
					{ name: 'Style 3', value: 'style3' },
					{ name: 'Thumbnail', value: 'thumbnail' },
				],
				default: 'newsletter_picture',
			},
			{
				displayName: 'Title',
				name: 'title',
				type: 'string',
				default: '',
				description: 'Invite title; defaults to the newsletter title when empty',
			},
		],
	},
];

const displayOptions = {
	show: { resource: ['newsletter'], operation: ['sendInvite'] },
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		const inviteCode = assertWhapiNewsletterInviteCode(
			this.getNodeParameter('inviteCode', i) as string,
			this.getNode(),
			i,
		);
		const additionalFields = this.getNodeParameter('additionalFields', i, {}) as IDataObject;

		const body: IDataObject = {
			to: assertWhapiRecipient(this.getNodeParameter('to', i) as string, this.getNode(), i),
		};

		assignIfDefined(body, 'title', additionalFields.title);
		assignIfDefined(body, 'body', additionalFields.body);
		assignIfDefined(body, 'preview', additionalFields.preview);
		if (additionalFields.preview_type !== undefined && additionalFields.preview_type !== '') {
			body.preview_type = additionalFields.preview_type;
		}

		return (await apiRequest.call(
			this,
			'POST',
			`newsletters/link/${encodeURIComponent(inviteCode)}`,
			body,
			undefined,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}