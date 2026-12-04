import type { IDataObject, INodeProperties, IExecuteFunctions } from 'n8n-workflow';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';
import { participantsBody, participantsProperty } from './groupFields';

const properties: INodeProperties[] = [
	{
		displayName: 'Subject',
		name: 'subject',
		type: 'string',
		required: true,
		default: '',
		description: 'Group name',
	},
	participantsProperty,
];

const displayOptions = {
	show: { resource: ['group'], operation: ['create'] },
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		const subject = this.getNodeParameter('subject', i) as string;
		const body: IDataObject = {
			subject,
			...participantsBody.call(this, i),
		};

		return (await apiRequest.call(
			this,
			'POST',
			'groups',
			body,
			undefined,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}