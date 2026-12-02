import type { INodeProperties } from 'n8n-workflow';

export const chatIdProperty: INodeProperties = {
	displayName: 'Chat ID',
	name: 'chatId',
	type: 'string',
	required: true,
	default: '',
	description:
		'Full WhatsApp Chat ID for this API call — not a bare phone number. Example for a private chat: <code>447911123456@s.whatsapp.net</code>. Groups use <code>…@g.us</code>.',
};