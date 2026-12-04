import type { INodeProperties } from 'n8n-workflow';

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
				action: 'Get newsletter messages',
			},
			{
				name: 'Get Newsletters',
				value: 'list',
				action: 'Get newsletters',
			},
			{
				name: 'Label Newsletter Message as Paid Partnership',
				value: 'labelPaidPartnership',
				action: 'Label a newsletter message as paid partnership',
			},
			{
				name: 'Send Newsletter Invite Link',
				value: 'sendInvite',
				action: 'Send a newsletter invite link',
			},
			{
				name: 'Send Question Message',
				value: 'sendQuestion',
				action: 'Send a question message to a channel',
			},
			{
				name: 'Send Quiz Message',
				value: 'sendQuiz',
				action: 'Send a quiz message to a channel',
			},
			{
				name: 'Subscribe to Newsletter',
				value: 'subscribe',
				action: 'Subscribe to a newsletter',
			},
			{
				name: 'Subscribe to Newsletter by Invite Code',
				value: 'subscribeByInvite',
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