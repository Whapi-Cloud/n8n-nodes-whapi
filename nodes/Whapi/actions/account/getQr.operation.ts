import type {
	IDataObject,
	INodeExecutionData,
	INodeProperties,
	IExecuteFunctions,
} from 'n8n-workflow';
import { updateDisplayOptions, parseError, prepareErrorData } from '../../helpers/utils';
import { apiRequest } from '../../transport';

const properties: INodeProperties[] = [
	{
		displayName: 'Output Format',
		name: 'outputFormat',
		type: 'options',
		options: [
			{ name: 'Base64', value: 'base64' },
			{ name: 'Image', value: 'image' },
			{ name: 'Raw Data', value: 'raw' },
		],
		default: 'image',
		description: 'QR login payload: PNG file, base64 JSON, or raw QR string',
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		options: [
			{
				displayName: 'Color Dark',
				name: 'color_dark',
				type: 'color',
				default: '#000000',
				description: 'QR code color (image and base64)',
			},
			{
				displayName: 'Color Light',
				name: 'color_light',
				type: 'color',
				default: '#FFFFFF',
				description: 'Background color (image and base64)',
			},
			{
				displayName: 'Height',
				name: 'height',
				type: 'number',
				typeOptions: { minValue: 1 },
				default: 264,
				description: 'Image height in pixels (image and base64)',
			},
			{
				displayName: 'Size',
				name: 'size',
				type: 'number',
				typeOptions: { minValue: 1 },
				default: 264,
				description: 'QR code size (image and base64)',
			},
			{
				displayName: 'Wakeup',
				name: 'wakeup',
				type: 'boolean',
				default: true,
				description: 'Whether to launch the channel if it is stopped',
			},
			{
				displayName: 'Width',
				name: 'width',
				type: 'number',
				typeOptions: { minValue: 1 },
				default: 264,
				description: 'Image width in pixels (image and base64)',
			},
		],
	},
];

const displayOptions = {
	show: { resource: ['account'], operation: ['getQr'] },
};

export const description = updateDisplayOptions(displayOptions, properties);

function buildQuery(format: string, additionalFields: IDataObject): IDataObject {
	const query: IDataObject = {};
	if (additionalFields.wakeup !== undefined && additionalFields.wakeup !== '') {
		query.wakeup = additionalFields.wakeup;
	}
	if (format === 'raw') {
		return query;
	}
	if (additionalFields.size !== undefined && additionalFields.size !== '') {
		query.size = additionalFields.size;
	}
	if (additionalFields.width !== undefined && additionalFields.width !== '') {
		query.width = additionalFields.width;
	}
	if (additionalFields.height !== undefined && additionalFields.height !== '') {
		query.height = additionalFields.height;
	}
	if (additionalFields.color_light !== undefined && additionalFields.color_light !== '') {
		query.color_light = additionalFields.color_light;
	}
	if (additionalFields.color_dark !== undefined && additionalFields.color_dark !== '') {
		query.color_dark = additionalFields.color_dark;
	}
	return query;
}

export async function execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
	const items = this.getInputData();
	const returnData: INodeExecutionData[] = [];

	for (let i = 0; i < items.length; i++) {
		try {
			const outputFormat = this.getNodeParameter('outputFormat', i) as string;
			const additionalFields = this.getNodeParameter('additionalFields', i, {}) as IDataObject;
			const query = buildQuery(outputFormat, additionalFields);

			if (outputFormat === 'image') {
				const response = (await apiRequest.call(
					this,
					'GET',
					'users/login/image',
					{},
					query,
					undefined,
					{ encoding: 'arraybuffer', json: false },
					i,
				)) as ArrayBuffer | Uint8Array;
				const bytes =
					response instanceof Uint8Array ? response : new Uint8Array(response);
				const binaryData = await this.helpers.prepareBinaryData(
					bytes as never,
					'qr.png',
					'image/png',
				);
				returnData.push({
					json: { outputFormat: 'image' },
					binary: { data: binaryData },
					pairedItem: { item: i },
				});
				continue;
			}

			const endpoint = outputFormat === 'raw' ? 'users/login/rowdata' : 'users/login';
			const responseData = (await apiRequest.call(
				this,
				'GET',
				endpoint,
				{},
				query,
				undefined,
				{},
				i,
			)) as IDataObject;
			const executionData = this.helpers.constructExecutionMetaData(
				this.helpers.returnJsonArray(responseData),
				{ itemData: { item: i } },
			);
			returnData.push(...executionData);
		} catch (error) {
			const parsedError = parseError(this.getNode(), error, i);
			if (this.continueOnFail()) {
				returnData.push(...prepareErrorData.call(this, parsedError, i));
			} else {
				throw parsedError;
			}
		}
	}

	return [returnData];
}
