import type { INodeProperties } from 'n8n-workflow';

import { WHAPI_DOC_URLS } from '../../helpers/documentation';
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
				description:
					'See <a href="' + WHAPI_DOC_URLS.archiveChat + '" target="_blank">archive/unarchive chat</a>.',
				action: 'Archive or unarchive a chat',
			},
			{
				name: 'Chat Settings Management',
				value: 'updateSettings',
				description:
					'Pin, mute, read/unread, disappearing messages. See <a href="' +
					WHAPI_DOC_URLS.patchChat +
					'" target="_blank">patch chat</a>.',
				action: 'Update chat settings',
			},
			{
				name: 'Delete Chat',
				value: 'delete',
				description:
					'See <a href="' + WHAPI_DOC_URLS.deleteChat + '" target="_blank">delete chat</a>.',
				action: 'Delete a chat',
			},
			{
				name: 'Get Chats',
				value: 'list',
				description:
					'See <a href="' + WHAPI_DOC_URLS.getChats + '" target="_blank">get chats</a>.',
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