import type { IDataObject, INodeProperties, IExecuteFunctions } from 'n8n-workflow';
import { assertWhapiContactId } from '../../helpers/whapiValidators';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from './contactExecute';

const properties: INodeProperties[] = [
	{
		displayName: 'Contact ID',
		name: 'contactId',
		type: 'string',
		required: true,
		default: '',
		description:
			'WhatsApp contact ID (phone number, or ID ending with @s.whatsapp.net / @lid)',
	},
];

const displayOptions = {
	show: {
		resource: ['contact'],
		operation: ['get'],
	},
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		const contactId = assertWhapiContactId(
			this.getNodeParameter('contactId', i) as string,
			this.getNode(),
			i,
		);

		return (await apiRequest.call(
			this,
			'GET',
			`contacts/${encodeURIComponent(contactId)}`,
			{},
			undefined,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}