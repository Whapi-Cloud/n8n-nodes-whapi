import type { IDataObject, INodeProperties, IExecuteFunctions } from 'n8n-workflow';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';
import { appendProductOptionalFields, getImageUrlList } from './productFields';

const properties: INodeProperties[] = [
	{
		displayName: 'Name',
		name: 'name',
		type: 'string',
		required: true,
		default: '',
		description: 'Product name',
	},
	{
		displayName: 'Description',
		name: 'description',
		type: 'string',
		required: true,
		default: '',
		description: 'Product description',
	},
	{
		displayName: 'Price',
		name: 'price',
		type: 'number',
		required: true,
		typeOptions: { minValue: 0 },
		default: 0,
		description: 'Product price',
	},
	{
		displayName: 'Currency',
		name: 'currency',
		type: 'string',
		required: true,
		default: 'USD',
		description: 'ISO 4217 currency code (e.g. USD, EUR)',
	},
	{
		displayName: 'Image URLs',
		name: 'images',
		type: 'string',
		typeOptions: { multipleValues: true },
		required: true,
		default: [],
		description: '1–10 image URLs (or media IDs / base64 per Whapi catalog API)',
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		options: [
			{
				displayName: 'Availability',
				name: 'availability',
				type: 'options',
				options: [
					{ name: 'In Stock', value: 'in stock' },
					{ name: 'Out of Stock', value: 'out of stock' },
				],
				default: 'in stock',
			},
			{
				displayName: 'Is Hidden',
				name: 'is_hidden',
				type: 'boolean',
				default: false,
				description: 'Whether the product is hidden in the catalog',
			},
			{
				displayName: 'Product Retailer ID',
				name: 'product_retailer_id',
				type: 'string',
				default: '',
			},
			{
				displayName: 'URL',
				name: 'url',
				type: 'string',
				default: '',
				description: 'Product link URL',
			},
		],
	},
];

const displayOptions = {
	show: { resource: ['product'], operation: ['create'] },
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		const additionalFields = this.getNodeParameter('additionalFields', i, {}) as IDataObject;

		const body: IDataObject = {
			name: this.getNodeParameter('name', i),
			description: this.getNodeParameter('description', i),
			price: this.getNodeParameter('price', i),
			currency: this.getNodeParameter('currency', i),
			images: getImageUrlList.call(this, i),
		};

		appendProductOptionalFields(body, additionalFields);

		return (await apiRequest.call(
			this,
			'POST',
			'business/products',
			body,
			undefined,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}