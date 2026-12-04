import type { IDataObject, IExecuteFunctions, INodeProperties } from 'n8n-workflow';

export const productIdProperty: INodeProperties = {
	displayName: 'Product ID',
	name: 'productId',
	type: 'string',
	required: true,
	default: '',
	description: 'Catalog product ID (10–18 digits)',
};

export const phoneOrChatIdProperty: INodeProperties = {
	displayName: 'Phone or Chat ID',
	name: 'contactId',
	type: 'string',
	required: true,
	default: '',
	description:
		'Business phone (e.g. <code>447911123456</code>) or full Chat ID to load that catalog',
};

export function getImageUrlList(
	this: IExecuteFunctions,
	itemIndex: number,
	paramName = 'images',
): string[] {
	const raw = this.getNodeParameter(paramName, itemIndex) as unknown as string | string[];
	return Array.isArray(raw) ? raw.filter(Boolean) : [raw].filter(Boolean);
}

export function appendProductOptionalFields(
	body: IDataObject,
	fields: IDataObject,
): void {
	if (fields.product_retailer_id !== undefined && fields.product_retailer_id !== '') {
		body.product_retailer_id = fields.product_retailer_id;
	}
	if (fields.availability !== undefined && fields.availability !== '') {
		body.availability = fields.availability;
	}
	if (fields.url !== undefined && fields.url !== '') {
		body.url = fields.url;
	}
	if (fields.is_hidden !== undefined && fields.is_hidden !== '') {
		body.is_hidden = fields.is_hidden;
	}
}