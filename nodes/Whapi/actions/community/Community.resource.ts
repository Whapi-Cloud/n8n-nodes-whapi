import type { INodeProperties } from 'n8n-workflow';

import * as list from './list.operation';
import * as create from './create.operation';
import * as linkGroup from './linkGroup.operation';
import * as unlinkGroup from './unlinkGroup.operation';
import * as joinGroup from './joinGroup.operation';
import * as createGroup from './createGroup.operation';
import * as addParticipants from './addParticipants.operation';
import * as removeParticipants from './removeParticipants.operation';
import * as promoteParticipants from './promoteParticipants.operation';
import * as demoteParticipants from './demoteParticipants.operation';
import * as sendEvent from './sendEvent.operation';

export {
	list,
	create,
	linkGroup,
	unlinkGroup,
	joinGroup,
	createGroup,
	addParticipants,
	removeParticipants,
	promoteParticipants,
	demoteParticipants,
	sendEvent,
};

export const description: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		options: [
			{
				name: 'Add Participants to Community',
				value: 'addParticipants',
				action: 'Add participants to a community',
			},
			{
				name: 'Create & Send Event',
				value: 'sendEvent',
				description: 'Send a community event message',
				action: 'Create and send an event',
			},
			{
				name: 'Create Community',
				value: 'create',
				action: 'Create a community',
			},
			{
				name: 'Create Group in Community',
				value: 'createGroup',
				action: 'Create a group in a community',
			},
			{
				name: 'Demote Participants From Admin',
				value: 'demoteParticipants',
				action: 'Demote community admins',
			},
			{
				name: 'Get Communities',
				value: 'list',
				action: 'Get communities',
			},
			{
				name: 'Join in Community Group',
				value: 'joinGroup',
				action: 'Join a community group',
			},
			{
				name: 'Link Group to Community',
				value: 'linkGroup',
				action: 'Link a group to a community',
			},
			{
				name: 'Promote Participants to Admin',
				value: 'promoteParticipants',
				action: 'Promote community admins',
			},
			{
				name: 'Remove Participants From Community',
				value: 'removeParticipants',
				action: 'Remove community participants',
			},
			{
				name: 'Unlink Group From Community',
				value: 'unlinkGroup',
				action: 'Unlink a group from a community',
			},
		],
		default: 'list',
		displayOptions: { show: { resource: ['community'] } },
	},
	...list.description,
	...create.description,
	...linkGroup.description,
	...unlinkGroup.description,
	...joinGroup.description,
	...createGroup.description,
	...addParticipants.description,
	...removeParticipants.description,
	...promoteParticipants.description,
	...demoteParticipants.description,
	...sendEvent.description,
];