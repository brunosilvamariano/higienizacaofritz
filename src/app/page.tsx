import PortraitTravel from '@/components/ui/portrait-travel';
import { Hero } from '@/sections/home/hero/hero';
import { Services } from '@/sections/home/services/services';
import { About } from '@/sections/home/about-fritz/about';
import { ServiceMarquee } from '@/sections/home/service-marquee/service-marquee';
import Process from '@/sections/home/process/process';
import Testimonials from '@/sections/home/testimonials/testimonials';
import { Faq } from '@/sections/home/faq/faq';
import { Contact } from '@/sections/home/contact/contact';
import { whatsappUrl } from '@/config/contact';
export default function Home() {
  return (
    <>
      <PortraitTravel />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Services />
        <About />
        <ServiceMarquee />
        <div className="process-region">
          <Process contactUrl={whatsappUrl()} />
        </div>
        <Testimonials />
        <Faq />
        <Contact />
      </main>
    </>
  );
}
