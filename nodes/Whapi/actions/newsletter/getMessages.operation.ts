import type { IDataObject, INodeProperties, IExecuteFunctions } from 'n8n-workflow';
import { assertWhapiNewsletterId } from '../../helpers/whapiValidators';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';
import { newsletterIdProperty } from './newsletterFields';

const properties: INodeProperties[] = [
	newsletterIdProperty,
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		options: [
			{
				displayName: 'After',
				name: 'after',
				type: 'number',
				typeOptions: { minValue: 0 },
				default: 0,
				description: 'Return messages after this message offset (see Whapi first/last docs)',
			},
			{
				displayName: 'Before',
				name: 'before',
				type: 'number',
				typeOptions: { minValue: 0 },
				default: 0,
				description: 'Return messages before this message offset',
			},
			{
				displayName: 'Count',
				name: 'count',
				type: 'number',
				typeOptions: { minValue: 1, maxValue: 500 },
				default: 100,
				description: 'Number of messages to return (1–500)',
			},
		],
	},
];

const displayOptions = {
	show: { resource: ['newsletter'], operation: ['getMessages'] },
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		const newsletterId = assertWhapiNewsletterId(
			this.getNodeParameter('newsletterId', i) as string,
			this.getNode(),
			i,
		);
		const additionalFields = this.getNodeParameter('additionalFields', i, {}) as IDataObject;
		const query: IDataObject = {};

		if (additionalFields.count !== undefined && additionalFields.count !== '') {
			query.count = additionalFields.count;
		}
		if (additionalFields.before !== undefined && additionalFields.before !== '') {
			query.before = additionalFields.before;
		}
		if (additionalFields.after !== undefined && additionalFields.after !== '') {
			query.after = additionalFields.after;
		}

		return (await apiRequest.call(
			this,
			'GET',
			`newsletters/${encodeURIComponent(newsletterId)}/messages`,
			{},
			query,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}