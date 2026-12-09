import LoopMarquee from '@/components/ui/loop-marquee';
import { serviceAreaNames } from '@/content/service-areas';
import './service-marquee.css';
export function ServiceMarquee() {
  return (
    <section
      id="conexoes"
      className="signature-marquee"
      aria-label="Cidades atendidas"
    >
      <p className="signature-label">Onde atendemos</p>
      <LoopMarquee className="signature-window" items={serviceAreaNames} />
    </section>
  );
}
