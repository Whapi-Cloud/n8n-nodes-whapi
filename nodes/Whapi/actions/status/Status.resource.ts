import type { INodeProperties } from 'n8n-workflow';

import * as list from './list.operation';
import * as create from './create.operation';
import * as getStatistic from './getStatistic.operation';

export { list, create, getStatistic };

export const description: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		options: [
			{
				name: 'Create & Publish Status',
				value: 'create',
				action: 'Create and publish a status',
			},
			{
				name: 'Get List of Statuses',
				value: 'list',
				action: 'Get a list of statuses',
			},
			{
				name: 'Get Status Statistic',
				value: 'getStatistic',
				description: 'View/read records for your story',
				action: 'Get status statistics',
			},
		],
		default: 'list',
		displayOptions: { show: { resource: ['status'] } },
	},
	...list.description,
	...create.description,
	...getStatistic.description,
];