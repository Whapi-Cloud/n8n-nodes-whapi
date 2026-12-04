import type { INode } from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';

/** Whapi Chat ID (path), e.g. GET /messages/list/{ChatID}. */
export const WHAPI_CHAT_ID_PATTERN =
	'^(?:0@(?:c\\.us|s\\.whatsapp\\.net)|[\\d-]{10,31}@[\\w.]{1,})$';

/** Recipient `to` on send / forward (phone or ID with optional @suffix). */
export const WHAPI_RECIPIENT_PATTERN = '^[\\d-]{9,31}(@[\\w.]{1,})?$';

/** Message ID path parameter. */
export const WHAPI_MESSAGE_ID_PATTERN =
	'^[A-Za-z0-9._]{4,30}-[A-Za-z0-9._]{4,30}(-[A-Za-z0-9._]{2,30})?(-[A-Za-z0-9._]{2,30})?$';

/** Contact ID (paths under /contacts/{ContactID}, lids, etc.). */
export const WHAPI_CONTACT_ID_PATTERN = '^([\\d]{7,15})?(@lid|@s.whatsapp.net)?$';

/** Contact LID path, e.g. GET /contacts/ids/{ContactLID}. */
export const WHAPI_CONTACT_LID_PATTERN = '^[\\d]{7,15}@lid$';

/** Phone number for check-contacts style requests. */
export const WHAPI_CHECK_PHONE_PATTERN = '^\\d{7,15}$';

/** Community or group Chat ID (`…@g.us`) for community endpoints. */
export const WHAPI_COMMUNITY_GROUP_ID_PATTERN = '^[\\d-]{10,31}@g\\.us$';

/** WhatsApp Business label ID (1–2 digits). */
export const WHAPI_LABEL_ID_PATTERN = '^\\d{1,2}$';

/** WhatsApp Channel / newsletter ID. */
export const WHAPI_NEWSLETTER_ID_PATTERN = '^[\\d]{10,18}@newsletter$';

/** Newsletter invite code (24 alphanumeric characters). */
export const WHAPI_NEWSLETTER_INVITE_CODE_PATTERN = '^[A-Za-z0-9]{24}$';

/** Catalog product ID path parameter. */
export const WHAPI_PRODUCT_ID_PATTERN = '^\\d{10,18}$';

const WHAPI_CHAT_ID_REGEX = new RegExp(WHAPI_CHAT_ID_PATTERN);
const WHAPI_RECIPIENT_REGEX = new RegExp(WHAPI_RECIPIENT_PATTERN);
const WHAPI_MESSAGE_ID_REGEX = new RegExp(WHAPI_MESSAGE_ID_PATTERN);
const WHAPI_CONTACT_ID_REGEX = new RegExp(WHAPI_CONTACT_ID_PATTERN);
const WHAPI_CONTACT_LID_REGEX = new RegExp(WHAPI_CONTACT_LID_PATTERN);
const WHAPI_CHECK_PHONE_REGEX = new RegExp(WHAPI_CHECK_PHONE_PATTERN);
const WHAPI_COMMUNITY_GROUP_ID_REGEX = new RegExp(WHAPI_COMMUNITY_GROUP_ID_PATTERN);
const WHAPI_LABEL_ID_REGEX = new RegExp(WHAPI_LABEL_ID_PATTERN);
const WHAPI_NEWSLETTER_ID_REGEX = new RegExp(WHAPI_NEWSLETTER_ID_PATTERN);
const WHAPI_NEWSLETTER_INVITE_CODE_REGEX = new RegExp(WHAPI_NEWSLETTER_INVITE_CODE_PATTERN);
const WHAPI_PRODUCT_ID_REGEX = new RegExp(WHAPI_PRODUCT_ID_PATTERN);

const BARE_PHONE_LIKE_REGEX = /^\+?[\d-]{7,31}$/;
const HAS_AT_SUFFIX_REGEX = /@/;

function fail(
	node: INode,
	message: string,
	itemIndex?: number,
): never {
	throw new NodeOperationError(node, message, { itemIndex });
}

function suggestChatIdFromBarePhone(raw: string): string {
	const digits = raw.replace(/^\+/, '').replace(/-/g, '');
	return `${digits}@s.whatsapp.net`;
}

export function assertWhapiChatId(
	chatId: string,
	node: INode,
	itemIndex?: number,
	displayName = 'Chat ID',
): string {
	const trimmed = chatId.trim();
	if (WHAPI_CHAT_ID_REGEX.test(trimmed)) {
		return trimmed;
	}

	if (BARE_PHONE_LIKE_REGEX.test(trimmed)) {
		const suggested = suggestChatIdFromBarePhone(trimmed);
		fail(
			node,
			`${displayName} must include a WhatsApp chat suffix, not a bare phone number. ` +
				`Use a full Chat ID such as ${suggested} (private chat). ` +
				`Values like "${trimmed}" are rejected here before the API call because Whapi returns HTTP 404 for them on GET /messages/list/{ChatID}.`,
			itemIndex,
		);
	}

	fail(
		node,
		`${displayName} must be a valid Whapi Chat ID (e.g. 447911123456@s.whatsapp.net, 120363123456789012@g.us, or 0@c.us). ` +
			`Incomplete IDs often cause HTTP 404 from the messages list endpoint.`,
		itemIndex,
	);
}

export function assertWhapiRecipient(
	to: string,
	node: INode,
	itemIndex?: number,
	displayName = 'Recipient',
): string {
	const trimmed = to.trim();
	if (!trimmed) {
		fail(node, `${displayName} is required`, itemIndex);
	}

	if (WHAPI_RECIPIENT_REGEX.test(trimmed)) {
		return trimmed;
	}

	if (trimmed.startsWith('+')) {
		fail(
			node,
			`${displayName} must not include a leading "+". Use the international number without "+", with or without a chat suffix (e.g. 447911123456 or 447911123456@s.whatsapp.net).`,
			itemIndex,
		);
	}

	fail(
		node,
		`${displayName} must match the Whapi recipient format: digits (optionally with @s.whatsapp.net, @g.us, etc.). See the Send Message docs for examples.`,
		itemIndex,
	);
}

export function assertWhapiMessageId(
	messageId: string,
	node: INode,
	itemIndex?: number,
	displayName = 'Message ID',
): string {
	const trimmed = messageId.trim();
	if (WHAPI_MESSAGE_ID_REGEX.test(trimmed)) {
		return trimmed;
	}

	if (BARE_PHONE_LIKE_REGEX.test(trimmed) && !HAS_AT_SUFFIX_REGEX.test(trimmed)) {
		fail(
			node,
			`${displayName} is not a phone number — it is the Whapi message ID from webhooks or GET messages (format like BAE5…-1234…). A phone number returns HTTP 404 on message endpoints.`,
			itemIndex,
		);
	}

	if (HAS_AT_SUFFIX_REGEX.test(trimmed)) {
		fail(
			node,
			`${displayName} must be a message ID, not a Chat ID or phone. Use the ID from the message payload (e.g. webhook "id" field), not ${trimmed}.`,
			itemIndex,
		);
	}

	fail(
		node,
		`${displayName} must match the Whapi message ID pattern. Copy it from a message in chat history or a webhook; invalid IDs often return HTTP 404.`,
		itemIndex,
	);
}

export function assertWhapiContactId(
	contactId: string,
	node: INode,
	itemIndex?: number,
	displayName = 'Contact ID',
): string {
	const trimmed = contactId.trim();
	if (WHAPI_CONTACT_ID_REGEX.test(trimmed)) {
		return trimmed;
	}

	if (/@g\.us|@newsletter/.test(trimmed)) {
		fail(
			node,
			`${displayName} is for a user contact, not a group or newsletter Chat ID (${trimmed}). Use digits, optional @s.whatsapp.net, or @lid per the contacts API.`,
			itemIndex,
		);
	}

	if (trimmed.startsWith('+')) {
		fail(
			node,
			`${displayName} must not include "+". Use digits only or append @s.whatsapp.net (e.g. 447911123456 or 447911123456@s.whatsapp.net).`,
			itemIndex,
		);
	}

	fail(
		node,
		`${displayName} must match the Whapi Contact ID format: 7–15 digits, optionally with @s.whatsapp.net or @lid. Invalid values often return HTTP 404.`,
		itemIndex,
	);
}

export function assertWhapiContactLid(
	contactLid: string,
	node: INode,
	itemIndex?: number,
	displayName = 'Contact LID',
): string {
	const trimmed = contactLid.trim();
	if (WHAPI_CONTACT_LID_REGEX.test(trimmed)) {
		return trimmed;
	}

	if (BARE_PHONE_LIKE_REGEX.test(trimmed) && !HAS_AT_SUFFIX_REGEX.test(trimmed)) {
		fail(
			node,
			`${displayName} must end with @lid (e.g. ${trimmed.replace(/^\+/, '')}@lid), not a bare phone number.`,
			itemIndex,
		);
	}

	if (trimmed.endsWith('@lid') && !/^\d{7,15}@lid$/.test(trimmed)) {
		fail(
			node,
			`${displayName} must be digits followed by @lid (7–15 digits), e.g. 123456789012345@lid.`,
			itemIndex,
		);
	}

	fail(
		node,
		`${displayName} must match ^[\\d]{7,15}@lid$. Invalid LIDs return HTTP 404 from GET /contacts/ids/{ContactLID}.`,
		itemIndex,
	);
}

export function assertWhapiCheckPhone(
	phone: string,
	node: INode,
	itemIndex?: number,
	displayName = 'Contact',
): string {
	const trimmed = phone.trim().replace(/^\+/, '').replace(/-/g, '');
	if (WHAPI_CHECK_PHONE_REGEX.test(trimmed)) {
		return trimmed;
	}

	if (HAS_AT_SUFFIX_REGEX.test(phone.trim())) {
		fail(
			node,
			`${displayName} for Check must be digits only (7–15 digits), without @s.whatsapp.net. Example: 447911123456.`,
			itemIndex,
		);
	}

	fail(
		node,
		`${displayName} must be a phone number with 7–15 digits (no "+" or separators).`,
		itemIndex,
	);
}

export function assertWhapiProductId(
	productId: string,
	node: INode,
	itemIndex?: number,
	displayName = 'Product ID',
): string {
	const trimmed = productId.trim();
	if (WHAPI_PRODUCT_ID_REGEX.test(trimmed)) {
		return trimmed;
	}

	fail(
		node,
		`${displayName} must be 10–18 digits (catalog product ID from <b>Get Products</b> or create response).`,
		itemIndex,
	);
}

export function assertWhapiNewsletterId(
	newsletterId: string,
	node: INode,
	itemIndex?: number,
	displayName = 'Newsletter ID',
): string {
	const trimmed = newsletterId.trim();
	if (WHAPI_NEWSLETTER_ID_REGEX.test(trimmed)) {
		return trimmed;
	}

	fail(
		node,
		`${displayName} must end with @newsletter (e.g. 123456789012345678@newsletter). Use <b>Get Newsletters</b> to list channel IDs.`,
		itemIndex,
	);
}

export function assertWhapiNewsletterInviteCode(
	inviteCode: string,
	node: INode,
	itemIndex?: number,
	displayName = 'Invite Code',
): string {
	const trimmed = inviteCode.trim();
	if (WHAPI_NEWSLETTER_INVITE_CODE_REGEX.test(trimmed)) {
		return trimmed;
	}

	fail(
		node,
		`${displayName} must be 24 alphanumeric characters (newsletter invite code from Whapi channel invite link).`,
		itemIndex,
	);
}

export function assertWhapiLabelId(
	labelId: string,
	node: INode,
	itemIndex?: number,
	displayName = 'Label ID',
): string {
	const trimmed = labelId.trim();
	if (WHAPI_LABEL_ID_REGEX.test(trimmed)) {
		return trimmed;
	}

	fail(
		node,
		`${displayName} must be 1–2 digits (e.g. 1 or 12). Use <b>Get Labels</b> to list label IDs from your WhatsApp Business account.`,
		itemIndex,
	);
}

export function assertWhapiCommunityGroupId(
	communityOrGroupId: string,
	node: INode,
	itemIndex?: number,
	displayName = 'Community ID',
): string {
	const trimmed = communityOrGroupId.trim();
	if (WHAPI_COMMUNITY_GROUP_ID_REGEX.test(trimmed)) {
		return trimmed;
	}

	fail(
		node,
		`${displayName} must be a WhatsApp community or group ID ending with @g.us (e.g. 120363123456789012@g.us). Use Get Communities to list IDs.`,
		itemIndex,
	);
}

export function assertWhapiContactAuthorFilter(
	author: string,
	node: INode,
	itemIndex?: number,
): string {
	const trimmed = author.trim();
	if (!trimmed) {
		return trimmed;
	}

	if (WHAPI_CONTACT_ID_REGEX.test(trimmed)) {
		return trimmed;
	}

	fail(
		node,
		`Author filter must match Whapi Contact ID format (digits with optional @lid or @s.whatsapp.net), not a full group Chat ID.`,
		itemIndex,
	);
}