import type {
	IExecuteFunctions,
	INodeType,
	INodeTypeDescription,
} from 'n8n-workflow';
import { NodeConnectionTypes } from 'n8n-workflow';

import { WHAPI_ICON } from './constants';
import { router } from './actions/router';
import * as message from './actions/message/Message.resource';
import * as contact from './actions/contact/Contact.resource';
import * as customApi from './actions/custom/Custom.resource';
import * as community from './actions/community/Community.resource';
import * as chat from './actions/chat/Chat.resource';
import * as group from './actions/group/Group.resource';
import * as label from './actions/label/Label.resource';
import * as newsletter from './actions/newsletter/Newsletter.resource';
import * as product from './actions/product/Product.resource';
import * as status from './actions/status/Status.resource';
import * as account from './actions/account/Account.resource';

export class Whapi implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Whapi',
		name: 'whapi',
		icon: WHAPI_ICON,
		group: ['input'],
		version: [1],
		subtitle: '={{ $parameter["operation"] + ": " + $parameter["resource"] }}',
		description: 'Use whapi channel services',
		usableAsTool: true,
		defaults: {
			name: 'Whapi',
		},
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'whapiChannelApi',
				required: true,
				displayOptions: {
					show: {
						authentication: ['whapiChannelApi'],
					},
				},
			},
		],
		properties: [
			{
				displayName: 'Authentication',
				name: 'authentication',
				type: 'options',
				options: [
					{
						name: 'Access Token',
						value: 'whapiChannelApi',
					},
				],
				default: 'whapiChannelApi',
			},
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Account',
						value: 'account',
					},
					{
						name: 'Chat',
						value: 'chat',
					},
					{
						name: 'Community',
						value: 'community',
					},
					{
						name: 'Contact',
						value: 'contact',
					},
					{
						name: 'Custom API Call',
						value: 'customApi',
					},
					{
						name: 'Group',
						value: 'group',
					},
					{
						name: 'Label',
						value: 'label',
					},
					{
						name: 'Message',
						value: 'message',
					},
					{
						name: 'Newsletter',
						value: 'newsletter',
					},
					{
						name: 'Product',
						value: 'product',
					},
					{
						name: 'Status',
						value: 'status',
					},
				],
				default: 'message',
			},
			...account.description,
			...chat.description,
			...community.description,
			...contact.description,
			...customApi.description,
			...group.description,
			...label.description,
			...message.description,
			...newsletter.description,
			...product.description,
			...status.description,
		],
	};

	methods = {};

	async execute(this: IExecuteFunctions) {
		return await router.call(this);
	}
}
