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
	group:
		| 'list'
		| 'create'
		| 'acceptInvite'
		| 'updateInfo'
		| 'leave'
		| 'updateSettings'
		| 'getInvite'
		| 'addParticipant'
		| 'removeParticipant'
		| 'getJoinRequests'
		| 'approveJoinRequest'
		| 'rejectJoinRequest'
		| 'promoteAdmin'
		| 'demoteAdmin';
	label:
		| 'list'
		| 'create'
		| 'getAssociations'
		| 'addAssociation'
		| 'deleteAssociation'
		| 'rename'
		| 'delete';
	newsletter:
		| 'list'
		| 'sendQuiz'
		| 'sendQuestion'
		| 'subscribe'
		| 'subscribeByInvite'
		| 'getMessages'
		| 'sendInvite'
		| 'labelPaidPartnership';
	product: 'list' | 'listByPhone' | 'create' | 'update';
	status: 'list' | 'create' | 'getStatistic';
	account: 'getQr' | 'getAuthCode' | 'logout' | 'getDeviceProfile' | 'getProfileByPhone';
};

export type WhapiType = AllEntities<NodeMap>;
