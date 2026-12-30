import { useState } from 'react';
import { tr, type Lang } from '../i18n';

const email = 'eduardo.klein@live.com';

export default function Contact({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const [status, setStatus] = useState<'idle' | 'ok' | 'fail'>('idle');
  const copy = () => navigator.clipboard.writeText(email).then(() => setStatus('ok'), () => setStatus('fail'));

  return (
    <section id="contato" className="section">
      <h2>{t(['Contato', 'Contact'])}</h2>
      <p className="lead">{t(['Procuro meu primeiro emprego em SOC ou blue team. Moro em Recife, UTC-3.', 'I am looking for my first SOC or blue team job. I live in Recife, Brazil, UTC-3.'])}</p>
      <p className="actions">
        <a className="button primary" href={`mailto:${email}`}>{email}</a>
        <button className="button" onClick={copy}>{t(['Copiar e-mail', 'Copy email'])}</button>
        <a className="button" href="https://www.linkedin.com/in/eduardo-klein-c/" target="_blank" rel="noreferrer">LinkedIn</a>
        <a className="button" href="https://github.com/eduardoklein" target="_blank" rel="noreferrer">GitHub</a>
        <a className="button" href="https://tryhackme.com/p/EddieKl" target="_blank" rel="noreferrer">TryHackMe</a>
      </p>
      <p className="hint" role="status">
        {status === 'ok' && t(['E-mail copiado.', 'Email copied.'])}
        {status === 'fail' && t(['Não consegui copiar. Selecione o endereço acima.', 'Could not copy. Select the address above.'])}
      </p>
    </section>
  );
}
