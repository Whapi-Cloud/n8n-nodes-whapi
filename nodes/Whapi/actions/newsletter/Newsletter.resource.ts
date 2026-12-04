import type { INodeProperties } from 'n8n-workflow';

import { WHAPI_DOC_URLS } from '../../helpers/documentation';
import * as list from './list.operation';
import * as sendQuiz from './sendQuiz.operation';
import * as sendQuestion from './sendQuestion.operation';
import * as subscribe from './subscribe.operation';
import * as subscribeByInvite from './subscribeByInvite.operation';
import * as getMessages from './getMessages.operation';
import * as sendInvite from './sendInvite.operation';
import * as labelPaidPartnership from './labelPaidPartnership.operation';

export {
	list,
	sendQuiz,
	sendQuestion,
	subscribe,
	subscribeByInvite,
	getMessages,
	sendInvite,
	labelPaidPartnership,
};

export const description: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		options: [
			{
				name: 'Get Newsletter Messages',
				value: 'getMessages',
				description:
					'See <a href="' + WHAPI_DOC_URLS.getMessagesNewsletter + '" target="_blank">get newsletter messages</a>.',
				action: 'Get newsletter messages',
			},
			{
				name: 'Get Newsletters',
				value: 'list',
				description:
					'See <a href="' + WHAPI_DOC_URLS.getNewsletters + '" target="_blank">get newsletters</a>.',
				action: 'Get newsletters',
			},
			{
				name: 'Label Newsletter Message as Paid Partnership',
				value: 'labelPaidPartnership',
				description:
					'See <a href="' +
					WHAPI_DOC_URLS.addNewsletterMessagePaidPartnership +
					'" target="_blank">paid partnership label</a>.',
				action: 'Label a newsletter message as paid partnership',
			},
			{
				name: 'Send Newsletter Invite Link',
				value: 'sendInvite',
				description:
					'See <a href="' + WHAPI_DOC_URLS.sendNewsletterInvite + '" target="_blank">send newsletter invite</a>.',
				action: 'Send a newsletter invite link',
			},
			{
				name: 'Send Question Message',
				value: 'sendQuestion',
				description:
					'See <a href="' + WHAPI_DOC_URLS.sendMessageQuestion + '" target="_blank">send question message</a>.',
				action: 'Send a question message to a channel',
			},
			{
				name: 'Send Quiz Message',
				value: 'sendQuiz',
				description:
					'See <a href="' + WHAPI_DOC_URLS.sendMessageQuiz + '" target="_blank">send quiz message</a>.',
				action: 'Send a quiz message to a channel',
			},
			{
				name: 'Subscribe to Newsletter',
				value: 'subscribe',
				description:
					'See <a href="' + WHAPI_DOC_URLS.subscribeNewsletter + '" target="_blank">subscribe to newsletter</a>.',
				action: 'Subscribe to a newsletter',
			},
			{
				name: 'Subscribe to Newsletter by Invite Code',
				value: 'subscribeByInvite',
				description:
					'See <a href="' + WHAPI_DOC_URLS.subscribeNewsletterInvite + '" target="_blank">subscribe by invite code</a>.',
				action: 'Subscribe to a newsletter by invite code',
			},
		],
		default: 'list',
		displayOptions: { show: { resource: ['newsletter'] } },
	},
	...list.description,
	...sendQuiz.description,
	...sendQuestion.description,
	...subscribe.description,
	...subscribeByInvite.description,
	...getMessages.description,
	...sendInvite.description,
	...labelPaidPartnership.description,
];