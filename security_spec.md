# VELKR Inquiry Security Specification

## 1. Data Invariants
- Every inquiry in `/inquiries/{inquiryId}` must contain strictly the 8 blueprint keys (`name`, `company`, `email`, `details`, `source`, `status`, `createdAt`, `updatedAt`).
- New inquiries created by visitors must start with `status == 'new'`, `createdAt == request.time`, and `updatedAt == request.time`.
- Visitors cannot read, list, update, or delete any inquiry (preventing PII exposure).
- Only verified VELKR studio administrators (`email_verified == true` and email in the studio admin allowlist) can list, read, update (`status` + `updatedAt` only), or delete inquiries.
- Client-submitted inquiry fields (`name`, `company`, `email`, `details`, `source`, `createdAt`) are immutable after creation.

## 2. Adversarial Payloads ("Dirty Dozen")
1. Unauthenticated `list` on `/inquiries` -> `PERMISSION_DENIED`
2. Authenticated non-admin `get` on `/inquiries/{id}` -> `PERMISSION_DENIED`
3. Authenticated admin with `email_verified: false` -> `PERMISSION_DENIED`
4. Create inquiry with ghost field `isAdmin: true` -> `PERMISSION_DENIED`
5. Create inquiry with forged `status: 'reviewed'` -> `PERMISSION_DENIED`
6. Create inquiry with client-forged `createdAt` (not `request.time`) -> `PERMISSION_DENIED`
7. Create inquiry with oversized `details` (> 3000 chars) -> `PERMISSION_DENIED`
8. Create inquiry with invalid `inquiryId` containing `$` or > 128 chars -> `PERMISSION_DENIED`
9. Create inquiry with invalid `source: 'api_bypass'` -> `PERMISSION_DENIED`
10. Update inquiry attempting to rewrite client `email` or `details` -> `PERMISSION_DENIED`
11. Update inquiry attempting to change `createdAt` -> `PERMISSION_DENIED`
12. Write to arbitrary collection `/users/attacker` -> `PERMISSION_DENIED`
