import type { IDataObject, INodeProperties, IExecuteFunctions } from 'n8n-workflow';
import { assertWhapiCommunityGroupId } from '../../helpers/whapiValidators';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';
import { communityIdProperty, groupIdProperty } from './communityFields';

const properties: INodeProperties[] = [communityIdProperty, groupIdProperty];

const displayOptions = {
	show: { resource: ['community'], operation: ['linkGroup'] },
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
			'PUT',
			`communities/${encodeURIComponent(communityId)}/${encodeURIComponent(groupId)}`,
			{},
			undefined,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}