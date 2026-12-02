import type { IDataObject, INodeProperties, IExecuteFunctions } from 'n8n-workflow';
import {
	assertWhapiMessageId,
	assertWhapiRecipient,
} from '../../helpers/whapiValidators';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';
import { assignIfDefined } from './messageJson';

const properties: INodeProperties[] = [
	{
		displayName: 'Message ID',
		name: 'messageId',
		type: 'string',
		required: true,
		default: '',
	},
	{
		displayName: 'Recipient',
		name: 'to',
		type: 'string',
		required: true,
		default: '',
		description: 'Chat ID or phone number to forward the message to',
	},
	{
		displayName: 'Force',
		name: 'force',
		type: 'boolean',
		default: true,
		description: 'Whether to force forward the message',
	},
];

const displayOptions = {
	show: {
		resource: ['message'],
		operation: ['forward'],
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
			to: assertWhapiRecipient(this.getNodeParameter('to', i) as string, this.getNode(), i),
		};
		assignIfDefined(body, 'force', this.getNodeParameter('force', i));

		return (await apiRequest.call(
			this,
			'POST',
			`messages/${encodeURIComponent(messageId)}`,
			body,
			undefined,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}