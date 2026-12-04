import type { IDataObject, INodeProperties, IExecuteFunctions } from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';
import { assignIfDefined } from '../message/messageJson';

const properties: INodeProperties[] = [
	{
		displayName: 'Story Type',
		name: 'storyType',
		type: 'options',
		options: [
			{ name: 'Media', value: 'media' },
			{ name: 'Text', value: 'text' },
		],
		default: 'text',
		description: 'Text status or media (image/video/audio URL, ID, or base64)',
	},
	{
		displayName: 'Caption',
		name: 'caption',
		type: 'string',
		default: '',
		description: 'Text for a text story, or optional caption under media',
	},
	{
		displayName: 'Media',
		name: 'media',
		type: 'string',
		default: '',
		description: 'Media URL, uploaded Media ID, or base64 payload',
		displayOptions: {
			hide: {
				storyType: ['text'],
			},
		},
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		options: [
			{
				displayName: 'Allow Reshare',
				name: 'allow_reshare',
				type: 'boolean',
				default: true,
				description: 'Whether viewers can reshare the story',
			},
			{
				displayName: 'Background Color',
				name: 'background_color',
				type: 'color',
				default: '#00000000',
				description: 'ARGB color for text stories',
			},
			{
				displayName: 'Caption Color',
				name: 'caption_color',
				type: 'color',
				default: '#FFFFFFFF',
				description: 'Text color for text stories',
			},
			{
				displayName: 'Contacts',
				name: 'contacts',
				type: 'string',
				typeOptions: { multipleValues: true },
				default: [],
				description: 'Recipients; omit to send to all contacts in the address book',
			},
			{
				displayName: 'Exclude Contacts',
				name: 'exclude_contacts',
				type: 'string',
				typeOptions: { multipleValues: true },
				default: [],
			},
			{
				displayName: 'Font Type',
				name: 'font_type',
				type: 'options',
				options: [
					{ name: 'Calistoga Regular', value: 'CALISTOGA_REGULAR' },
					{ name: 'Courierprime Bold', value: 'COURIERPRIME_BOLD' },
					{ name: 'Exo2 Extrabold', value: 'EXO2_EXTRABOLD' },
					{ name: 'Fb Script', value: 'FB_SCRIPT' },
					{ name: 'Morningbreeze Regular', value: 'MORNINGBREEZE_REGULAR' },
					{ name: 'System', value: 'SYSTEM' },
					{ name: 'System Bold', value: 'SYSTEM_BOLD' },
					{ name: 'System Text', value: 'SYSTEM_TEXT' },
				],
				default: 'SYSTEM',
			},
			{
				displayName: 'MIME Type',
				name: 'mime_type',
				type: 'string',
				default: '',
			},
		],
	},
];

const displayOptions = {
	show: { resource: ['status'], operation: ['create'] },
};

export const description = updateDisplayOptions(displayOptions, properties);

function contactList(raw: unknown): string[] {
	if (Array.isArray(raw)) {
		return raw.filter(Boolean) as string[];
	}
	return raw ? [String(raw)] : [];
}

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		const storyType = this.getNodeParameter('storyType', i) as string;
		const caption = this.getNodeParameter('caption', i) as string;
		const additionalFields = this.getNodeParameter('additionalFields', i, {}) as IDataObject;

		const body: IDataObject = {};

		if (storyType === 'media') {
			const media = (this.getNodeParameter('media', i) as string).trim();
			if (!media) {
				throw new NodeOperationError(this.getNode(), 'Media is required for a media story.', {
					itemIndex: i,
				});
			}
			body.media = media;
			assignIfDefined(body, 'caption', caption);
		} else {
			if (!caption.trim()) {
				throw new NodeOperationError(
					this.getNode(),
					'Caption is required for a text story (story text).',
					{ itemIndex: i },
				);
			}
			body.caption = caption;
		}

		assignIfDefined(body, 'background_color', additionalFields.background_color);
		assignIfDefined(body, 'caption_color', additionalFields.caption_color);
		assignIfDefined(body, 'mime_type', additionalFields.mime_type);
		if (additionalFields.font_type !== undefined && additionalFields.font_type !== '') {
			body.font_type = additionalFields.font_type;
		}
		if (additionalFields.allow_reshare !== undefined && additionalFields.allow_reshare !== '') {
			body.allow_reshare = additionalFields.allow_reshare;
		}

		const contacts = contactList(additionalFields.contacts);
		if (contacts.length) {
			body.contacts = contacts;
		}
		const excludeContacts = contactList(additionalFields.exclude_contacts);
		if (excludeContacts.length) {
			body.exclude_contacts = excludeContacts;
		}

		return (await apiRequest.call(
			this,
			'POST',
			'stories',
			body,
			undefined,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}