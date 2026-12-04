import type { IDataObject, INodeProperties, IExecuteFunctions } from 'n8n-workflow';
import { assertWhapiNewsletterId } from '../../helpers/whapiValidators';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';
import { assignIfDefined } from '../message/messageJson';
import { channelToProperty } from './newsletterFields';

const properties: INodeProperties[] = [
	channelToProperty,
	{
		displayName: 'Title',
		name: 'title',
		type: 'string',
		required: true,
		default: '',
		description: 'Quiz title',
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'string',
		typeOptions: { multipleValues: true },
		required: true,
		default: [],
		description: '2–12 quiz options',
	},
	{
		displayName: 'Correct Option Index',
		name: 'correctOptionIndex',
		type: 'number',
		required: true,
		typeOptions: { minValue: 0 },
		default: 0,
		description: 'Zero-based index of the correct option',
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		options: [
			{
				displayName: 'Allow Add Option',
				name: 'allow_add_option',
				type: 'boolean',
				default: false,
				description: 'Whether participants can add options',
			},
			{
				displayName: 'End Time',
				name: 'end_time',
				type: 'number',
				default: 0,
				description: 'Quiz end timestamp (Unix)',
			},
			{
				displayName: 'Hide Participant Name',
				name: 'hide_participant_name',
				type: 'boolean',
				default: false,
				description: 'Whether to hide participant names in quiz results',
			},
			{
				displayName: 'Quoted Message ID',
				name: 'quoted',
				type: 'string',
				default: '',
			},
		],
	},
];

const displayOptions = {
	show: { resource: ['newsletter'], operation: ['sendQuiz'] },
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		const additionalFields = this.getNodeParameter('additionalFields', i, {}) as IDataObject;
		const rawOptions = this.getNodeParameter('options', i) as unknown as string | string[];
		const optionList = Array.isArray(rawOptions) ? rawOptions : [rawOptions].filter(Boolean);

		const body: IDataObject = {
			to: assertWhapiNewsletterId(this.getNodeParameter('to', i) as string, this.getNode(), i),
			title: this.getNodeParameter('title', i),
			options: optionList,
			correct_option_index: this.getNodeParameter('correctOptionIndex', i),
		};

		assignIfDefined(body, 'quoted', additionalFields.quoted);
		if (additionalFields.end_time !== undefined && additionalFields.end_time !== '') {
			body.end_time = additionalFields.end_time;
		}
		if (additionalFields.hide_participant_name !== undefined && additionalFields.hide_participant_name !== '') {
			body.hide_participant_name = additionalFields.hide_participant_name;
		}
		if (additionalFields.allow_add_option !== undefined && additionalFields.allow_add_option !== '') {
			body.allow_add_option = additionalFields.allow_add_option;
		}

		return (await apiRequest.call(
			this,
			'POST',
			'messages/quiz',
			body,
			undefined,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}