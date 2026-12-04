import type { IDataObject, INodeProperties, IExecuteFunctions } from 'n8n-workflow';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';

const properties: INodeProperties[] = [
	{
		displayName: 'Invite Code',
		name: 'inviteCode',
		type: 'string',
		required: true,
		default: '',
		description: 'Group invitation code from an invite link',
	},
];

const displayOptions = {
	show: { resource: ['group'], operation: ['acceptInvite'] },
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		const inviteCode = (this.getNodeParameter('inviteCode', i) as string).trim();

		return (await apiRequest.call(
			this,
			'PUT',
			'groups',
			{ invite_code: inviteCode },
			undefined,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}