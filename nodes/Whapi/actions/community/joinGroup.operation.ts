import type { IDataObject, IExecuteFunctions } from 'n8n-workflow';
import { assertWhapiCommunityGroupId } from '../../helpers/whapiValidators';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';
import { communityIdProperty, groupIdProperty } from './communityFields';

const properties = [communityIdProperty, groupIdProperty];

const displayOptions = {
	show: { resource: ['community'], operation: ['joinGroup'] },
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		const communityId = assertWhapiCommunityGroupId(
			this.getNodeParameter('communityId', i) as string,
			this.getNode(),
			i,
		);
		const groupId = assertWhapiCommunityGroupId(
			this.getNodeParameter('groupId', i) as string,
			this.getNode(),
			i,
			'Group ID',
		);
		return (await apiRequest.call(
			this,
			'POST',
			`communities/${encodeURIComponent(communityId)}/${encodeURIComponent(groupId)}/join`,
			{},
			undefined,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}