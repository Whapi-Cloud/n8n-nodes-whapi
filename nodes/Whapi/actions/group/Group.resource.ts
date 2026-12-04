import type { INodeProperties } from 'n8n-workflow';

import { WHAPI_DOC_URLS } from '../../helpers/documentation';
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
				description:
					'See <a href="' + WHAPI_DOC_URLS.acceptGroupInvite + '" target="_blank">accept group invite</a>.',
				action: 'Accept a group invite',
			},
			{
				name: 'Add Group Participant',
				value: 'addParticipant',
				description:
					'See <a href="' + WHAPI_DOC_URLS.addGroupParticipant + '" target="_blank">add participant</a>.',
				action: 'Add a group participant',
			},
			{
				name: 'Approve Group Join Request',
				value: 'approveJoinRequest',
				description:
					'See <a href="' + WHAPI_DOC_URLS.approveGroupApplicationsList + '" target="_blank">approve join request</a>.',
				action: 'Approve a group join request',
			},
			{
				name: 'Create Group',
				value: 'create',
				description:
					'See <a href="' + WHAPI_DOC_URLS.createGroup + '" target="_blank">create group</a>.',
				action: 'Create a group',
			},
			{
				name: 'Demote Group Admin',
				value: 'demoteAdmin',
				description:
					'See <a href="' + WHAPI_DOC_URLS.demoteGroupAdmin + '" target="_blank">demote group admin</a>.',
				action: 'Demote a group admin',
			},
			{
				name: 'Get Group Invite Code',
				value: 'getInvite',
				description:
					'See <a href="' + WHAPI_DOC_URLS.getGroupInvite + '" target="_blank">get group invite</a>.',
				action: 'Get a group invite code',
			},
			{
				name: 'Get Group Join Requests',
				value: 'getJoinRequests',
				description:
					'See <a href="' + WHAPI_DOC_URLS.getGroupApplicationsList + '" target="_blank">join requests</a>.',
				action: 'Get group join requests',
			},
			{
				name: 'Get Many Groups',
				value: 'list',
				description:
					'See <a href="' + WHAPI_DOC_URLS.getGroups + '" target="_blank">get groups</a>.',
				action: 'Get many groups',
			},
			{
				name: 'Leave Group',
				value: 'leave',
				description:
					'See <a href="' + WHAPI_DOC_URLS.leaveGroup + '" target="_blank">leave group</a>.',
				action: 'Leave a group',
			},
			{
				name: 'Promote to Group Admin',
				value: 'promoteAdmin',
				description:
					'See <a href="' + WHAPI_DOC_URLS.promoteToGroupAdmin + '" target="_blank">promote to admin</a>.',
				action: 'Promote to group admin',
			},
			{
				name: 'Reject Group Join Request',
				value: 'rejectJoinRequest',
				description:
					'See <a href="' + WHAPI_DOC_URLS.rejectGroupApplicationsList + '" target="_blank">reject join request</a>.',
				action: 'Reject a group join request',
			},
			{
				name: 'Remove Group Participant',
				value: 'removeParticipant',
				description:
					'See <a href="' + WHAPI_DOC_URLS.removeGroupParticipant + '" target="_blank">remove participant</a>.',
				action: 'Remove a group participant',
			},
			{
				name: 'Update Group Info',
				value: 'updateInfo',
				description:
					'See <a href="' + WHAPI_DOC_URLS.updateGroupInfo + '" target="_blank">update group info</a>.',
				action: 'Update group info',
			},
			{
				name: 'Update Group Settings',
				value: 'updateSettings',
				description:
					'See <a href="' + WHAPI_DOC_URLS.updateGroupSetting + '" target="_blank">update group settings</a>.',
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