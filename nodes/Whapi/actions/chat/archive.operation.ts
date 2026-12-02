import type { IDataObject, INodeProperties, IExecuteFunctions } from 'n8n-workflow';
import { assertWhapiChatId } from '../../helpers/whapiValidators';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';
import { chatIdProperty } from './chatFields';

const properties: INodeProperties[] = [
	chatIdProperty,
	{
		displayName: 'Archive',
		name: 'archive',
		type: 'boolean',
		default: true,
		description: 'Whether to archive the chat (disable to unarchive)',
	},
];

const displayOptions = {
	show: { resource: ['chat'], operation: ['archive'] },
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		const chatId = assertWhapiChatId(
			this.getNodeParameter('chatId', i) as string,
			this.getNode(),
			i,
		);
		const archive = this.getNodeParameter('archive', i) as boolean;

		return (await apiRequest.call(
			this,
			'POST',
			`chats/${encodeURIComponent(chatId)}`,
			{ archive },
			undefined,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}