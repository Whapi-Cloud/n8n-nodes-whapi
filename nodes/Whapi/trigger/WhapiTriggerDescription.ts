import type { INodeProperties } from 'n8n-workflow';

export const whapiTriggerDescription: INodeProperties[] = [
	{
		displayName: 'Trigger On',
		name: 'updates',
		type: 'multiOptions',
		required: true,
		default: [],
		description: 'Choose which Whapi webhook event families this workflow should receive when activated',
		options: [
			{
				name: 'Messages Events',
				value: 'messages',
			},
			{
				name: 'Groups Events',
				value: 'groups',
			},
		],
	},
];
