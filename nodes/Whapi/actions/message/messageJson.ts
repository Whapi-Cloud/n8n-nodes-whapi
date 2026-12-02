import type { IDataObject, IExecuteFunctions } from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';

export function parseJsonBodyParameter(
	this: IExecuteFunctions,
	paramName: string,
	itemIndex: number,
): IDataObject {
	const raw = this.getNodeParameter(paramName, itemIndex) as IDataObject | string;

	if (raw === '' || raw === undefined || raw === null) {
		throw new NodeOperationError(this.getNode(), `${paramName} is required`, { itemIndex });
	}

	if (typeof raw === 'object') {
		return raw;
	}

	try {
		return JSON.parse(raw) as IDataObject;
	} catch {
		throw new NodeOperationError(this.getNode(), `${paramName} must be valid JSON`, { itemIndex });
	}
}

export function assignIfDefined(body: IDataObject, key: string, value: unknown): void {
	if (value !== undefined && value !== '' && value !== null) {
		body[key] = value;
	}
}