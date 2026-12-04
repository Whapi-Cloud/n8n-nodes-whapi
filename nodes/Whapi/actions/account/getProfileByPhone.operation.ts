import type { IDataObject, INodeProperties, IExecuteFunctions } from 'n8n-workflow';
import { assertWhapiRecipient } from '../../helpers/whapiValidators';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';

const properties: INodeProperties[] = [
	{
		displayName: 'Phone or Chat ID',
		name: 'contactId',
		type: 'string',
		required: true,
		default: '',
		description: 'Phone number or Chat ID whose WhatsApp profile to load',
	},
];

const displayOptions = {
	show: { resource: ['account'], operation: ['getProfileByPhone'] },
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		const contactId = assertWhapiRecipient(
			this.getNodeParameter('contactId', i) as string,
			this.getNode(),
			i,
			'Phone or Chat ID',
		);

		return (await apiRequest.call(
			this,
			'GET',
			`contacts/${encodeURIComponent(contactId)}/profile`,
			{},
			undefined,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}
