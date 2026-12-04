import type { IDataObject, INodeProperties, IExecuteFunctions } from 'n8n-workflow';
import { assertWhapiCheckPhone } from '../../helpers/whapiValidators';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';

const properties: INodeProperties[] = [
	{
		displayName: 'Phone Number',
		name: 'phoneNumber',
		type: 'string',
		required: true,
		default: '',
		description: 'Digits only, without + or spaces (e.g. 447911123456)',
	},
];

const displayOptions = {
	show: { resource: ['account'], operation: ['getAuthCode'] },
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		const phoneNumber = assertWhapiCheckPhone(
			this.getNodeParameter('phoneNumber', i) as string,
			this.getNode(),
			i,
			'Phone Number',
		);

		return (await apiRequest.call(
			this,
			'GET',
			`users/login/${encodeURIComponent(phoneNumber)}`,
			{},
			undefined,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}
