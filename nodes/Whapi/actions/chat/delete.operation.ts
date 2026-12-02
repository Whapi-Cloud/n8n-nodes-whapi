import type { IDataObject, INodeProperties, IExecuteFunctions } from 'n8n-workflow';
import { assertWhapiChatId } from '../../helpers/whapiValidators';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';
import { chatIdProperty } from './chatFields';

const properties: INodeProperties[] = [chatIdProperty];

const displayOptions = {
	show: { resource: ['chat'], operation: ['delete'] },
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		const chatId = assertWhapiChatId(
			this.getNodeParameter('chatId', i) as string,
			this.getNode(),
			i,
		);

		return (await apiRequest.call(
			this,
			'DELETE',
			`chats/${encodeURIComponent(chatId)}`,
			{},
			undefined,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}