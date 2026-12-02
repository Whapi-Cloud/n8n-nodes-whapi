import type { IDataObject, INodeProperties, IExecuteFunctions } from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';
import { assertWhapiChatId } from '../../helpers/whapiValidators';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';
import { chatIdProperty } from './chatFields';

const properties: INodeProperties[] = [
	chatIdProperty,
	{
		displayName: 'Settings',
		name: 'settings',
		type: 'collection',
		placeholder: 'Add Setting',
		default: {},
		options: [
			{
				displayName: 'Disappearing Messages',
				name: 'ephemeral',
				type: 'options',
				options: [
					{ name: 'None', value: 'none' },
					{ name: 'Day', value: 'day' },
					{ name: 'Week', value: 'week' },
					{ name: 'Quarter', value: 'quarter' },
				],
				default: 'none',
				description: 'How long messages are stored in the chat',
			},
			{
				displayName: 'Mark Unread',
				name: 'mark_unread',
				type: 'boolean',
				default: false,
				description: 'Whether to mark the chat as unread (set to false to mark as read)',
			},
			{
				displayName: 'Mute Until',
				name: 'mute_until',
				type: 'number',
				default: 0,
				description:
					'Unix timestamp in milliseconds until the chat stays muted; use 0 to unmute',
			},
			{
				displayName: 'Pin',
				name: 'pin',
				type: 'boolean',
				default: false,
				description: 'Whether to pin the chat',
			},
		],
	},
];

const displayOptions = {
	show: { resource: ['chat'], operation: ['updateSettings'] },
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		const chatId = assertWhapiChatId(
			this.getNodeParameter('chatId', i) as string,
			this.getNode(),
			i,
		);
		const settings = this.getNodeParameter('settings', i, {}) as IDataObject;
		const body: IDataObject = {};

		if (settings.pin !== undefined && settings.pin !== '') {
			body.pin = settings.pin;
		}
		if (settings.mute_until !== undefined && settings.mute_until !== '') {
			body.mute_until = settings.mute_until;
		}
		if (settings.mark_unread !== undefined && settings.mark_unread !== '') {
			body.mark_unread = settings.mark_unread;
		}
		if (settings.ephemeral !== undefined && settings.ephemeral !== '') {
			body.ephemeral = settings.ephemeral;
		}

		if (Object.keys(body).length === 0) {
			throw new NodeOperationError(
				this.getNode(),
				'Add at least one setting (pin, mute until, mark unread, or disappearing messages).',
				{ itemIndex: i },
			);
		}

		return (await apiRequest.call(
			this,
			'PATCH',
			`chats/${encodeURIComponent(chatId)}`,
			body,
			undefined,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}