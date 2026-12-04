import type { IDataObject, INodeProperties, IExecuteFunctions } from 'n8n-workflow';
import { assertWhapiMessageId } from '../../helpers/whapiValidators';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';

const properties: INodeProperties[] = [
	{
		displayName: 'Message ID',
		name: 'messageId',
		type: 'string',
		required: true,
		default: '',
		description: 'Story message ID from publish response or <b>Get List of Statuses</b>',
	},
];

const displayOptions = {
	show: { resource: ['status'], operation: ['getStatistic'] },
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		const messageId = assertWhapiMessageId(
			this.getNodeParameter('messageId', i) as string,
			this.getNode(),
			i,
		);

		return (await apiRequest.call(
			this,
			'GET',
			`statuses/${encodeURIComponent(messageId)}`,
			{},
			undefined,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}