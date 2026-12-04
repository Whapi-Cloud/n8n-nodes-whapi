import type { INodeProperties } from 'n8n-workflow';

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
				description: 'Delete a message by ID',
				action: 'Delete a message',
			},
			{
				name: 'Forward Message',
				value: 'forward',
				description: 'Forward a message to another chat',
				action: 'Forward a message',
			},
			{
				name: 'Get Message',
				value: 'get',
				description: 'Get the message by ID',
				action: 'Get the message',
			},
			{
				name: 'Get Messages by Chat ID',
				value: 'listByChat',
				description: 'List messages in a chat',
				action: 'Get messages by chat ID',
			},
			{
				name: 'Mark Message as Read',
				value: 'markRead',
				description: 'Mark a message as read',
				action: 'Mark a message as read',
			},
			{
				name: 'React to Message',
				value: 'react',
				description: 'Add or remove a reaction',
				action: 'React to a message',
			},
			{
				name: 'Send Carousel Message',
				value: 'sendCarousel',
				description: 'Send a carousel message',
				action: 'Send a carousel message',
			},
			{
				name: 'Send Interactive Message',
				value: 'sendInteractive',
				description: 'Send buttons, lists, or product messages',
				action: 'Send an interactive message',
			},
			{
				name: 'Send Link Preview Message',
				value: 'sendLinkPreview',
				description: 'Send a link with a custom preview',
				action: 'Send a link preview message',
			},
			{
				name: 'Send Message',
				value: 'send',
				description: 'Send text or media (including voice)',
				action: 'Send a message',
			},
			{
				name: 'Send Poll Message',
				value: 'sendPoll',
				description: 'Send a poll',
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