import type { INodeProperties } from 'n8n-workflow';

import * as request from './request.operation';

export { request };

export const description: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		options: [
			{
				name: 'Custom API Call',
				value: 'request',
				description: 'Call any Whapi gate endpoint',
				action: 'Make a custom API call',
			},
		],
		default: 'request',
		displayOptions: {
			show: {
				resource: ['customApi'],
			},
		},
	},
	...request.description,
];