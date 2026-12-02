import type { AllEntities } from 'n8n-workflow';

type NodeMap = {
	message:
		| 'get'
		| 'listByChat'
		| 'send'
		| 'sendLinkPreview'
		| 'sendPoll'
		| 'sendInteractive'
		| 'sendCarousel'
		| 'forward'
		| 'markRead'
		| 'delete'
		| 'react';
	contact:
		| 'check'
		| 'list'
		| 'get'
		| 'add'
		| 'edit'
		| 'delete'
		| 'getLidById'
		| 'getPhoneByLid';
	customApi: 'request';
	community:
		| 'list'
		| 'create'
		| 'linkGroup'
		| 'unlinkGroup'
		| 'joinGroup'
		| 'createGroup'
		| 'addParticipants'
		| 'removeParticipants'
		| 'promoteParticipants'
		| 'demoteParticipants'
		| 'sendEvent';
	chat: 'list' | 'delete' | 'archive' | 'updateSettings';
};

export type WhapiType = AllEntities<NodeMap>;
