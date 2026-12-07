# Security review

For a new endpoint, a sharing feature, a public path, an outside connection or anything handling files.
Done by someone other than the author. Tick every line or write why it does not apply.

**Identity and access**
- [ ] Every new route checks the verified sign-in; nothing reads identity from a header, body or query
- [ ] Every query binds the signed-in person's id, or the owner id / role returned by the one gate (team apps: the team's permission check)
- [ ] Ids from the request are looked up through the gate; "not yours" gives 404, like "not found"
- [ ] Roles are checked on the server for every write; viewers cannot write by calling the API directly
- [ ] A second way into a shared thing goes through the same gate and never gives more than the owner could
- [ ] Trash, history, attachments and export links follow the same permission as the thing itself
- [ ] Tests: someone else's id → 404; viewer write → 403; forged identity → refused

**Input and output**
- [ ] Every field validated on the server against an allowlist (type, length, format, known values)
- [ ] Parameterised queries only; no SQL, command or path built from input
- [ ] Everything shown to another person is escaped; no unescaped `innerHTML`
- [ ] Uploads: type by content, size and count limits, random key, served with nosniff + sandbox CSP
- [ ] The server fetches only fixed hosts — never a URL from a person

**Abuse**
- [ ] Rate limit on anything that sends, invites, uploads, searches or exports
- [ ] Size caps on bodies and lists; paging on every list
- [ ] Writes that might be sent twice do nothing the second time

**Secrets and platform**
- [ ] No secret added to code, logs, the browser or the diff; new secrets in the register with an owner
- [ ] Headers unchanged or tightened; any CSP loosening written down with its reason
- [ ] New public path? Listed in the project's docs, as narrow as possible, and in the threat model

**Logging**
- [ ] Refusals and errors logged with id, route, code — no personal data
- [ ] Threat model updated
