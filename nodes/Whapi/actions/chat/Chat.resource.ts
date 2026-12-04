import type { INodeProperties } from 'n8n-workflow';

import * as list from './list.operation';
import * as deleteChat from './delete.operation';
import * as archive from './archive.operation';
import * as updateSettings from './updateSettings.operation';

export { list, deleteChat as delete, archive, updateSettings };

export const description: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		options: [
			{
				name: 'Archive/Unarchive Chat',
				value: 'archive',
				action: 'Archive or unarchive a chat',
			},
			{
				name: 'Chat Settings Management',
				value: 'updateSettings',
				description: 'Pin, mute, read/unread, disappearing messages',
				action: 'Update chat settings',
			},
			{
				name: 'Delete Chat',
				value: 'delete',
				action: 'Delete a chat',
			},
			{
				name: 'Get Chats',
				value: 'list',
				action: 'Get chats',
			},
		],
		default: 'list',
		displayOptions: { show: { resource: ['chat'] } },
	},
	...list.description,
	...deleteChat.description,
	...archive.description,
	...updateSettings.description,
];