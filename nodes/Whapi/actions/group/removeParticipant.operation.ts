import type { IDataObject, IExecuteFunctions } from 'n8n-workflow';
import { assertWhapiCommunityGroupId } from '../../helpers/whapiValidators';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';
import { groupIdProperty, participantsBody, participantsProperty } from './groupFields';

const properties = [groupIdProperty, participantsProperty];

const displayOptions = {
	show: { resource: ['group'], operation: ['removeParticipant'] },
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

		return (await apiRequest.call(
			this,
			'DELETE',
			`groups/${encodeURIComponent(groupId)}/participants`,
			participantsBody.call(this, i),
			undefined,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}