import type { INodeProperties } from 'n8n-workflow';

import { WHAPI_DOC_URLS } from '../../helpers/documentation';
import * as get from './get.operation';
import * as listByChat from './listByChat.operation';
import * as send from './send.operation';
import * as sendLinkPreview from './sendLinkPreview.operation';
import * as sendPoll from './sendPoll.operation';
import * as sendInteractive from './sendInteractive.operation';
import * as sendCarousel from './sendCarousel.operation';
import * as forward from './forward.operation';
import * as markRead from './markRead.operation';
import * as deleteMessage from './delete.operation';
import * as react from './react.operation';

export {
	get,
	listByChat,
	send,
	sendLinkPreview,
	sendPoll,
	sendInteractive,
	sendCarousel,
	forward,
	markRead,
	react,
};
export { deleteMessage as delete };

export const description: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		options: [
			{
				name: 'Delete Message',
				value: 'delete',
				description:
					'Delete a message by ID. See <a href="' +
					WHAPI_DOC_URLS.deleteMessage +
					'" target="_blank">delete message</a>.',
				action: 'Delete a message',
			},
			{
				name: 'Forward Message',
				value: 'forward',
				description:
					'Forward a message to another chat. See <a href="' +
					WHAPI_DOC_URLS.forwardMessage +
					'" target="_blank">forward message</a>.',
				action: 'Forward a message',
			},
			{
				name: 'Get Message',
				value: 'get',
				description:
					'Get the message by ID. See <a href="' +
					WHAPI_DOC_URLS.getMessage +
					'" target="_blank">retrieve chat history</a> and <a href="' +
					WHAPI_DOC_URLS.messageResync +
					'" target="_blank">resync missing messages</a>.',
				action: 'Get the message',
			},
			{
				name: 'Get Messages by Chat ID',
				value: 'listByChat',
				description:
					'List messages in a chat. See <a href="' +
					WHAPI_DOC_URLS.getMessagesByChatId +
					'" target="_blank">get messages by chat ID</a>.',
				action: 'Get messages by chat ID',
			},
			{
				name: 'Mark Message as Read',
				value: 'markRead',
				description:
					'Mark a message as read. See <a href="' +
					WHAPI_DOC_URLS.markMessageAsRead +
					'" target="_blank">mark message as read</a>.',
				action: 'Mark a message as read',
			},
			{
				name: 'React to Message',
				value: 'react',
				description:
					'Add or remove a reaction. See <a href="' +
					WHAPI_DOC_URLS.reactToMessage +
					'" target="_blank">react to message</a>.',
				action: 'React to a message',
			},
			{
				name: 'Send Carousel Message',
				value: 'sendCarousel',
				description:
					'Send a carousel message. See <a href="' +
					WHAPI_DOC_URLS.sendMessageCarousel +
					'" target="_blank">send carousel</a>.',
				action: 'Send a carousel message',
			},
			{
				name: 'Send Interactive Message',
				value: 'sendInteractive',
				description:
					'Send buttons, lists, or product messages. See <a href="' +
					WHAPI_DOC_URLS.sendMessageInteractive +
					'" target="_blank">send interactive</a>.',
				action: 'Send an interactive message',
			},
			{
				name: 'Send Link Preview Message',
				value: 'sendLinkPreview',
				description:
					'Send a link with a custom preview. See <a href="' +
					WHAPI_DOC_URLS.sendMessageLinkPreview +
					'" target="_blank">send link preview</a>.',
				action: 'Send a link preview message',
			},
			{
				name: 'Send Message',
				value: 'send',
				description:
					'Send text or media (including voice). See <a href="' +
					WHAPI_DOC_URLS.sending +
					'" target="_blank">sending messages</a>, <a href="' +
					WHAPI_DOC_URLS.sendingMedia +
					'" target="_blank">media</a>, and <a href="' +
					WHAPI_DOC_URLS.sendMessageVoice +
					'" target="_blank">voice</a>.',
				action: 'Send a message',
			},
			{
				name: 'Send Poll Message',
				value: 'sendPoll',
				description:
					'Send a poll. See <a href="' +
					WHAPI_DOC_URLS.sendMessagePoll +
					'" target="_blank">send poll</a>.',
				action: 'Send a poll message',
			},
		],
		default: 'send',
		displayOptions: {
			show: {
				resource: ['message'],
			},
		},
	},
	...get.description,
	...listByChat.description,
	...send.description,
	...sendLinkPreview.description,
	...sendPoll.description,
	...sendInteractive.description,
	...sendCarousel.description,
	...forward.description,
	...markRead.description,
	...deleteMessage.description,
	...react.description,
];