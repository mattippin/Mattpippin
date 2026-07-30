import Image from 'next/image';
import { PageHero } from '@/components/PageHero';
import { formatPrice, products } from '@/lib/catalog';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Secure Checkout',
  description: 'Mossbark secure checkout with Shop Pay, Apple Pay, Google Pay, PayPal, Amazon Pay, credit cards, BNPL, guest checkout, and address autocomplete.',
  path: '/checkout'
});

export default function CheckoutPage() {
  const cartItems = products.slice(0, 3);
  const subtotal = cartItems.reduce((sum, product) => sum + product.price, 0);

  return (
    <>
      <PageHero eyebrow="Checkout" title="Fast, secure checkout." description="Guest checkout, wallet payments, address autocomplete, subscriptions, abandoned-cart recovery, and transparent trust signals." />
      <section className="section-shell section-block checkout-layout">
        <form className="section-card checkout-form" aria-label="Checkout form">
          <h2>Contact and delivery</h2>
          <label>Email<input type="email" autoComplete="email" /></label>
          <label>Shipping address<input type="text" autoComplete="street-address" placeholder="Start typing for address autocomplete" /></label>
          <div className="two-field-grid"><label>City<input type="text" autoComplete="address-level2" /></label><label>ZIP<input type="text" autoComplete="postal-code" /></label></div>
          <h2>Payment</h2>
          <div className="payment-row" aria-label="Payment methods"><span>Shop Pay</span><span>Apple Pay</span><span>Google Pay</span><span>PayPal</span><span>Amazon Pay</span><span>Cards</span><span>BNPL</span></div>
          <label>Card number<input inputMode="numeric" autoComplete="cc-number" placeholder="•••• •••• •••• ••••" /></label>
          <button className="button button-primary full-width" type="submit">Place secure order</button>
          <p className="compliance-note">Demo checkout UI only. Production checkout must use PCI-compliant payment providers, fraud protection, CAPTCHA/bot controls, and tax/shipping integrations.</p>
        </form>
        <aside className="section-card order-summary" aria-label="Order summary">
          <h2>Order summary</h2>
          {cartItems.map((product) => <div key={product.slug} className="summary-item"><Image src={product.image} alt="" width={58} height={58} sizes="58px" /><span>{product.name}</span><strong>{formatPrice(product.price)}</strong></div>)}
          <div className="summary-total"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
          <div className="summary-total"><span>Shipping</span><strong>Free</strong></div>
          <div className="summary-total grand"><span>Total</span><strong>{formatPrice(subtotal)}</strong></div>
          <div className="checkout-trust"><span>HTTPS</span><span>Fraud monitoring</span><span>Abandoned cart recovery</span><span>Money-back guarantee</span></div>
        </aside>
      </section>
    </>
  );
}
