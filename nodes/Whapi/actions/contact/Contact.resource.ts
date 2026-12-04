import type { INodeProperties } from 'n8n-workflow';

import * as check from './check.operation';
import * as list from './list.operation';
import * as get from './get.operation';
import * as add from './add.operation';
import * as edit from './edit.operation';
import * as deleteContact from './delete.operation';
import * as getLidById from './getLidById.operation';
import * as getPhoneByLid from './getPhoneByLid.operation';

export { check, list, get, add, edit, getLidById, getPhoneByLid };
export { deleteContact as delete };

export const description: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		options: [
			{
				name: 'Add Contact',
				value: 'add',
				description: 'Add or update a contact in the address book',
				action: 'Add a contact',
			},
			{
				name: 'Check Contact',
				value: 'check',
				description: 'Check whether a phone number is registered on WhatsApp',
				action: 'Check contact',
			},
			{
				name: 'Delete Contact',
				value: 'delete',
				description: 'Remove a contact from the address book',
				action: 'Delete a contact',
			},
			{
				name: 'Edit Contact',
				value: 'edit',
				description: 'Edit a contact name in the address book',
				action: 'Edit a contact',
			},
			{
				name: 'Get Contact',
				value: 'get',
				description: 'Get contact info by ID',
				action: 'Get a contact',
			},
			{
				name: 'Get Contacts',
				value: 'list',
				description: 'List contacts in the address book',
				action: 'Get contacts',
			},
			{
				name: 'Get LID by ID',
				value: 'getLidById',
				description: 'Get Linked ID (LID) for a contact ID',
				action: 'Get LID by ID',
			},
			{
				name: 'Get Phone Number by LID',
				value: 'getPhoneByLid',
				description: 'Resolve phone number or WhatsApp ID from a LID',
				action: 'Get phone number by LID',
			},
		],
		default: 'list',
		displayOptions: {
			show: {
				resource: ['contact'],
			},
		},
	},
	...check.description,
	...list.description,
	...get.description,
	...add.description,
	...edit.description,
	...deleteContact.description,
	...getLidById.description,
	...getPhoneByLid.description,
];