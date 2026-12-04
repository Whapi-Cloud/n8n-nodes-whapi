import type { IDataObject, IExecuteFunctions } from 'n8n-workflow';
import { assertWhapiNewsletterInviteCode } from '../../helpers/whapiValidators';
import { updateDisplayOptions } from '../../helpers/utils';
import { apiRequest } from '../../transport';
import { executeWhapiItems } from '../../helpers/executeWhapiItems';
import { inviteCodeProperty } from './newsletterFields';

const properties = [inviteCodeProperty];

const displayOptions = {
	show: { resource: ['newsletter'], operation: ['subscribeByInvite'] },
};

export const description = updateDisplayOptions(displayOptions, properties);

export async function execute(this: IExecuteFunctions) {
	return executeWhapiItems.call(this, async (i) => {
		const inviteCode = assertWhapiNewsletterInviteCode(
			this.getNodeParameter('inviteCode', i) as string,
			this.getNode(),
			i,
		);

		return (await apiRequest.call(
			this,
			'POST',
			`newsletters/invite/${encodeURIComponent(inviteCode)}/subscription`,
			{},
			undefined,
			undefined,
			{},
			i,
		)) as IDataObject;
	});
}