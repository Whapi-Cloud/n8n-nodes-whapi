# n8n-nodes-whapi

This is an n8n community node. It lets you use Whapi service in your n8n workflows.

[Whapi.Cloud](https://whapi.cloud/) provides an API gateway that seamlessly integrates WhatsApp with your website, app, or CRM. It supports sending messages to groups, channels, statuses and communities without restrictions.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/reference/license/) workflow automation platform.

Typical setups with this package:

1. A customer writes on WhatsApp, **Whapi Trigger** starts an n8n workflow, and the workflow updates a CRM or ticket system.
2. A customer writes on WhatsApp, the trigger starts a workflow, and the workflow calls an AI step and replies with **Whapi → Message → Send**.
3. An event in your CRM or database starts a workflow, and the workflow sends a WhatsApp message (text or media) through **Whapi**.

[Installation](#installation)  
[Compatibility](#compatibility)  
[Operations](#operations)  
[Credentials](#credentials)  
[Examples](#examples)  
[Development](#development)  
[Resources](#resources)  

---

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation.

In n8n, go to **Settings → Community nodes**, click **Install**, and enter:

```text
n8n-nodes-whapi
```

On self-hosted n8n you can also install the package with npm or pnpm inside the n8n environment, or add it via your deployment’s community-node mechanism. Restart n8n after installing so the **Whapi** and **Whapi Trigger** nodes appear in the editor.

---

## Compatibility

- Minimum n8n version: **1.0.0** (community nodes)
- Node.js: **>=18.10**
- Package manager for development: **pnpm >=9.1** (see [Development](#development))

---

## Operations

This package includes basic operations:

- Send text and media message  
- Get message by ID  
- Check phone number  
- Custom API call to any `https://gate.whapi.cloud/` endpoint  

And events:

- All messages events (new message, message deletion …)  
- All groups events (new group, new group participant …)  

### Whapi node

Action node for your Whapi channel API (`https://gate.whapi.cloud`).

In the n8n node panel, each **Resource / Operation** includes links in the operation description. The node **Documentation** button opens the [API reference](https://whapi.cloud/docs). **Whapi Trigger** links to the [incoming webhooks format](https://support.whapi.cloud/help-desk/receiving/webhooks/incoming-webhooks-format) in the **Trigger On** field and in each event option.

| Resource | Operation | Description |
|----------|-----------|-------------|
| Message | Send Message | Text, image, video, audio, voice, document, or contact |
| Message | Get Message | Retrieve a message by ID |
| Message | Get Messages by Chat ID | `GET /messages/list/{ChatID}` |
| Message | Send Link Preview Message | `POST /messages/link_preview` |
| Message | Send Poll Message | `POST /messages/poll` |
| Message | Send Interactive Message | `POST /messages/interactive` (JSON body) |
| Message | Send Carousel Message | `POST /messages/carousel` (JSON body) |
| Message | Forward Message | `POST /messages/{MessageID}` |
| Message | Mark Message as Read | `PUT /messages/{MessageID}` |
| Message | Delete Message | `DELETE /messages/{MessageID}` |
| Message | React to Message | `PUT /messages/{MessageID}/reaction` |
| Contact | Get Contacts | List address book contacts (`GET /contacts`) |
| Contact | Get Contact | Get one contact by ID (`GET /contacts/{ContactID}`) |
| Contact | Add Contact | Add or update a contact (`PUT /contacts`) |
| Contact | Edit Contact | Change contact name (`PATCH /contacts/{ContactID}`) |
| Contact | Delete Contact | Remove from address book (`DELETE /contacts/{ContactID}`) |
| Contact | Get LID by ID | Resolve LID for a user ID (`GET /contacts/lids/{ContactID}`) |
| Contact | Get Phone Number by LID | Resolve ID from LID (`GET /contacts/ids/{ContactLID}`) |
| Contact | Check | Check whether a phone number is registered on WhatsApp |
| Community | (various) | Communities API: list/create, link/unlink/join groups, participants, admins, send event (`POST /messages/event`) |
| Chat | Get Chats | `GET /chats` |
| Chat | Delete Chat | `DELETE /chats/{ChatID}` |
| Chat | Archive/Unarchive Chat | `POST /chats/{ChatID}` with `{ "archive": true/false }` |
| Chat | Chat Settings Management | `PATCH /chats/{ChatID}` (pin, mute, read/unread, disappearing messages) |
| Group | (various) | Groups API: list/create, invite, info/settings, participants, join requests, admins |
| Label | (various) | WhatsApp Business labels: list/create/rename/delete, chat associations |
| Newsletter | (various) | WhatsApp Channels: quiz/question posts, subscribe, messages, invite link, paid partnership label |
| Product | (various) | Business catalog: list/create/update products, catalog by phone or Chat ID |
| Status | (various) | WhatsApp Stories: list, publish text/media, view statistics (`GET /statuses/{MessageID}`) |
| Account | (various) | QR login (image / base64 / raw), auth code, logout, device and contact profile |
| Custom API Call | Custom API Call | Authenticated HTTP request to a Whapi gate path (see [API reference](https://whapi.cloud/docs)) |

#### Custom API Call

| Parameter | Description |
|-----------|-------------|
| **Method** | `GET`, `POST`, `PUT`, `PATCH`, or `DELETE` |
| **Path** | Relative gate path (e.g. `chats`) or full `https://gate.whapi.cloud/…` URL (exact host only; no credentials or custom port) |
| **Query Parameters** | Optional name/value pairs |
| **JSON Body** | Optional body for `POST`, `PUT`, and `PATCH` |

#### Message → Send

| Parameter | Description |
|-----------|-------------|
| **Recipient** | Phone number (e.g. `447911123456`) or group/channel **Chat ID**. Chat IDs from a webhook payload can be reused in expressions (e.g. `{{ $json.chat_id }}` — field names depend on the Whapi webhook body). |
| **Message Type** | `text`, `image`, `video`, `audio`, `voice`, `document`, `contact` |
| **Body** | Text for `text` and `contact` types (required when visible) |
| **Media String** | URL, media ID, or base64 for media types (required when visible) |
| **Additional Fields** | Optional **Typing Time**, **Caption** (media), **Recording Time** / **Duration** / **Waveform** (voice) |

Use expressions from earlier nodes for **Recipient**, **Body**, and media fields. The API response is returned as the output item.

#### Other Message operations

| Operation | Main parameters |
|-----------|-----------------|
| **Get Message** | **Message ID** |
| **Get Messages by Chat ID** | **Chat ID**; optional filters (count, offset, time range, `from_me`, sort, …) |
| **Send Link Preview** | **Recipient**, **Body**, **Title**; optional canonical URL, description, preview image |
| **Send Poll** | **Recipient**, **Title**, **Options** (2–12); optional single/multiple choice |
| **Send Interactive** / **Send Carousel** | **Recipient** + **Message JSON** (full Whapi payload; see API reference) |
| **Forward** | **Message ID**, **Recipient**; optional **Force** |
| **Mark as Read** / **Delete** | **Message ID** |
| **React** | **Message ID**, **Reaction** (empty removes reaction) |

#### Contact operations

| Operation | Main parameters |
|-----------|-----------------|
| **Get Contacts** | Optional **Count** (1–500), **Offset** |
| **Get Contact** | **Contact ID** (phone or `@s.whatsapp.net` / `@lid`) |
| **Add Contact** | **Phone**, **Name** |
| **Edit Contact** | **Contact ID**, **Name** |
| **Delete Contact** | **Contact ID** |
| **Get LID by ID** | **Contact ID** |
| **Get Phone Number by LID** | **Contact LID** (e.g. `123456789012345@lid`) |
| **Check** | **Contact** — phone number to check (e.g. `447911123456`) |

---

### Whapi Trigger node

Starts a workflow when Whapi sends a webhook to n8n.

| Option | Description |
|--------|-------------|
| **Messages Events** | Message-related webhooks (create, update, delete, etc., as configured on the channel) |
| **Groups Events** | Group-related webhooks |

**Activation:** When you activate the workflow, the node registers n8n’s webhook URL on your Whapi channel settings (existing webhooks on the channel are kept; this trigger’s URL is added or updated for the selected event types). When you deactivate the workflow, only this trigger’s URL is removed from the channel.

**Payload:** Each request that matches the selected events becomes one item. The item body is the JSON Whapi posted to the webhook. Exact fields are defined in the [Whapi API Incoming webhooks format docs](https://support.whapi.cloud/help-desk/receiving/webhooks/incoming-webhooks-format); map them in expressions from `$json`.

You can copy the production webhook URL from the trigger’s webhook panel in n8n if you need to register it manually in the [Whapi Panel](https://panel.whapi.cloud/).

---

## Credentials

For using Whapi Api you need to provide channel token. You can find it on your channel page https://panel.whapi.cloud/channels/{channel-id}

Create a credential named **Whapi API** in n8n:

| Field | What to paste |
|-------|----------------|
| **Access Token** | Channel token from the channel page in [Whapi Panel](https://panel.whapi.cloud/) |
| **Channel ID** | Optional. Channel ID from the URL `panel.whapi.cloud/channels/{channel-id}` |

Steps:

1. Log in to [Whapi Panel](https://panel.whapi.cloud/) and open your channel.
2. Copy the **Token** from channel settings.
3. In n8n: **Credentials → New → Whapi API**, paste the token.
4. Optionally fill **Channel ID**.
5. Click **Test** — a successful test calls `GET https://gate.whapi.cloud/limits`.

The same credential is used by **Whapi** and **Whapi Trigger**. The token stays in the credential store; you select the credential on each node instead of pasting the token again. If you change the credential, nodes keep using whichever credential is selected on them.

The credential type also supports generic authentication (Bearer header) for the n8n **HTTP Request** node when you call other Whapi endpoints manually.

---

## Examples

**Auto-reply to an incoming message**

1. **Whapi Trigger** — enable **Messages Events**.
2. **Whapi → Message → Send** — set **Recipient** from the trigger payload and **Body** to your reply text.

**Forward incoming data to a CRM**

1. **Whapi Trigger**.
2. **HTTP Request** (or CRM node) — post relevant fields from `{{ $json }}` to your system.

**Outbound notification from another system**

1. Your schedule, webhook, or CRM trigger.
2. **Whapi → Message → Send** — map phone or chat ID and message text or media from the incoming item.

---

## Development

Repository: [github.com/Whapi-Cloud/n8n-nodes-whapi](https://github.com/Whapi-Cloud/n8n-nodes-whapi)  
npm package: [n8n-nodes-whapi](https://www.npmjs.com/package/n8n-nodes-whapi)

```bash
pnpm install
pnpm build
pnpm lint
```

- `pnpm build` — compile TypeScript to `dist/` and copy icons (required before local linking or publish).
- `pnpm dev` — watch TypeScript rebuild.

To try the node in a local n8n instance, link or install the built package into your n8n custom extensions path according to the [community nodes development docs](https://docs.n8n.io/integrations/community-nodes/build-community-nodes/).

Publishing to npm is done via GitHub Actions when a version tag `v*` is pushed (see `.github/workflows/publish.yml` when present in the repo).

---

## Resources

* [n8n community nodes documentation](https://docs.n8n.io/integrations/community-nodes/)
* [Whapi API documentation](https://whapi.cloud/docs)
* [Whapi Panel](https://panel.whapi.cloud/)

---

## License

[MIT](LICENSE.md)
