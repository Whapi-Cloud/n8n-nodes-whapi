import type { INodeProperties } from 'n8n-workflow';

export const labelIdProperty: INodeProperties = {
	displayName: 'Label ID',
	name: 'labelId',
	type: 'string',
	required: true,
	default: '',
	placeholder: '1',
	description: 'WhatsApp Business label ID from <b>Get Labels</b> (1–2 digits)',
};

export const associationIdProperty: INodeProperties = {
	displayName: 'Chat ID',
	name: 'associationId',
	type: 'string',
	required: true,
	default: '',
	description:
		'Chat to label or unlabel (full Chat ID, e.g. <code>447911123456@s.whatsapp.net</code>)',
};

export const LABEL_COLOR_OPTIONS = [
	{ name: 'Cornflowerblue', value: 'cornflowerblue' },
	{ name: 'Cyan', value: 'cyan' },
	{ name: 'Darkorange', value: 'darkorange' },
	{ name: 'Deepskyblue', value: 'deepskyblue' },
	{ name: 'Gold', value: 'gold' },
	{ name: 'Goldenrod', value: 'goldenrod' },
	{ name: 'Greenyellow', value: 'greenyellow' },
	{ name: 'Lightskyblue', value: 'lightskyblue' },
	{ name: 'Lightpink', value: 'lightpink' },
	{ name: 'Lightsteelblue', value: 'lightsteelblue' },
	{ name: 'Limegreen', value: 'limegreen' },
	{ name: 'Mediumaquamarine', value: 'mediumaquamarine' },
	{ name: 'Mediumpurple', value: 'mediumpurple' },
	{ name: 'Mediumturquoise', value: 'mediumturquoise' },
	{ name: 'Orangered', value: 'orangered' },
	{ name: 'Plum', value: 'plum' },
	{ name: 'Rebeccapurple', value: 'rebeccapurple' },
	{ name: 'Salmon', value: 'salmon' },
	{ name: 'Silver', value: 'silver' },
	{ name: 'Violet', value: 'violet' },
] as const;