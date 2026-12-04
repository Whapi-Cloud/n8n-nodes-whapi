import type { INodeProperties } from 'n8n-workflow';

import { WHAPI_DOC_URLS } from '../../helpers/documentation';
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
				description:
					'See <a href="' + WHAPI_DOC_URLS.addLabelAssociation + '" target="_blank">add label association</a>.',
				action: 'Add a label association',
			},
			{
				name: 'Create Label',
				value: 'create',
				description:
					'See <a href="' + WHAPI_DOC_URLS.createLabel + '" target="_blank">create label</a>.',
				action: 'Create a label',
			},
			{
				name: 'Delete Label',
				value: 'delete',
				description:
					'See <a href="' + WHAPI_DOC_URLS.deleteLabel + '" target="_blank">delete label</a>.',
				action: 'Delete a label',
			},
			{
				name: 'Delete Label Association',
				value: 'deleteAssociation',
				description:
					'See <a href="' + WHAPI_DOC_URLS.deleteLabelAssociation + '" target="_blank">delete label association</a>.',
				action: 'Delete a label association',
			},
			{
				name: 'Get Labels',
				value: 'list',
				description:
					'See <a href="' + WHAPI_DOC_URLS.getLabels + '" target="_blank">get labels</a>.',
				action: 'Get labels',
			},
			{
				name: 'Get Objects Associated with Label',
				value: 'getAssociations',
				description:
					'See <a href="' + WHAPI_DOC_URLS.getLabelAssociations + '" target="_blank">label associations</a>.',
				action: 'Get objects associated with a label',
			},
			{
				name: 'Rename Label',
				value: 'rename',
				description:
					'See <a href="' + WHAPI_DOC_URLS.renameLabel + '" target="_blank">rename label</a>.',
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