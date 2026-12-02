import type { IDataObject, INodeProperties, IExecuteFunctions } from 'n8n-workflow';
import { assertWhapiChatId, assertWhapiContactAuthorFilter } from '../../helpers/whapiValidators';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';

const properties: INodeProperties[] = [
	{
		displayName: 'Chat ID',
		name: 'chatId',
		type: 'string',
		required: true,
		default: '',
		description:
			'Full WhatsApp Chat ID for this API call — not a bare phone number. Example for a private chat: <code>447911123456@s.whatsapp.net</code>. Groups use <code>…@g.us</code>. A number without <code>@…</code> often leads to HTTP 404 from Whapi.',
		hint: 'If you only have a phone number, append @s.whatsapp.net (e.g. 447911123456@s.whatsapp.net)',
		placeholder: '447911123456@s.whatsapp.net',
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		options: [
			{
				displayName: 'Author',
				name: 'author',
				type: 'string',
				default: '',
				description: 'Filter by author contact ID',
			},
			{
				displayName: 'Count',
				name: 'count',
				type: 'number',
				typeOptions: { minValue: 1, maxValue: 500 },
				default: 100,
			},
			{
				displayName: 'From Me',
				name: 'from_me',
				type: 'boolean',
				default: false,
				description:
					'Whether to return only messages sent by this channel (if false, only incoming)',
			},
			{
				displayName: 'Normal Types Only',
				name: 'normal_types',
				type: 'boolean',
				default: true,
				description: 'Whether to exclude system messages (if false, include system messages)',
			},
			{
				displayName: 'Offset',
				name: 'offset',
				type: 'number',
				typeOptions: { minValue: 0 },
				default: 0,
			},
			{
				displayName: 'Sort',
				name: 'sort',
				type: 'options',
				options: [
					{ name: 'Ascending', value: 'asc' },
					{ name: 'Descending', value: 'desc' },
				],
				default: 'desc',
			},
			{
				displayName: 'Time From',
				name: 'time_from',
				type: 'number',
				default: 0,
				description: 'Unix timestamp — start of range',
			},
			{
				displayName: 'Time To',
				name: 'time_to',
				type: 'number',
				default: 0,
				description: 'Unix timestamp — end of range',
			},
		],
	},
];

const displayOptions = {
	show: {
		resource: ['message'],
		operation: ['listByChat'],
	},
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		const chatId = assertWhapiChatId(
			this.getNodeParameter('chatId', i) as string,
			this.getNode(),
			i,
		);
		const additionalFields = this.getNodeParameter('additionalFields', i, {}) as IDataObject;
		const query: IDataObject = {};

		for (const key of [
			'count',
			'offset',
			'time_from',
			'time_to',
			'normal_types',
			'from_me',
			'sort',
		] as const) {
			const value = additionalFields[key];
			if (value !== undefined && value !== '' && value !== null) {
				query[key] = value;
			}
		}

		const author = additionalFields.author as string | undefined;
		if (author) {
			query.author = assertWhapiContactAuthorFilter(author, this.getNode(), i);
		}

		return (await apiRequest.call(
			this,
			'GET',
			`messages/list/${encodeURIComponent(chatId)}`,
			{},
			query,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}