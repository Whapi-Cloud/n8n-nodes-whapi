import type { IDataObject, IExecuteFunctions } from 'n8n-workflow';
import { assertWhapiNewsletterId } from '../../helpers/whapiValidators';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';
import { newsletterIdProperty } from './newsletterFields';

const properties = [newsletterIdProperty];

const displayOptions = {
	show: { resource: ['newsletter'], operation: ['subscribe'] },
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		const newsletterId = assertWhapiNewsletterId(
			this.getNodeParameter('newsletterId', i) as string,
			this.getNode(),
			i,
		);

		return (await apiRequest.call(
			this,
			'POST',
			`newsletters/${encodeURIComponent(newsletterId)}/subscription`,
			{},
			undefined,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}