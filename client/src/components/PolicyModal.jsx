import React, { useState } from 'react';
import { X, ShieldAlert, Truck, FileText, Lock } from 'lucide-react';

const POLICY_TABS = [
  { id: 'no-return', label: 'No Return & No Refund', icon: ShieldAlert },
  { id: 'shipping', label: 'Shipping Policy', icon: Truck },
  { id: 'terms', label: 'Terms & Conditions', icon: FileText },
  { id: 'privacy', label: 'Privacy Policy', icon: Lock }
];

function normalizePolicyType(type) {
  if (!type) return null;
  return type.replace(/^policy-/, '');
}

function Section({ title, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      <h3 style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
        {title}
      </h3>
      {children}
    </div>
  );
}

function HighlightBox({ title, children }) {
  return (
    <div style={{
      backgroundColor: 'var(--bg-surface)',
      padding: '14px 16px',
      borderRadius: 'var(--radius-sm)',
      border: '1px solid var(--border-subtle)',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    }}>
      {title && (
        <h3 style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
          {title}
        </h3>
      )}
      {children}
    </div>
  );
}

export default function PolicyModal({ type, onClose, settings }) {
  const normalized = normalizePolicyType(type);
  const [tabOverride, setTabOverride] = useState({ forType: normalized, tab: normalized || 'no-return' });

  const activeTab = tabOverride.forType === normalized ? tabOverride.tab : (normalized || 'no-return');
  const setActiveTab = (tab) => setTabOverride({ forType: normalized, tab });

  if (!type) return null;

  const customWhatsapp =
    settings?.whatsapp_number && settings.whatsapp_number !== '+919876543210'
      ? settings.whatsapp_number
      : null;

  const sellerFooter = (otherPolicies) => (
    <div style={{
      borderTop: '1px solid var(--border-subtle)',
      paddingTop: '12px',
      fontSize: '12px',
      color: 'var(--text-muted)',
      display: 'flex',
      flexDirection: 'column',
      gap: '4px'
    }}>
      <div><strong>Seller:</strong> CURATED (Owner: Nikhil Pol) • <strong>Support:</strong> hello.curatedindia@gmail.com</div>
      {customWhatsapp && <div><strong>WhatsApp:</strong> {customWhatsapp}</div>}
      <div><strong>Governing Law:</strong> Laws of India</div>
      <div style={{ fontStyle: 'italic', marginTop: '4px' }}>{otherPolicies}</div>
    </div>
  );

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(18, 18, 18, 0.72)',
        backdropFilter: 'blur(8px)',
        zIndex: 350,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        overflowY: 'auto'
      }}
    >
      <div
        className="glass-panel"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '720px',
          maxHeight: '90vh',
          overflowY: 'auto',
          borderRadius: 'var(--radius-md)',
          backgroundColor: '#FFFFFF',
          border: '1px solid var(--border-active)',
          padding: '28px',
          boxShadow: 'var(--shadow-lg)',
          position: 'relative'
        }}
      >
        <button
          onClick={onClose}
          aria-label="Close modal"
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-subtle)',
            color: 'var(--text-primary)',
            borderRadius: 'var(--radius-full)',
            width: '36px',
            height: '36px',
            minHeight: '36px',
            padding: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
        >
          <X size={18} />
        </button>

        {/* Policy Switcher Tabs (in document order 01–04) */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '6px',
          marginBottom: '20px',
          paddingRight: '40px',
          borderBottom: '1px solid var(--border-subtle)',
          paddingBottom: '14px'
        }}>
          {POLICY_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  minHeight: '32px',
                  padding: '6px 12px',
                  fontSize: '11px',
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                  borderRadius: 'var(--radius-sm)',
                  border: isActive ? '1px solid #121212' : '1px solid var(--border-subtle)',
                  backgroundColor: isActive ? '#121212' : 'var(--bg-secondary)',
                  color: isActive ? '#FFFFFF' : 'var(--text-secondary)',
                  gap: '6px'
                }}
              >
                <Icon size={13} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* 01. NO RETURN & NO REFUND POLICY */}
        {activeTab === 'no-return' && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px', color: 'var(--sage-primary)' }}>
              <ShieldAlert size={22} />
              <h2 style={{ fontSize: '19px', fontWeight: 800, margin: 0 }}>NO RETURN &amp; NO REFUND POLICY</h2>
            </div>
            <div style={{ fontSize: '11.5px', color: 'var(--text-muted)', marginBottom: '18px' }}>
              Policy Version 2.1 • Last Updated: 1 December 2026 • Applies to all orders placed on CURATED
            </div>

            <div style={{ fontSize: '13.5px', lineHeight: 1.7, color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <HighlightBox title="The Rule, In One Line">
                <p style={{ margin: 0, color: 'var(--text-primary)' }}>
                  <strong>All sales are final. CURATED does not accept returns, does not issue refunds, and does not offer exchanges. There are no exceptions, no return window, and no store credit.</strong>
                </p>
                <p style={{ margin: 0 }}>
                  By placing an order and ticking the mandatory acknowledgments at checkout, you confirm that you have read and accepted this policy and our Privacy Policy.
                </p>
              </HighlightBox>

              <Section title="1. Why CURATED Has a No-Return Policy">
                <p style={{ margin: 0 }}>
                  CURATED sells one-of-one and strictly limited garments. Every piece is searched, filtered, quality checked, measured, and photographed by hand before it is listed. In most cases, there is exactly <strong>one unit</strong> of a piece on our platform.
                </p>
                <ul style={{ paddingLeft: '20px', margin: 0, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <li>A returned garment cannot be sold again as a fresh piece, and a size exchange is almost never possible because a second unit rarely exists.</li>
                  <li>Every listing carries exact manual measurements and an honest condition grade so you can buy with confidence before paying.</li>
                  <li>Prices reflect a piece that has already passed inspection rather than stock priced for repeat circulation.</li>
                </ul>
              </Section>

              <Section title="2. What &ldquo;All Sales Are Final&rdquo; Means">
                <ul style={{ paddingLeft: '20px', margin: 0, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <li>You cannot return a piece because it does not fit, because you changed your mind, or because it looks different in person.</li>
                  <li>You cannot exchange a piece for another size, colour, style, or product.</li>
                  <li>We do not issue refunds, store credit, or gift cards in place of a return.</li>
                  <li>There is no return window and no claim window. The sale is final at the moment of payment.</li>
                  <li>We do not accept returns sent to us, with or without prior contact. This applies equally to New / Unused and Pre-Owned pieces.</li>
                </ul>
              </Section>

              <Section title="3. What Is Not Grounds for Return, Exchange, or Refund">
                <ul style={{ paddingLeft: '20px', margin: 0, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <li><strong>Fit or size mismatch / ordering the wrong size:</strong> Please measure a garment you own and compare with listed measurements before ordering.</li>
                  <li><strong>Colour or texture variation:</strong> Screens and lighting can shift colour slightly.</li>
                  <li><strong>Minor wear consistent with the disclosed condition grade:</strong> Light pilling, faint fading, or softened fabric consistent with the grade is disclosed, not a defect.</li>
                  <li><strong>Measurement variance within tolerance:</strong> Manual flat measurements may vary by up to <strong>0.5 inch (1.27 cm)</strong>.</li>
                  <li><strong>Change of mind, buyer&apos;s remorse, gifting issues, or post-delivery damage</strong> (washing, ironing, tailoring, or normal wear).</li>
                </ul>
              </Section>

              <Section title="4. No Exceptions">
                <p style={{ margin: 0 }}>
                  CURATED does not operate a return, exchange, replacement, or refund process. There are no exception categories, no claim forms, and no return approvals. The only rights that apply are those that cannot be excluded under Indian law (Section 11).
                </p>
              </Section>

              <Section title="5. Mandatory Acknowledgments at Checkout">
                <p style={{ margin: 0 }}>
                  Before placing an order, you must tick both the <strong>No Return &amp; No Refund Policy</strong> box and the <strong>Privacy Policy</strong> box (under the Digital Personal Data Protection Act, 2023). The payment button stays disabled until both are ticked, and we record the policy version and timestamp against your order.
                </p>
              </Section>

              <Section title="6. Cancellations">
                <ul style={{ paddingLeft: '20px', margin: 0, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <li><strong>Before dispatch:</strong> If your order has not been packed or dispatched, request cancellation at <strong>hello.curatedindia@gmail.com</strong> with your Order ID. If eligible, payment is reversed in full.</li>
                  <li><strong>After dispatch:</strong> An order cannot be cancelled. The sale is final.</li>
                  <li><strong>By CURATED:</strong> We may cancel an order if an item becomes unavailable, has a pricing/listing error, fails final check, lacks payment authorisation, or shows suspected fraud — in which case payment is reversed in full.</li>
                </ul>
              </Section>

              <Section title="7. Refused, Unclaimed, or Undelivered Orders">
                <p style={{ margin: 0 }}>
                  On prepaid orders, refusing delivery or leaving a parcel unclaimed after courier delivery attempts is treated as a change-of-mind cancellation: original shipping is not reversed and return-to-origin (RTO) courier costs are deducted from any amount returned. If non-delivery occurred due to our error, payment is reversed in full.
                </p>
              </Section>

              <Section title="8. Payment Reversal Where Order Cannot Be Fulfilled">
                <p style={{ margin: 0 }}>
                  If a payment confirms after a 10-minute checkout hold expires and the piece was already sold, or if CURATED cancels an order under Section 6, we notify you and reverse the payment in full to your original payment method.
                </p>
              </Section>

              <Section title="9. Unauthorized Returns">
                <p style={{ margin: 0 }}>
                  Parcels sent back without written authorization will not be accepted (or will be held at your risk and cost), with no refund, exchange, or store credit issued.
                </p>
              </Section>

              <Section title="10. Chargebacks &amp; Payment Disputes">
                <p style={{ margin: 0 }}>
                  Please contact us directly before raising a payment dispute. We retain timestamped checkout acknowledgments, listing measurements, condition notes, photographs, and courier delivery confirmations.
                </p>
              </Section>

              <Section title="11. Your Statutory Rights">
                <p style={{ margin: 0 }}>
                  Nothing in this policy excludes or limits non-excludable rights under the <strong>Consumer Protection Act, 2019</strong>, the <strong>Consumer Protection (E-Commerce) Rules, 2020</strong>, the <strong>Digital Personal Data Protection Act, 2023</strong>, or other applicable Indian law.
                </p>
              </Section>

              <Section title="12. Grievance Redressal">
                <p style={{ margin: 0 }}>
                  Email <strong>hello.curatedindia@gmail.com</strong>. We acknowledge complaints within <strong>48 hours</strong> and aim to resolve them within <strong>one month</strong> of receipt.
                </p>
              </Section>

              {sellerFooter('Read together with our Shipping Policy, Terms and Conditions, and Privacy Policy.')}
            </div>
          </div>
        )}

        {/* 02. SHIPPING POLICY */}
        {activeTab === 'shipping' && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px', color: 'var(--sage-primary)' }}>
              <Truck size={22} />
              <h2 style={{ fontSize: '19px', fontWeight: 800, margin: 0 }}>SHIPPING POLICY</h2>
            </div>
            <div style={{ fontSize: '11.5px', color: 'var(--text-muted)', marginBottom: '18px' }}>
              Policy Version 2.1 • Last Updated: 1 December 2026 • Applies to all orders placed on CURATED
            </div>

            <div style={{ fontSize: '13.5px', lineHeight: 1.7, color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <Section title="1. Where We Ship">
                <ul style={{ paddingLeft: '20px', margin: 0, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <li>We ship <strong>within India only</strong> to serviceable pincodes covered by our courier partners. International shipping is not offered.</li>
                  <li><strong>Prepaid only:</strong> Cash on Delivery (COD) is not available. Orders are paid in full at checkout via UPI, cards, or net banking.</li>
                  <li>If a pincode is unserviceable, we contact you and reverse the payment in full.</li>
                </ul>
              </Section>

              <Section title="2. Order Processing">
                <ul style={{ paddingLeft: '20px', margin: 0, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <li>Orders are verified and packed within <strong>1–2 business days</strong> of payment confirmation (up to <strong>3 business days</strong> during drops).</li>
                  <li>Orders placed after <strong>5:00 PM IST</strong>, or on Sundays/public holidays, are processed on the next business day.</li>
                  <li>Every garment undergoes a final pre-packing inspection; if a piece fails inspection, we cancel and reverse payment in full.</li>
                </ul>
              </Section>

              <Section title="3. Dispatch &amp; Tracking">
                <p style={{ margin: 0 }}>
                  Once dispatched via our domestic courier partners, we email your courier name, AWB number, and tracking link. You can also check status on the <strong>Track Order</strong> page using your Order ID (<code>CUR-XXXX</code>) and checkout mobile number. Tracking scans may take up to <strong>24 hours</strong>; contact us if tracking stays idle for over <strong>72 hours</strong>.
                </p>
              </Section>

              <HighlightBox title="4. Estimated Delivery Timelines (From Date of Dispatch)">
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border-subtle)', textAlign: 'left', color: 'var(--text-primary)' }}>
                      <th style={{ padding: '6px 4px' }}>Destination</th>
                      <th style={{ padding: '6px 4px' }}>Estimated Delivery</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                      <td style={{ padding: '6px 4px' }}>Metro cities</td>
                      <td style={{ padding: '6px 4px' }}><strong>2–4 business days</strong></td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                      <td style={{ padding: '6px 4px' }}>Tier 2 and Tier 3 cities</td>
                      <td style={{ padding: '6px 4px' }}><strong>4–7 business days</strong></td>
                    </tr>
                    <tr>
                      <td style={{ padding: '6px 4px' }}>North-East, J&amp;K, Ladakh, A&amp;N &amp; remote pincodes</td>
                      <td style={{ padding: '6px 4px' }}><strong>7–10 business days</strong></td>
                    </tr>
                  </tbody>
                </table>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                  Timelines are courier estimates and may extend during festivals, weather events, or peak volume.
                </div>
              </HighlightBox>

              <Section title="5. Shipping Charges">
                <p style={{ margin: 0 }}>
                  Shipping charges are <strong>location-based</strong> (neither flat nor free) and are calculated at checkout before payment based on delivery pincode, courier serviceability, delivery zone, number of pieces, packed parcel weight/dimensions, and courier route. All charges are in INR (₹), tax-inclusive, with zero hidden handling fees.
                </p>
              </Section>

              <Section title="6. Address Accuracy &amp; Delivery Attempts (RTO)">
                <p style={{ margin: 0 }}>
                  Please verify your address, pincode, and mobile number before paying—addresses cannot be changed post-dispatch. Couriers typically make <strong>2–3 delivery attempts</strong>. If returned as Return to Origin (RTO) due to an incorrect address or missed attempts, we can re-dispatch at additional shipping cost or cancel less original shipping and RTO courier charges.
                </p>
              </Section>

              <Section title="7. Lost or Visibly Damaged Shipments">
                <p style={{ margin: 0 }}>
                  Please inspect parcels upon arrival. If outer packaging is visibly damaged, refuse delivery and contact us immediately. Where a parcel is confirmed lost in transit or undeliverable due to transit damage, CURATED cancels the order and reverses your payment in full. Keep packaging until any courier investigation closes.
                </p>
              </Section>

              <Section title="8. Risk, Title &amp; Force Majeure">
                <p style={{ margin: 0 }}>
                  Title passes upon full payment; risk passes upon delivery and acceptance. CURATED is not liable for delays caused by strikes, severe weather, disasters, curfews, or other events beyond reasonable control, though we actively assist with courier traces.
                </p>
              </Section>

              {sellerFooter('Read together with our No Return & No Refund Policy, Terms and Conditions, and Privacy Policy.')}
            </div>
          </div>
        )}

        {/* 03. TERMS AND CONDITIONS */}
        {activeTab === 'terms' && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px', color: 'var(--sage-primary)' }}>
              <FileText size={22} />
              <h2 style={{ fontSize: '19px', fontWeight: 800, margin: 0 }}>TERMS AND CONDITIONS</h2>
            </div>
            <div style={{ fontSize: '11.5px', color: 'var(--text-muted)', marginBottom: '18px' }}>
              Policy Version 2.1 • Last Updated: 1 December 2026 • Applies to website access and every order placed
            </div>

            <div style={{ fontSize: '13.5px', lineHeight: 1.7, color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <Section title="1. Seller Identity &amp; Eligibility">
                <p style={{ margin: 0 }}>
                  CURATED is the sole seller of every product listed on this website; we are not a third-party marketplace. You must be at least <strong>18 years old</strong>, legally capable of forming a contract, and provide a valid Indian mobile number, serviceable Indian delivery address, and accurate payment details.
                </p>
              </Section>

              <Section title="2. Products, One-of-One Stock &amp; Condition Grading">
                <ul style={{ paddingLeft: '20px', margin: 0, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <li><strong>One-of-one inventory:</strong> Most pieces have a single unit. Once sold, duplicates are not manufactured.</li>
                  <li><strong>Condition grades:</strong> Every item states <strong>New / Unused</strong>, <strong>Excellent — Pre-Owned</strong>, or <strong>Very Good — Pre-Owned</strong>. Minor disclosed wear consistent with the grade is not a defect.</li>
                  <li><strong>Measurements &amp; colour:</strong> Flat manual measurements may vary by up to <strong>0.5 inch (1.27 cm)</strong>. Display settings can slightly shift colour perception. Sourcing details remain internal operational information.</li>
                </ul>
              </Section>

              <Section title="3. Orders, Pricing &amp; Payment">
                <ul style={{ paddingLeft: '20px', margin: 0, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <li>An order is accepted only once payment is successfully authorised and confirmed.</li>
                  <li>All prices are in <strong>INR (₹)</strong> inclusive of applicable taxes. Shipping is calculated at checkout before payment.</li>
                  <li>Payments are processed prepaid via <strong>Razorpay</strong> (UPI, cards, net banking). Cash on Delivery is not available. We never store raw card numbers, CVVs, or UPI PINs.</li>
                  <li>We may cancel orders for unavailability, listing/pricing errors, failed payment authorisation, unserviceable pincodes, or suspected fraud, reversing any collected payment in full.</li>
                </ul>
              </Section>

              <Section title="4. Shipping, No-Return Rule &amp; Cancellations">
                <p style={{ margin: 0 }}>
                  Delivery and shipping are governed by our <strong>Shipping Policy</strong>. All sales are strictly final under our <strong>No Return &amp; No Refund Policy</strong>, with no exceptions, return window, or store credit. Before dispatch, cancellation requests may be emailed to <strong>hello.curatedindia@gmail.com</strong>; after dispatch, orders are final. Two mandatory acknowledgments (No Return &amp; Privacy Policy) are required at checkout.
                </p>
              </Section>

              <Section title="5. Accounts &amp; Sign-In">
                <p style={{ margin: 0 }}>
                  You may check out as a guest or sign in. Passwords are handled via industry-standard hashing by our authentication provider (never stored in plaintext). Google sign-in provides only basic profile info (name, email, avatar) — never your Google password or inbox access. Account deletion is available in your profile or by email.
                </p>
              </Section>

              <Section title="6. Responsibilities &amp; Intellectual Property">
                <p style={{ margin: 0 }}>
                  You agree to provide accurate information and not engage in payment/chargeback abuse, scraping, or security interference. All CURATED trademarks, logos, photography, copy, and site design remain our intellectual property and may not be commercially reproduced without prior written permission.
                </p>
              </Section>

              <Section title="7. Liability, Indemnity, Disclaimers &amp; Force Majeure">
                <p style={{ margin: 0 }}>
                  To the maximum extent permitted by law, CURATED is not liable for indirect or consequential losses, and aggregate liability for any order shall not exceed the amount paid for that product. Nothing limits liability for fraud, negligence causing death/injury, or non-excludable consumer rights under Indian law. The site is provided &ldquo;as is&rdquo;, subject to force majeure events beyond our reasonable control.
                </p>
              </Section>

              <Section title="8. Governing Law &amp; Grievance Redressal">
                <p style={{ margin: 0 }}>
                  These Terms are governed by the laws of India. Nothing restricts your statutory right to approach a competent consumer commission under the Consumer Protection Act, 2019. For grievances under the E-Commerce Rules, 2020 or DPDP Act, 2023, contact <strong>hello.curatedindia@gmail.com</strong> (acknowledged within <strong>48 hours</strong>, targeted resolution within <strong>one month</strong>).
                </p>
              </Section>

              {sellerFooter('Entire agreement includes our No Return & No Refund Policy, Shipping Policy, and Privacy Policy.')}
            </div>
          </div>
        )}

        {/* 04. PRIVACY POLICY */}
        {activeTab === 'privacy' && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px', color: 'var(--sage-primary)' }}>
              <Lock size={22} />
              <h2 style={{ fontSize: '19px', fontWeight: 800, margin: 0 }}>PRIVACY POLICY</h2>
            </div>
            <div style={{ fontSize: '11.5px', color: 'var(--text-muted)', marginBottom: '18px' }}>
              Policy Version 2.1 • Last Updated: 1 December 2026 • Prepared under India&apos;s DPDP Act, 2023
            </div>

            <div style={{ fontSize: '13.5px', lineHeight: 1.7, color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <Section title="1. Data Fiduciary &amp; Scope">
                <p style={{ margin: 0 }}>
                  Under the <strong>Digital Personal Data Protection Act, 2023 (&ldquo;DPDP Act&rdquo;)</strong>, the IT Act, 2000, and applicable Indian rules, CURATED acts as the Data Fiduciary for personal data collected on this website.
                </p>
              </Section>

              <Section title="2. Data We Collect">
                <ul style={{ paddingLeft: '20px', margin: 0, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <li><strong>Directly from you:</strong> Name, mobile number, email address, delivery address, order details, support messages/attachments, and separate marketing opt-in details.</li>
                  <li><strong>Accounts &amp; Sign-in:</strong> Authentication providers handle passwords using industry-standard hashing (we never see plaintext passwords). Google OAuth shares only basic profile details (name, email, profile picture), never Gmail, Drive, or contacts.</li>
                  <li><strong>Automatically &amp; third parties:</strong> Technical logs (IP, browser, device), essential local storage/cookies for your cart and session, plus payment status/ID from Razorpay and delivery scans from couriers. We do <strong>not</strong> use ad tracking pixels or behavioural ad cookies, and do not collect sensitive biometric/health/financial credentials.</li>
                </ul>
              </Section>

              <Section title="3. How We Use &amp; Consent to Data Processing">
                <p style={{ margin: 0 }}>
                  We use your data strictly to verify, pack, ship, and track orders; process or reverse payments; reply to support inquiries; prevent fraud; and meet tax/legal obligations. We <strong>never sell or rent</strong> personal data. At checkout, ticking the Privacy Policy acknowledgment records your explicit consent for order fulfilment. Drop alerts and marketing remain strictly separate opt-ins.
                </p>
              </Section>

              <HighlightBox title="4. Service Providers We Share Necessary Data With">
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12.5px' }}>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                      <td style={{ padding: '5px 4px', fontWeight: 700, color: 'var(--text-primary)' }}>Razorpay</td>
                      <td style={{ padding: '5px 4px' }}>Prepaid payment processing, reversals &amp; fraud checks</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                      <td style={{ padding: '5px 4px', fontWeight: 700, color: 'var(--text-primary)' }}>Courier Partners</td>
                      <td style={{ padding: '5px 4px' }}>Delivery, tracking &amp; RTO handling</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                      <td style={{ padding: '5px 4px', fontWeight: 700, color: 'var(--text-primary)' }}>Supabase &amp; Vercel</td>
                      <td style={{ padding: '5px 4px' }}>Database, auth, storage &amp; website hosting</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                      <td style={{ padding: '5px 4px', fontWeight: 700, color: 'var(--text-primary)' }}>Google (OAuth)</td>
                      <td style={{ padding: '5px 4px' }}>Optional Google account sign-in</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '5px 4px', fontWeight: 700, color: 'var(--text-primary)' }}>Email Service Provider</td>
                      <td style={{ padding: '5px 4px' }}>Order confirmations &amp; dispatch updates</td>
                    </tr>
                  </tbody>
                </table>
              </HighlightBox>

              <Section title="5. Storage, Retention &amp; Security">
                <ul style={{ paddingLeft: '20px', margin: 0, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <li>Order and tax records are kept for up to <strong>8 years</strong> as required by Indian law; support records for up to <strong>24 months</strong> after closure; account data until you delete your account.</li>
                  <li>Protected via HTTPS encryption, database access rules, hashed credentials, and PCI-DSS compliant gateway processing.</li>
                </ul>
              </Section>

              <Section title="6. Your Rights Under the DPDP Act, 2023">
                <p style={{ margin: 0 }}>
                  You have the right to <strong>access</strong>, <strong>correct</strong>, or <strong>erase</strong> personal data (subject to statutory tax retention), <strong>withdraw consent</strong>, <strong>nominate</strong> a representative, delete your account in-app, and escalate unresolved complaints to the <strong>Data Protection Board of India</strong>.
                </p>
                <p style={{ margin: 0 }}>
                  Email <strong>hello.curatedindia@gmail.com</strong> with subject line <strong>&ldquo;Privacy Request&rdquo;</strong>. Complaints are acknowledged within <strong>48 hours</strong> and aimed for resolution within <strong>one month</strong>.
                </p>
              </Section>

              <Section title="7. Age &amp; Updates">
                <p style={{ margin: 0 }}>
                  CURATED is intended for users aged <strong>18 and above</strong>. Policy updates take effect when posted with the revised date above.
                </p>
              </Section>

              {sellerFooter('Read together with our Terms and Conditions, No Return & No Refund Policy, and Shipping Policy.')}
            </div>
          </div>
        )}

        <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid var(--border-subtle)', textAlign: 'right' }}>
          <button onClick={onClose} className="btn btn-primary">
            I UNDERSTAND
          </button>
        </div>
      </div>
    </div>
  );
}
