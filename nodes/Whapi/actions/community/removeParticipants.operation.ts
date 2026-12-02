import type { IDataObject, IExecuteFunctions } from 'n8n-workflow';
import { assertWhapiCommunityGroupId } from '../../helpers/whapiValidators';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';
import { communityIdProperty, participantsBody, participantsProperty } from './communityFields';

const properties = [communityIdProperty, participantsProperty];

const displayOptions = {
	show: { resource: ['community'], operation: ['removeParticipants'] },
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		const communityId = assertWhapiCommunityGroupId(
			this.getNodeParameter('communityId', i) as string,
			this.getNode(),
			i,
		);
		return (await apiRequest.call(
			this,
			'DELETE',
			`communities/${encodeURIComponent(communityId)}/participants`,
			participantsBody.call(this, i),
			undefined,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}