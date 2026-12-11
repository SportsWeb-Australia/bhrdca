/* =====================================================================
   BHRDCA REP STORE — ONLINE PAYMENT LINKS  (edit this file only)
   ---------------------------------------------------------------------
   For each item below, paste that product's Stripe Payment Link between
   the quotes, e.g.
        "rep-female": "https://buy.stripe.com/xxxxxxxx",
   Leave it as "" and that button shows a "not live yet" message instead
   of going anywhere — the page never breaks. Nothing else needs changing.

   Create the links in the BHRDCA Stripe Dashboard:
     Products → add the fee → Create payment link → copy the link here.
   Configure each link's captured fields exactly as set out in
   STORE-STRIPE-SETUP.md (child's name, parent contact, Team dropdown).
   ===================================================================== */
window.STORE_LINKS = {
  "rep-female": "https://buy.stripe.com/9B6cN5gK22xFecog9Ke3e00",  // BHRDCA Rep Affiliation Fees — Female  ($185.00)
  "rep-male":   "https://buy.stripe.com/7sY28r3Xg8W3c4g8Hie3e01",  // BHRDCA Rep Affiliation Fees — Male    ($225.00)
};

/* Sponsorship Payment link (used by /sponsorship-payment only). Customer-entered
   amount, AUD, $100–$10,000, one-off. Leave "" to make the button show a
   "not live yet" message instead of navigating — the page never breaks. */
window.SPONSORSHIP_PAY_LINK = "https://buy.stripe.com/cNieVd51kgoveco4r2e3e02";
