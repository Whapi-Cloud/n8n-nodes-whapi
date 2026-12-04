import type { IDataObject, IExecuteFunctions } from 'n8n-workflow';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';

const properties: never[] = [];

const displayOptions = {
	show: { resource: ['label'], operation: ['list'] },
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		return (await apiRequest.call(
			this,
			'GET',
			'labels',
			{},
			undefined,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}