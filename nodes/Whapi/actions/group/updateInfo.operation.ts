import type { IDataObject, INodeProperties, IExecuteFunctions } from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';
import { assertWhapiCommunityGroupId } from '../../helpers/whapiValidators';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';
import { groupIdProperty } from './groupFields';

const properties: INodeProperties[] = [
	groupIdProperty,
	{
		displayName: 'Fields',
		name: 'fields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		options: [
			{
				displayName: 'Description',
				name: 'description',
				type: 'string',
				default: '',
				description: 'New group description',
			},
			{
				displayName: 'Subject',
				name: 'subject',
				type: 'string',
				default: '',
				description: 'New group name',
			},
		],
	},
];

const displayOptions = {
	show: { resource: ['group'], operation: ['updateInfo'] },
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		const groupId = assertWhapiCommunityGroupId(
			this.getNodeParameter('groupId', i) as string,
			this.getNode(),
			i,
			'Group ID',
		);
		const fields = this.getNodeParameter('fields', i, {}) as IDataObject;
		const body: IDataObject = {};

		if (fields.subject !== undefined && fields.subject !== '') {
			body.subject = fields.subject;
		}
		if (fields.description !== undefined && fields.description !== '') {
			body.description = fields.description;
		}

		if (Object.keys(body).length === 0) {
			throw new NodeOperationError(
				this.getNode(),
				'Add at least one field (subject or description).',
				{ itemIndex: i },
			);
		}

		return (await apiRequest.call(
			this,
			'PUT',
			`groups/${encodeURIComponent(groupId)}`,
			body,
			undefined,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}