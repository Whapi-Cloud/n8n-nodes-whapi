import type { IDataObject, INodeProperties, IExecuteFunctions } from 'n8n-workflow';
import { assertWhapiLabelId } from '../../helpers/whapiValidators';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';
import { labelIdProperty } from './labelFields';

const properties: INodeProperties[] = [
	labelIdProperty,
	{
		displayName: 'Name',
		name: 'name',
		type: 'string',
		required: true,
		default: '',
		description: 'New label name',
	},
];

const displayOptions = {
	show: { resource: ['label'], operation: ['rename'] },
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		const labelId = assertWhapiLabelId(
			this.getNodeParameter('labelId', i) as string,
			this.getNode(),
			i,
		);
		const name = this.getNodeParameter('name', i) as string;

		return (await apiRequest.call(
			this,
			'PATCH',
			`labels/${encodeURIComponent(labelId)}`,
			{ name },
			undefined,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}