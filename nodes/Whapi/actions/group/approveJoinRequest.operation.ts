import type { IDataObject, INodeProperties, IExecuteFunctions } from 'n8n-workflow';
import { assertWhapiChatId, assertWhapiCommunityGroupId } from '../../helpers/whapiValidators';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';
import { groupIdProperty } from './groupFields';

const properties: INodeProperties[] = [
	groupIdProperty,
	{
		displayName: 'Applicant Chat ID',
		name: 'application',
		type: 'string',
		required: true,
		default: '',
		description:
			'Chat ID of the user whose join request to approve (from <b>Get Group Join Requests</b>)',
	},
];

const displayOptions = {
	show: { resource: ['group'], operation: ['approveJoinRequest'] },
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
		const application = assertWhapiChatId(
			this.getNodeParameter('application', i) as string,
			this.getNode(),
			i,
			'Applicant Chat ID',
		);

		return (await apiRequest.call(
			this,
			'POST',
			`groups/${encodeURIComponent(groupId)}/applications`,
			{ application },
			undefined,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}