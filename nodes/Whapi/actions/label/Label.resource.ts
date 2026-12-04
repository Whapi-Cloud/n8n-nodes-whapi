import type { INodeProperties } from 'n8n-workflow';

import * as list from './list.operation';
import * as create from './create.operation';
import * as getAssociations from './getAssociations.operation';
import * as addAssociation from './addAssociation.operation';
import * as deleteAssociation from './deleteAssociation.operation';
import * as rename from './rename.operation';
import * as deleteLabel from './delete.operation';

export {
	list,
	create,
	getAssociations,
	addAssociation,
	deleteAssociation,
	rename,
	deleteLabel as delete,
};

export const description: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		options: [
			{
				name: 'Add Label Association',
				value: 'addAssociation',
				action: 'Add a label association',
			},
			{
				name: 'Create Label',
				value: 'create',
				action: 'Create a label',
			},
			{
				name: 'Delete Label',
				value: 'delete',
				action: 'Delete a label',
			},
			{
				name: 'Delete Label Association',
				value: 'deleteAssociation',
				action: 'Delete a label association',
			},
			{
				name: 'Get Labels',
				value: 'list',
				action: 'Get labels',
			},
			{
				name: 'Get Objects Associated with Label',
				value: 'getAssociations',
				action: 'Get objects associated with a label',
			},
			{
				name: 'Rename Label',
				value: 'rename',
				action: 'Rename a label',
			},
		],
		default: 'list',
		displayOptions: { show: { resource: ['label'] } },
	},
	...list.description,
	...create.description,
	...getAssociations.description,
	...addAssociation.description,
	...deleteAssociation.description,
	...rename.description,
	...deleteLabel.description,
];