# CURATED — Policy Pack (Draft for Owner Approval)

**Version:** 2.1
**Prepared:** 1 December 2026
**Status:** DRAFT — not yet published
**Owner:** Nikhil Pol

---

## 1. What is in this folder

| File | Website page | Core purpose |
|---|---|---|
| `01-return-and-exchange-policy.md` | No Return & No Refund Policy | Absolute no-return, no-refund, no-exchange position; no exceptions or claim window |
| `02-shipping-policy.md` | Shipping Policy | Processing, dispatch, delivery estimates, location-based charges, tracking, transit issues |
| `03-terms-and-conditions.md` | Terms and Conditions | Contract of sale, payments, shipping charges, no-return acknowledgment, accounts, DPDP consent |
| `04-privacy-policy.md` | Privacy Policy | DPDP Act 2023 compliance, checkout consent, email/password and Google sign-in, data rights |

These replace the short, hard-coded summaries currently inside `client/src/components/PolicyModal.jsx`.

---

## 2. Facts taken from the existing product (not invented)

- Brand: **CURATED**; tagline: **SEARCHED • FILTERED • QUALITY CHECKED • HANDPICKED**.
- Market: India; currency INR (₹); mobile-first.
- Business owner: **Nikhil Pol**.
- Support email in the live code: **hello.curatedindia@gmail.com**.
- Inventory: predominantly **one-of-one**; condition grades **New / Unused**, **Excellent — Pre-Owned**, **Very Good — Pre-Owned**.
- Prepaid only; **no Cash on Delivery**; payments via **Razorpay** (UPI / cards / net banking).
- Checkout: mandatory no-return acknowledgment, recorded with policy version and timestamp.
- 10-minute checkout hold; payment reversed if the piece is sold before payment lands.
- Accounts via **Google OAuth (Supabase)**; in-app account deletion exists.
- Shipping in the code already supports per-item `delivery_charge` / `deliveryCharge`, so location-based charging is technically possible.
- No analytics/GA4 code is present in the current client.

---

## 3. Changes made in this revision (v2.1)

1. **No exceptions.** The four governed exceptions, claim process, review, resolution, refund method, return logistics, and quarantine sections have been removed from the No Return policy.
2. **No 48-hour window.** Every reference to a 48-hour claim window has been removed. The sale is final at payment.
3. **No free shipping.** Removed the ₹1,499 free-shipping threshold everywhere.
4. **No flat ₹99 fee.** Shipping is now described as location-based and calculated at checkout from pincode, zone, weight/dimensions, number of pieces, and courier service.
5. **Privacy acknowledgment at checkout.** The Terms and Privacy Policy now require a second mandatory checkbox: the customer must accept the Privacy Policy before the order can be placed.
6. **DPDP Act, 2023.** Added detailed consent, purpose limitation, data-principal rights, grievance, and Data Protection Board language.
7. **Accounts and sign-in.** Added a dedicated section explaining email/password and Google sign-in, how the email is used, and that plaintext passwords are never stored.

---

## 4. Must-confirm facts (placeholders in the documents)

These are the only things I did **not** guess. Replace each `[[TOKEN]]` before publishing.

| Token | What is needed | Note |
|---|---|---|
| `[[SELLER_LEGAL_NAME]]` | Exact legal seller name | If a sole proprietorship: "Nikhil Pol trading as CURATED". If a registered business: exact registered name. |
| `[[REGISTERED_ADDRESS]]` | Full registered/business address | Required under the E-Commerce Rules, 2020. |
| `[[GSTIN]]` | GSTIN, or "Not registered" | Also confirm whether prices are GST-inclusive. |
| `[[JURISDICTION_CITY]]` | City whose courts have jurisdiction | Usually the seller's registered city. |
| `[[SUPPORT_WHATSAPP]]` | Real WhatsApp support number | Current code defaults to the placeholder `+919876543210`. |
| `[[INSTAGRAM_HANDLE]]` | Official Instagram URL/handle | Current code links to `https://instagram.com` (placeholder). |
| `[[GRIEVANCE_OFFICER_NAME]]` | Name of grievance officer | Can be Nikhil Pol. |
| `[[GRIEVANCE_OFFICER_ADDRESS]]` | Address for grievance notices | Can match the registered address. |
| `[[GRIEVANCE_OFFICER_EMAIL]]` | Grievance email | Can be the main support email. |
| `[[GRIEVANCE_OFFICER_PHONE]]` | Grievance phone | Required for E-Commerce Rules compliance. |

---

## 5. Business rules now written into the policies

Confirm each one before publishing.

1. **Returns/refunds/exchanges:** none. No exceptions, no claim window, no store credit.
2. **Shipping:** location-based, calculated at checkout; no flat fee; no free-shipping threshold.
3. **Dispatch:** 1–2 business days (up to 3 during drops).
4. **Delivery estimates:** metros 2–4, Tier 2/3 4–7, remote/North-East 7–10 business days from dispatch.
5. **Cancellation:** allowed only before dispatch; after dispatch the sale is final.
6. **Refused/unclaimed parcels:** treated as change-of-mind cancellation; original shipping charge not reversed; RTO cost deducted.
7. **Lost in transit / visibly damaged parcel:** trace with courier; if undeliverable, cancel the order and reverse the payment in full.
8. **Checkout consent:** both the No Return acknowledgment and the Privacy Policy acknowledgment are mandatory.
9. **Marketing consent:** separate opt-in only; never bundled with checkout.
10. **Policy version:** 2.1, effective on publication. The checkout currently stamps `1.0`; this must be updated.
11. **Analytics:** none at launch (privacy policy says so). Confirm this stays true, or update the policy if GA4 is added.

---

## 6. Website integration checklist (after approval)

- [ ] Replace the four hard-coded blocks in `PolicyModal.jsx` with the approved text.
- [ ] Add footer links for **Shipping Policy**, **Terms**, and **Privacy** (footer currently only opens the no-return policy).
- [ ] Add a **mandatory Privacy Policy checkbox** to the checkout form, next to the no-return checkbox.
- [ ] Disable the payment button until **both** checkboxes are ticked.
- [ ] Store the privacy policy version and consent timestamp against the order.
- [ ] Update `policy_version` in `useRazorpayCheckout.js` from `'1.0'` to `'2.1'` (two places).
- [ ] Align the version shown in `CheckoutModal.jsx` / `PolicyModal.jsx` (currently 1.0 vs 1.1).
- [ ] Remove the free-shipping progress banner and threshold logic from `CartDrawer.jsx`.
- [ ] Remove `shipping_flat_rate` and `shipping_free_threshold` from the admin settings UI, or relabel them as unused.
- [ ] Replace the Instagram placeholder (`https://instagram.com`) in `Footer.jsx` and `ContactView.jsx`.
- [ ] Replace the WhatsApp placeholder (`+919876543210`) in `ContactView.jsx`.
- [ ] Ensure the checkout acknowledgment text names the policy version.
- [ ] Have a lawyer review the final text before launch (PRD `D-13`).

---

## 7. Two honest flags

**1. Email/password sign-in is not in the code yet.** The client currently uses only Google OAuth (`signInWithOAuth`). The privacy policy and Terms describe both email/password and Google because you asked for that wording. Either implement email/password sign-up before publishing, or remove those references. Leaving them in while the feature does not exist would make the policy inaccurate.

**2. The absolute no-return position still needs one legal sentence.** The policy now says "no returns, no refunds, no exchanges, no exceptions" as the commercial rule. Section 11 of the return policy keeps a narrow statement that non-excludable statutory rights are unaffected. That is not a customer-facing exception — it is the legal floor under the Consumer Protection Act, 2019. Removing it would not make the policy stronger; it would only make it look like CURATED is trying to contract out of law, which consumer forums and payment gateways treat badly. The commercial promise remains absolute.

---

## 8. Legal note

These documents are drafted to fit CURATED's actual operating model and Indian law. They are not a substitute for advice from an Indian lawyer. The no-return position is strong for **preference-based** returns. It cannot lawfully override remedies for non-delivery, defective goods, or misdescription — which is why the policy handles non-delivery as an order cancellation and keeps the statutory-rights sentence.
