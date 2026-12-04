import type { IDataObject, INodeProperties, IExecuteFunctions } from 'n8n-workflow';
import { assertWhapiContactAuthorFilter } from '../../helpers/whapiValidators';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';

const properties: INodeProperties[] = [
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		options: [
			{
				displayName: 'Author',
				name: 'author',
				type: 'string',
				default: '',
				description: 'Filter by author contact ID',
			},
			{
				displayName: 'Count',
				name: 'count',
				type: 'number',
				typeOptions: { minValue: 1, maxValue: 500 },
				default: 100,
			},
			{
				displayName: 'From Me',
				name: 'from_me',
				type: 'boolean',
				default: false,
				description:
					'Whether to return only statuses from this channel (if false, only from others)',
			},
			{
				displayName: 'Normal Types Only',
				name: 'normal_types',
				type: 'boolean',
				default: true,
				description: 'Whether to exclude system messages (if false, include system messages)',
			},
			{
				displayName: 'Offset',
				name: 'offset',
				type: 'number',
				typeOptions: { minValue: 0 },
				default: 0,
			},
			{
				displayName: 'Time From',
				name: 'time_from',
				type: 'number',
				default: 0,
				description: 'Unix timestamp — start of range',
			},
			{
				displayName: 'Time To',
				name: 'time_to',
				type: 'number',
				default: 0,
				description: 'Unix timestamp — end of range',
			},
		],
	},
];

const displayOptions = {
	show: { resource: ['status'], operation: ['list'] },
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		const additionalFields = this.getNodeParameter('additionalFields', i, {}) as IDataObject;
		const query: IDataObject = {};

		if (additionalFields.count !== undefined && additionalFields.count !== '') {
			query.count = additionalFields.count;
		}
		if (additionalFields.offset !== undefined && additionalFields.offset !== '') {
			query.offset = additionalFields.offset;
		}
		if (additionalFields.time_from !== undefined && additionalFields.time_from !== '') {
			query.time_from = additionalFields.time_from;
		}
		if (additionalFields.time_to !== undefined && additionalFields.time_to !== '') {
			query.time_to = additionalFields.time_to;
		}
		if (additionalFields.normal_types !== undefined && additionalFields.normal_types !== '') {
			query.normal_types = additionalFields.normal_types;
		}
		if (additionalFields.from_me !== undefined && additionalFields.from_me !== '') {
			query.from_me = additionalFields.from_me;
		}
		if (additionalFields.author !== undefined && additionalFields.author !== '') {
			query.author = assertWhapiContactAuthorFilter(
				additionalFields.author as string,
				this.getNode(),
				i,
			);
		}

		return (await apiRequest.call(
			this,
			'GET',
			'stories',
			{},
			query,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}