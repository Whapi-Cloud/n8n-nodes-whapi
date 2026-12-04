import type { IDataObject, IExecuteFunctions } from 'n8n-workflow';
import { assertWhapiChatId, assertWhapiLabelId } from '../../helpers/whapiValidators';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';
import { associationIdProperty, labelIdProperty } from './labelFields';

const properties = [labelIdProperty, associationIdProperty];

const displayOptions = {
	show: { resource: ['label'], operation: ['deleteAssociation'] },
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		const labelId = assertWhapiLabelId(
			this.getNodeParameter('labelId', i) as string,
			this.getNode(),
			i,
		);
		const associationId = assertWhapiChatId(
			this.getNodeParameter('associationId', i) as string,
			this.getNode(),
			i,
			'Chat ID',
		);

		return (await apiRequest.call(
			this,
			'DELETE',
			`labels/${encodeURIComponent(labelId)}/${encodeURIComponent(associationId)}`,
			{},
			undefined,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}