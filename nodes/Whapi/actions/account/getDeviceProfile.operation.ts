import type { IDataObject, IExecuteFunctions } from 'n8n-workflow';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';

export const description: never[] = [];

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		return (await apiRequest.call(
			this,
			'GET',
			'users/profile',
			{},
			undefined,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}
