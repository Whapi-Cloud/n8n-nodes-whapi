import type { IDataObject, INodeProperties, IExecuteFunctions } from 'n8n-workflow';
import { assertWhapiRecipient } from '../../helpers/whapiValidators';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';
import { parseJsonBodyParameter } from './messageJson';

const properties: INodeProperties[] = [
	{
		displayName: 'Recipient',
		name: 'to',
		type: 'string',
		required: true,
		default: '',
	},
	{
		displayName: 'Message JSON',
		name: 'messageJson',
		type: 'json',
		required: true,
		default: '{\n  "body": {\n    "cards": []\n  }\n}',
		description:
			'Carousel payload (body.cards, etc.) as required by the Whapi API. The recipient is taken from the field above.',
	},
];

const displayOptions = {
	show: {
		resource: ['message'],
		operation: ['sendCarousel'],
	},
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		const messageJson = parseJsonBodyParameter.call(this, 'messageJson', i);
		const body: IDataObject = {
			...messageJson,
			to: assertWhapiRecipient(this.getNodeParameter('to', i) as string, this.getNode(), i),
		};

		return (await apiRequest.call(this, 'POST', 'messages/carousel', body, undefined, undefined, {}, i)) as IDataObject;
	});
}