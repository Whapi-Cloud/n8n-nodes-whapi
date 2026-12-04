import type { IDataObject, INodeProperties, IExecuteFunctions } from 'n8n-workflow';
import { assertWhapiProductId } from '../../helpers/whapiValidators';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';
import { appendProductOptionalFields, getImageUrlList, productIdProperty } from './productFields';

const properties: INodeProperties[] = [
	productIdProperty,
	{
		displayName: 'Image URLs',
		name: 'images',
		type: 'string',
		typeOptions: { multipleValues: true },
		required: true,
		default: [],
		description: 'Full list of product images (required on update; include every image)',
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
				displayName: 'Currency',
				name: 'currency',
				type: 'string',
				default: '',
				description: 'ISO 4217 currency code',
			},
			{
				displayName: 'Description',
				name: 'description',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Is Hidden',
				name: 'is_hidden',
				type: 'boolean',
				default: false,
				description: 'Whether the product is hidden in the catalog',
			},
			{
				displayName: 'Name',
				name: 'name',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Price',
				name: 'price',
				type: 'number',
				typeOptions: { minValue: 0 },
				default: 0,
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
			},
		],
	},
];

const displayOptions = {
	show: { resource: ['product'], operation: ['update'] },
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		const productId = assertWhapiProductId(
			this.getNodeParameter('productId', i) as string,
			this.getNode(),
			i,
		);
		const additionalFields = this.getNodeParameter('additionalFields', i, {}) as IDataObject;

		const body: IDataObject = {
			images: getImageUrlList.call(this, i),
		};

		appendProductOptionalFields(body, additionalFields);
		if (additionalFields.name !== undefined && additionalFields.name !== '') {
			body.name = additionalFields.name;
		}
		if (additionalFields.description !== undefined && additionalFields.description !== '') {
			body.description = additionalFields.description;
		}
		if (additionalFields.price !== undefined && additionalFields.price !== '') {
			body.price = additionalFields.price;
		}
		if (additionalFields.currency !== undefined && additionalFields.currency !== '') {
			body.currency = additionalFields.currency;
		}

		return (await apiRequest.call(
			this,
			'PATCH',
			`business/products/${encodeURIComponent(productId)}`,
			body,
			undefined,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}