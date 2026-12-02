import type { IDataObject, IExecuteFunctions, INodeProperties } from 'n8n-workflow';

export const communityIdProperty: INodeProperties = {
	displayName: 'Community ID',
	name: 'communityId',
	type: 'string',
	required: true,
	default: '',
	placeholder: '120363123456789012@g.us',
	description: 'Community ID from <b>Get Communities</b> (must end with <code>@g.us</code>)',
};

export const groupIdProperty: INodeProperties = {
	displayName: 'Group ID',
	name: 'groupId',
	type: 'string',
	required: true,
	default: '',
	placeholder: '120363123456789012@g.us',
	description: 'Subgroup or linked group ID (must end with <code>@g.us</code>)',
};

export const participantsProperty: INodeProperties = {
	displayName: 'Participants',
	name: 'participants',
	type: 'string',
	typeOptions: { multipleValues: true },
	required: true,
	default: [],
	description: 'WhatsApp contact IDs (phones or @s.whatsapp.net / @lid)',
};

export function getParticipantsList(
	this: IExecuteFunctions,
	itemIndex: number,
): string[] {
	const raw = this.getNodeParameter('participants', itemIndex) as unknown as string | string[];
	return Array.isArray(raw) ? raw : [raw].filter(Boolean);
}

export function participantsBody(
	this: IExecuteFunctions,
	itemIndex: number,
): IDataObject {
	return { participants: getParticipantsList.call(this, itemIndex) };
}