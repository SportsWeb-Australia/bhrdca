# BHRDCA Rep Store — Stripe setup

The store page (`/store`) is **static**. Each "Pay online" button simply opens a
**Stripe Payment Link** — Stripe hosts the checkout and collects the money, so
the BHRDCA site never touches card details. This mirrors the Home Hill Golf Club
setup.

You create the links in the **BHRDCA Stripe account**, then paste them into
`store-links.js`. Nothing else needs editing.

---

## 1. Create the two products

In the Stripe Dashboard → **Products** → add each fee:

| Product | Price (AUD) |
|---|---|
| BHRDCA Rep Affiliation Fees — Female | 185.00 |
| BHRDCA Rep Affiliation Fees — Male | 225.00 |

(Prices already include card transaction fees, same as last year.)

## 2. For each product → **Create payment link**

Set the link up to capture info the clean, structured way (this replaces last
year's single free-text "Child Name & Team" box):

**Checkout fields:**

- **Collect customers' names → ON.** This "Name" field = **the player / child's
  full name**. (The hint text on the store page tells parents to enter the child
  here.)
- **Collect phone numbers → ON** → the **parent/guardian** mobile.
- Email is always collected → the **parent/guardian** email (the receipt and any
  cap-presentation details go here).

**Custom fields (add these two):**

1. **Team** — type **Dropdown** — *Required*. A dropdown means no typos and the
   registrations collate cleanly. Use the age-group + shield labels below.
   Each payment link only needs its own gender's teams:

   **Female Rep link ($185) — 2 options:**
   - U12 Girls – Claudia Fatone Shield
   - U14 Girls – Julie Savage Shield

   **Male Rep link ($225) — 6 options:**
   - U12 Boys – Keith Mitchell Shield
   - U12 Boys – Phil Arnold Shield
   - U13 Boys – Des Nolan Cup
   - U13 Boys – Mark Keating Shield
   - U14 Boys – Russell Allen Shield
   - U16 Boys – Keith Mackay Shield

   *(Source: current rep teams on /juniors as at Nov 2026. If a rep team is
   added/changed, update the Stripe dropdown to match.)*
2. **Parent / guardian name** — type **Text** — *Required*.

**Other settings:**
- Quantity adjustable → **OFF** (one checkout = one player; parents pay again for
  a second child, which keeps each registration's data clean).
- After payment → show confirmation, or redirect to `https://bhrdca.com.au/` —
  your choice.
- Turn **ON** "Save a card / create customer" only if you want a customer record;
  not required.

## 3. Paste the links

Copy each payment link (`https://buy.stripe.com/…`) into `store-links.js`:

```js
window.STORE_LINKS = {
  "rep-female": "https://buy.stripe.com/XXXX",  // $185
  "rep-male":   "https://buy.stripe.com/YYYY",  // $225
};
```

Leaving a link `""` makes that button show a friendly "not live yet" message
instead of going anywhere — safe to deploy half-finished.

---

## Field mapping summary (what you asked for)

| At checkout | Captured value |
|---|---|
| **Name** | Child / player's full name |
| **Team** (dropdown) | Player's rep team |
| Email | Parent/guardian email (receipt) |
| Phone | Parent/guardian mobile |
| Parent / guardian name (custom field) | Parent/guardian name |

## Still needed from you

1. ~~The list of rep teams for the Team dropdown.~~ **DONE** — age-group + shield
   lists are in section 2 above (Female = 2 options, Male = 6).
2. ~~Confirm the **BHRDCA Stripe account** exists.~~ **DONE** — account confirmed
   (Carson, 25 Nov 2026). Links come from BHRDCA's own Stripe.
3. ~~Create the two Payment Links and send them to me.~~ **DONE** (25 Nov 2026).
   Live links pasted into `store-links.js` and deployed:
   - Female $185 → `https://buy.stripe.com/9B6cN5gK22xFecog9Ke3e00`
   - Male $225 → `https://buy.stripe.com/7sY28r3Xg8W3c4g8Hie3e01`
   Both verified: correct price, Team dropdown, Parent/guardian name field, phone + name collection. **Store is live** (still hidden — not in nav/sitemap until Carson says go public).

## Notes

- The page is **hidden**: `noindex`, not in the nav, not in the sitemap. It lives
  at `/store` for testing. Say the word and I'll add it to the menu when you're
  ready to go live.
- To test a real payment end-to-end, use Stripe **test mode** links first (test
  card `4242 4242 4242 4242`), then swap to live links.
