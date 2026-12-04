import type { INodeProperties } from 'n8n-workflow';

export const newsletterIdProperty: INodeProperties = {
	displayName: 'Newsletter ID',
	name: 'newsletterId',
	type: 'string',
	required: true,
	default: '',
	placeholder: '123456789012345678@newsletter',
	description: 'WhatsApp Channel ID from <b>Get Newsletters</b> (must end with <code>@newsletter</code>)',
};

export const inviteCodeProperty: INodeProperties = {
	displayName: 'Invite Code',
	name: 'inviteCode',
	type: 'string',
	required: true,
	default: '',
	description: '24-character newsletter invite code from the channel invite link',
};

export const channelToProperty: INodeProperties = {
	displayName: 'Newsletter ID',
	name: 'to',
	type: 'string',
	required: true,
	default: '',
	placeholder: '123456789012345678@newsletter',
	description: 'Channel to post the quiz or question to (must end with <code>@newsletter</code>)',
};