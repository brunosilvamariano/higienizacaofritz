'use client';
import { useEffect, useState } from 'react';

import { whatsappUrl } from '@/config/contact';
const bookingUrl = whatsappUrl();
const clockFormat = new Intl.DateTimeFormat('pt-BR', {
  timeZone: 'America/Sao_Paulo',
  hour: '2-digit',
  minute: '2-digit',
});

/** Faixa de contato com cidade, hora local e agendamento. */
export default function HeaderStatus() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    let timer = 0;
    const tick = () => {
      setTime(clockFormat.format(new Date()));
      timer = window.setTimeout(tick, 60000 - (Date.now() % 60000) + 50);
    };
    tick();
    return () => window.clearTimeout(timer);
  }, []);
  return (
    <div className="header-status">
      <span className="header-status-clock">
        <span>Joinville</span>
        <i aria-hidden="true">|</i>
        <time suppressHydrationWarning>{time ?? '--:--'}</time>
        <small>UTC-3</small>
      </span>
      <span className="header-status-agenda">
        <span className="header-status-dot" aria-hidden="true" />
        <span className="header-status-open">Joinville e região</span>
        <i aria-hidden="true">·</i>
        <a href={bookingUrl}>Solicitar orçamento</a>
      </span>
    </div>
  );
}
