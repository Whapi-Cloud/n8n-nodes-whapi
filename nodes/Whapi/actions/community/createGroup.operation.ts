import type { IDataObject, INodeProperties, IExecuteFunctions } from 'n8n-workflow';
import { assertWhapiCommunityGroupId } from '../../helpers/whapiValidators';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';
import { communityIdProperty, getParticipantsList, participantsProperty } from './communityFields';
import { assignIfDefined } from '../message/messageJson';

const properties: INodeProperties[] = [
	communityIdProperty,
	{
		displayName: 'Subject',
		name: 'subject',
		type: 'string',
		required: true,
		default: '',
		description: 'Group name',
	},
	participantsProperty,
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		options: [
			{
				displayName: 'Is Hidden',
				name: 'isHidden',
				type: 'boolean',
				default: false,
			},
		],
	},
];

const displayOptions = {
	show: { resource: ['community'], operation: ['createGroup'] },
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		const communityId = assertWhapiCommunityGroupId(
			this.getNodeParameter('communityId', i) as string,
			this.getNode(),
			i,
		);
		const additionalFields = this.getNodeParameter('additionalFields', i, {}) as IDataObject;

		const body: IDataObject = {
			subject: this.getNodeParameter('subject', i),
			participants: getParticipantsList.call(this, i),
		};
		assignIfDefined(body, 'isHidden', additionalFields.isHidden);

		return (await apiRequest.call(
			this,
			'POST',
			`communities/${encodeURIComponent(communityId)}`,
			body,
			undefined,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}