import type { IDataObject, INodeProperties, IExecuteFunctions } from 'n8n-workflow';
import { assertWhapiMessageId, assertWhapiNewsletterId } from '../../helpers/whapiValidators';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';
import { newsletterIdProperty } from './newsletterFields';

const properties: INodeProperties[] = [
	newsletterIdProperty,
	{
		displayName: 'Message ID',
		name: 'messageId',
		type: 'string',
		required: true,
		default: '',
		description: 'Published channel message ID from <b>Get Newsletter Messages</b>',
	},
];

const displayOptions = {
	show: { resource: ['newsletter'], operation: ['labelPaidPartnership'] },
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		const newsletterId = assertWhapiNewsletterId(
			this.getNodeParameter('newsletterId', i) as string,
			this.getNode(),
			i,
		);
		const messageId = assertWhapiMessageId(
			this.getNodeParameter('messageId', i) as string,
			this.getNode(),
			i,
		);

		return (await apiRequest.call(
			this,
			'POST',
			`newsletters/${encodeURIComponent(newsletterId)}/messages/${encodeURIComponent(messageId)}/paid_partnership`,
			{},
			undefined,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}