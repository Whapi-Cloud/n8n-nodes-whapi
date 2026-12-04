import type { IDataObject, IExecuteFunctions } from 'n8n-workflow';
import { assertWhapiLabelId } from '../../helpers/whapiValidators';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';
import { labelIdProperty } from './labelFields';

const properties = [labelIdProperty];

const displayOptions = {
	show: { resource: ['label'], operation: ['getAssociations'] },
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		const labelId = assertWhapiLabelId(
			this.getNodeParameter('labelId', i) as string,
			this.getNode(),
			i,
		);

		return (await apiRequest.call(
			this,
			'GET',
			`labels/${encodeURIComponent(labelId)}`,
			{},
			undefined,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}