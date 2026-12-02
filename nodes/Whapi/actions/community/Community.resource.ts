import type { INodeProperties } from 'n8n-workflow';

import { WHAPI_DOC_URLS } from '../../helpers/documentation';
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
				description:
					'See <a href="' + WHAPI_DOC_URLS.addCommunityParticipant + '" target="_blank">add participants</a>.',
				action: 'Add participants to a community',
			},
			{
				name: 'Create & Send Event',
				value: 'sendEvent',
				description:
					'Send a community event message. See <a href="' +
					WHAPI_DOC_URLS.sendEvent +
					'" target="_blank">send event</a>.',
				action: 'Create and send an event',
			},
			{
				name: 'Create Community',
				value: 'create',
				description:
					'See <a href="' + WHAPI_DOC_URLS.createCommunity + '" target="_blank">create community</a>.',
				action: 'Create a community',
			},
			{
				name: 'Create Group in Community',
				value: 'createGroup',
				description:
					'See <a href="' + WHAPI_DOC_URLS.createGroupInCommunity + '" target="_blank">create group in community</a>.',
				action: 'Create a group in a community',
			},
			{
				name: 'Demote Participants From Admin',
				value: 'demoteParticipants',
				description:
					'See <a href="' + WHAPI_DOC_URLS.demoteCommunityParticipant + '" target="_blank">demote admins</a>.',
				action: 'Demote community admins',
			},
			{
				name: 'Get Communities',
				value: 'list',
				description:
					'See <a href="' + WHAPI_DOC_URLS.getCommunities + '" target="_blank">get communities</a>.',
				action: 'Get communities',
			},
			{
				name: 'Join in Community Group',
				value: 'joinGroup',
				description:
					'See <a href="' + WHAPI_DOC_URLS.joinInCommunityGroup + '" target="_blank">join community group</a>.',
				action: 'Join a community group',
			},
			{
				name: 'Link Group to Community',
				value: 'linkGroup',
				description:
					'See <a href="' + WHAPI_DOC_URLS.linkGroupToCommunity + '" target="_blank">link group</a>.',
				action: 'Link a group to a community',
			},
			{
				name: 'Promote Participants to Admin',
				value: 'promoteParticipants',
				description:
					'See <a href="' + WHAPI_DOC_URLS.promoteCommunityParticipant + '" target="_blank">promote admins</a>.',
				action: 'Promote community admins',
			},
			{
				name: 'Remove Participants From Community',
				value: 'removeParticipants',
				description:
					'See <a href="' + WHAPI_DOC_URLS.removeCommunityParticipant + '" target="_blank">remove participants</a>.',
				action: 'Remove community participants',
			},
			{
				name: 'Unlink Group From Community',
				value: 'unlinkGroup',
				description:
					'See <a href="' + WHAPI_DOC_URLS.unlinkGroupFromCommunity + '" target="_blank">unlink group</a>.',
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