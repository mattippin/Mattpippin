import { trustSignals } from '@/lib/constants';

export function TrustBar() {
  return (
    <section className="trust-marquee" aria-label="Mossbark trust commitments">
      <div className="marquee-track">
        {[...trustSignals, ...trustSignals].map((signal, index) => (
          <span key={`${signal}-${index}`}>{signal}</span>
        ))}
      </div>
    </section>
  );
}
