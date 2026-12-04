import type { IDataObject, INodeProperties, IExecuteFunctions } from 'n8n-workflow';
import { assertWhapiCommunityGroupId } from '../../helpers/whapiValidators';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';
import { groupIdProperty } from './groupFields';

const properties: INodeProperties[] = [
	groupIdProperty,
	{
		displayName: 'Setting',
		name: 'setting',
		type: 'options',
		required: true,
		options: [
			{ name: 'Add Participants', value: 'add_participants' },
			{ name: 'Approve Participants', value: 'approve_participants' },
			{ name: 'Edit Group Info', value: 'edit_group_info' },
			{ name: 'Send Messages', value: 'send_messages' },
		],
		default: 'send_messages',
		description: 'Which group permission to change',
	},
	{
		displayName: 'Policy',
		name: 'policy',
		type: 'options',
		required: true,
		options: [
			{ name: 'Admins', value: 'admins' },
			{ name: 'Anyone', value: 'anyone' },
		],
		default: 'admins',
		description: 'Who is allowed to perform this action',
	},
];

const displayOptions = {
	show: { resource: ['group'], operation: ['updateSettings'] },
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		const groupId = assertWhapiCommunityGroupId(
			this.getNodeParameter('groupId', i) as string,
			this.getNode(),
			i,
			'Group ID',
		);
		const setting = this.getNodeParameter('setting', i) as string;
		const policy = this.getNodeParameter('policy', i) as string;

		return (await apiRequest.call(
			this,
			'PATCH',
			`groups/${encodeURIComponent(groupId)}`,
			{ setting, policy },
			undefined,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}