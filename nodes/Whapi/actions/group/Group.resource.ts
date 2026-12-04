import type { INodeProperties } from 'n8n-workflow';

import * as list from './list.operation';
import * as create from './create.operation';
import * as acceptInvite from './acceptInvite.operation';
import * as updateInfo from './updateInfo.operation';
import * as leave from './leave.operation';
import * as updateSettings from './updateSettings.operation';
import * as getInvite from './getInvite.operation';
import * as addParticipant from './addParticipant.operation';
import * as removeParticipant from './removeParticipant.operation';
import * as getJoinRequests from './getJoinRequests.operation';
import * as approveJoinRequest from './approveJoinRequest.operation';
import * as rejectJoinRequest from './rejectJoinRequest.operation';
import * as promoteAdmin from './promoteAdmin.operation';
import * as demoteAdmin from './demoteAdmin.operation';

export {
	list,
	create,
	acceptInvite,
	updateInfo,
	leave,
	updateSettings,
	getInvite,
	addParticipant,
	removeParticipant,
	getJoinRequests,
	approveJoinRequest,
	rejectJoinRequest,
	promoteAdmin,
	demoteAdmin,
};

export const description: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		options: [
			{
				name: 'Accept Group Invite',
				value: 'acceptInvite',
				action: 'Accept a group invite',
			},
			{
				name: 'Add Group Participant',
				value: 'addParticipant',
				action: 'Add a group participant',
			},
			{
				name: 'Approve Group Join Request',
				value: 'approveJoinRequest',
				action: 'Approve a group join request',
			},
			{
				name: 'Create Group',
				value: 'create',
				action: 'Create a group',
			},
			{
				name: 'Demote Group Admin',
				value: 'demoteAdmin',
				action: 'Demote a group admin',
			},
			{
				name: 'Get Group Invite Code',
				value: 'getInvite',
				action: 'Get a group invite code',
			},
			{
				name: 'Get Group Join Requests',
				value: 'getJoinRequests',
				action: 'Get group join requests',
			},
			{
				name: 'Get Many Groups',
				value: 'list',
				action: 'Get many groups',
			},
			{
				name: 'Leave Group',
				value: 'leave',
				action: 'Leave a group',
			},
			{
				name: 'Promote to Group Admin',
				value: 'promoteAdmin',
				action: 'Promote to group admin',
			},
			{
				name: 'Reject Group Join Request',
				value: 'rejectJoinRequest',
				action: 'Reject a group join request',
			},
			{
				name: 'Remove Group Participant',
				value: 'removeParticipant',
				action: 'Remove a group participant',
			},
			{
				name: 'Update Group Info',
				value: 'updateInfo',
				action: 'Update group info',
			},
			{
				name: 'Update Group Settings',
				value: 'updateSettings',
				action: 'Update group settings',
			},
		],
		default: 'list',
		displayOptions: { show: { resource: ['group'] } },
	},
	...list.description,
	...create.description,
	...acceptInvite.description,
	...updateInfo.description,
	...leave.description,
	...updateSettings.description,
	...getInvite.description,
	...addParticipant.description,
	...removeParticipant.description,
	...getJoinRequests.description,
	...approveJoinRequest.description,
	...rejectJoinRequest.description,
	...promoteAdmin.description,
	...demoteAdmin.description,
];