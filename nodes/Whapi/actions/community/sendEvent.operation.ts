import type { IDataObject, INodeProperties, IExecuteFunctions } from 'n8n-workflow';
import { assertWhapiRecipient } from '../../helpers/whapiValidators';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';
import { assignIfDefined } from '../message/messageJson';

const properties: INodeProperties[] = [
	{
		displayName: 'Community ID',
		name: 'to',
		type: 'string',
		required: true,
		default: '',
		placeholder: '120363123456789012@g.us',
		description: 'Community or group ID to send the event to (from Get Communities)',
	},
	{
		displayName: 'Title',
		name: 'title',
		type: 'string',
		required: true,
		default: '',
	},
	{
		displayName: 'Start Time',
		name: 'startTime',
		type: 'number',
		required: true,
		default: 0,
		description: 'Unix timestamp',
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		options: [
			{
				displayName: 'Description',
				name: 'description',
				type: 'string',
				default: '',
			},
			{
				displayName: 'End Time',
				name: 'endTime',
				type: 'number',
				default: 0,
				description: 'Unix timestamp',
			},
			{
				displayName: 'Latitude',
				name: 'degreesLatitude',
				type: 'number',
				default: 0,
			},
			{
				displayName: 'Location Address',
				name: 'locationAddress',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Location Name',
				name: 'locationName',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Longitude',
				name: 'degreesLongitude',
				type: 'number',
				default: 0,
			},
			{
				displayName: 'View Once',
				name: 'view_once',
				type: 'boolean',
				default: false,
				description: 'Whether the event message is view once',
			},
		],
	},
];

const displayOptions = {
	show: { resource: ['community'], operation: ['sendEvent'] },
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		const additionalFields = this.getNodeParameter('additionalFields', i, {}) as IDataObject;

		const body: IDataObject = {
			to: assertWhapiRecipient(this.getNodeParameter('to', i) as string, this.getNode(), i, 'Community ID'),
			title: this.getNodeParameter('title', i),
			startTime: this.getNodeParameter('startTime', i),
		};

		assignIfDefined(body, 'description', additionalFields.description);
		if (additionalFields.endTime !== undefined && additionalFields.endTime !== '') {
			body.endTime = additionalFields.endTime;
		}
		assignIfDefined(body, 'degreesLatitude', additionalFields.degreesLatitude);
		assignIfDefined(body, 'degreesLongitude', additionalFields.degreesLongitude);
		assignIfDefined(body, 'locationName', additionalFields.locationName);
		assignIfDefined(body, 'locationAddress', additionalFields.locationAddress);
		if (additionalFields.view_once !== undefined && additionalFields.view_once !== '') {
			body.view_once = additionalFields.view_once;
		}

		return (await apiRequest.call(this, 'POST', 'messages/event', body, undefined, undefined, {}, i)) as IDataObject;
	});
}