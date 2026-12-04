import type { INodeProperties } from 'n8n-workflow';

import { WHAPI_DOC_URLS } from '../../helpers/documentation';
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
				description:
					'See <a href="' + WHAPI_DOC_URLS.createStory + '" target="_blank">create &amp; publish story</a>.',
				action: 'Create and publish a status',
			},
			{
				name: 'Get List of Statuses',
				value: 'list',
				description:
					'See <a href="' + WHAPI_DOC_URLS.getStories + '" target="_blank">get list of stories</a>.',
				action: 'Get a list of statuses',
			},
			{
				name: 'Get Status Statistic',
				value: 'getStatistic',
				description:
					'View/read records for your story. See <a href="' +
					WHAPI_DOC_URLS.getMessageViewStatuses +
					'" target="_blank">get message or story view statuses</a>.',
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