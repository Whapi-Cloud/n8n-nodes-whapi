import type { INodeProperties } from 'n8n-workflow';

import { WHAPI_DOC_URLS } from '../../helpers/documentation';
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
				description:
					'See <a href="' + WHAPI_DOC_URLS.createProduct + '" target="_blank">create product</a>.',
				action: 'Create a catalog product',
			},
			{
				name: 'Get Products',
				value: 'list',
				description:
					'See <a href="' + WHAPI_DOC_URLS.getProducts + '" target="_blank">get products</a>.',
				action: 'Get catalog products',
			},
			{
				name: 'Get Products by Phone Number',
				value: 'listByPhone',
				description:
					'See <a href="' + WHAPI_DOC_URLS.getContactProducts + '" target="_blank">get products by contact</a>.',
				action: 'Get products by phone or chat ID',
			},
			{
				name: 'Update Product',
				value: 'update',
				description:
					'See <a href="' + WHAPI_DOC_URLS.updateProduct + '" target="_blank">update product</a>.',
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