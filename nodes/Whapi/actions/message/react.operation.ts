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
	},
	{
		displayName: 'Reaction',
		name: 'reaction',
		type: 'string',
		default: '',
		description: 'Emoji reaction. Leave empty to remove the reaction.',
	},
];

const displayOptions = {
	show: {
		resource: ['message'],
		operation: ['react'],
	},
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		const messageId = assertWhapiMessageId(
			this.getNodeParameter('messageId', i) as string,
			this.getNode(),
			i,
		);
		const body: IDataObject = {
			reaction: this.getNodeParameter('reaction', i),
		};

		return (await apiRequest.call(
			this,
			'PUT',
			`messages/${encodeURIComponent(messageId)}/reaction`,
			body,
			undefined,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}