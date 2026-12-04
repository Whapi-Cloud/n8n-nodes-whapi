import type { IDataObject, INodeProperties, IExecuteFunctions } from 'n8n-workflow';
import { assertWhapiLabelId } from '../../helpers/whapiValidators';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';
import { LABEL_COLOR_OPTIONS, labelIdProperty } from './labelFields';

const properties: INodeProperties[] = [
	labelIdProperty,
	{
		displayName: 'Name',
		name: 'name',
		type: 'string',
		required: true,
		default: '',
		description: 'Label name',
	},
	{
		displayName: 'Color',
		name: 'color',
		type: 'options',
		required: true,
		options: [...LABEL_COLOR_OPTIONS],
		default: 'salmon',
		description: 'Label color',
	},
];

const displayOptions = {
	show: { resource: ['label'], operation: ['create'] },
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		const id = assertWhapiLabelId(
			this.getNodeParameter('labelId', i) as string,
			this.getNode(),
			i,
		);
		const name = this.getNodeParameter('name', i) as string;
		const color = this.getNodeParameter('color', i) as string;

		return (await apiRequest.call(
			this,
			'POST',
			'labels',
			{ id, name, color },
			undefined,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}