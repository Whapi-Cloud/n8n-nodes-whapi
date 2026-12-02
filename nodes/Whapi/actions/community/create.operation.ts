import type { IDataObject, INodeProperties, IExecuteFunctions } from 'n8n-workflow';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';

const properties: INodeProperties[] = [
	{
		displayName: 'Subject',
		name: 'subject',
		type: 'string',
		required: true,
		default: '',
	},
	{
		displayName: 'Description',
		name: 'description',
		type: 'string',
		required: true,
		default: '',
	},
];

const displayOptions = {
	show: { resource: ['community'], operation: ['create'] },
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		const body = {
			subject: this.getNodeParameter('subject', i),
			description: this.getNodeParameter('description', i),
		};
		return (await apiRequest.call(this, 'POST', 'communities', body, undefined, undefined, {}, i)) as IDataObject;
	});
}