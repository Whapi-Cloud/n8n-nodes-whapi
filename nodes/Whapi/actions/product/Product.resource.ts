import type { INodeProperties } from 'n8n-workflow';

import * as list from './list.operation';
import * as listByPhone from './listByPhone.operation';
import * as create from './create.operation';
import * as update from './update.operation';

export { list, listByPhone, create, update };

export const description: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		options: [
			{
				name: 'Create Product',
				value: 'create',
				action: 'Create a catalog product',
			},
			{
				name: 'Get Products',
				value: 'list',
				action: 'Get catalog products',
			},
			{
				name: 'Get Products by Phone Number',
				value: 'listByPhone',
				action: 'Get products by phone or chat ID',
			},
			{
				name: 'Update Product',
				value: 'update',
				action: 'Update a catalog product',
			},
		],
		default: 'list',
		displayOptions: { show: { resource: ['product'] } },
	},
	...list.description,
	...listByPhone.description,
	...create.description,
	...update.description,
];