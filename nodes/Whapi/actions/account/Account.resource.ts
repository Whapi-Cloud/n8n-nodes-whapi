import type { INodeProperties } from 'n8n-workflow';

import { WHAPI_DOC_URLS } from '../../helpers/documentation';
import * as getQr from './getQr.operation';
import * as getAuthCode from './getAuthCode.operation';
import * as logout from './logout.operation';
import * as getDeviceProfile from './getDeviceProfile.operation';
import * as getProfileByPhone from './getProfileByPhone.operation';

export { getQr, getAuthCode, logout, getDeviceProfile, getProfileByPhone };

export const description: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		options: [
			{
				name: 'Disconnect Phone',
				value: 'logout',
				description:
					'See <a href="' + WHAPI_DOC_URLS.logoutUser + '" target="_blank">logout user</a>.',
				action: 'Disconnect the phone',
			},
			{
				name: 'Get Auth Code by Phone Number',
				value: 'getAuthCode',
				description:
					'See <a href="' + WHAPI_DOC_URLS.loginUserViaAuthCode + '" target="_blank">auth code login</a>.',
				action: 'Get an auth code by phone number',
			},
			{
				name: 'Get Device Profile Data',
				value: 'getDeviceProfile',
				description:
					'See <a href="' + WHAPI_DOC_URLS.getUserProfile + '" target="_blank">user profile</a>.',
				action: 'Get device profile data',
			},
			{
				name: 'Get Profile Data by Phone Number',
				value: 'getProfileByPhone',
				description:
					'See <a href="' + WHAPI_DOC_URLS.getContactProfile + '" target="_blank">contact profile</a>.',
				action: 'Get profile data by phone number',
			},
			{
				name: 'Get QR Code',
				value: 'getQr',
				description:
					'Image, base64, or raw QR. See <a href="' +
					WHAPI_DOC_URLS.loginUser +
					'" target="_blank">QR login</a>.',
				action: 'Get a QR code',
			},
		],
		default: 'getQr',
		displayOptions: { show: { resource: ['account'] } },
	},
	...getQr.description,
	...getAuthCode.description,
	...logout.description,
	...getDeviceProfile.description,
	...getProfileByPhone.description,
];
