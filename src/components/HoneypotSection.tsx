import { useEffect, useState } from 'react';
import { parseReport, reportUrl, type Report } from '../honeypot';
import { tr, type Lang } from '../i18n';

export default function HoneypotSection({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const [report, setReport] = useState<Report | 'loading' | 'fail'>('loading');

  useEffect(() => {
    fetch(reportUrl, { signal: AbortSignal.timeout(10_000) })
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status)))))
      .then((text) => setReport(parseReport(text) ?? 'fail'))
      .catch(() => setReport('fail'));
  }, []);

  return (
    <section id="honeypot" className="section" data-tone="amber">
      <h2>Honeypot</h2>
      <p className="lead">
        {t([
          'Escrevi em Python um servidor web falso e o deixei aberto na internet, em uma VM só para isso. Ele registra cada requisição e não executa nenhuma.',
          'I wrote a fake web server in Python and left it open to the internet on its own VM. It logs every request and runs none of them.',
        ])}
      </p>

      <ol className="flow" aria-label={t(['Bait chain', 'Bait chain'])}>
        <li><code>/.env</code>{t(['O arquivo entrega uma bait password', 'The file hands out a fake password'])}</li>
        <li><code>/admin</code>{t(['A tela de login aceita só essa senha', 'The login page accepts only that password'])}</li>
        <li><code>T1078</code>{t(['Quem envia a senha provavelmente leu o arquivo', 'Whoever sends it has probably read the file'])}</li>
      </ol>

      <div aria-live="polite">
        {report === 'loading' && <p className="hint">{t(['Carregando o relatório.', 'Loading the report.'])}</p>}
        {report === 'fail' && <p className="hint">{t(['Não consegui ler o relatório agora. O link abaixo abre o original.', 'The report could not be read now. The link below opens the original.'])}</p>}
        {typeof report === 'object' && (
          <>
            <dl className="stats">
              <div><dt>{t(['Requisições', 'Requests'])}</dt><dd>{report.requests}</dd></div>
              <div><dt>{t(['Redes que pediram o .env', 'Networks that requested .env'])}</dt><dd>{report.envReaders}</dd></div>
              <div><dt>{t(['Redes que enviaram a senha', 'Networks that sent the password'])}</dt><dd>{report.baitUsers}</dd></div>
            </dl>
            <ul className="bars" data-few={report.requests < 20}>
              {report.categories.map((c) => (
                <li key={c.name}>
                  <span>{c.name} <code>{c.technique}</code></span>
                  <meter min={0} max={Math.max(report.requests, 1)} value={c.count} aria-label={c.name} />
                  <strong>{c.count}</strong>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
      <p className="hint">{t(['O relatório atualiza a cada hora. Os números vêm de tráfego não autenticado.', 'The report updates every hour. The numbers come from unauthenticated traffic.'])}</p>
      <p className="actions">
        <a className="button" href="https://github.com/eduardoklein/http-honeypot-live" target="_blank" rel="noreferrer">{t(['Ver o relatório completo', 'See the full report'])}</a>
        <a className="button" href="https://github.com/eduardoklein/http-honeypot" target="_blank" rel="noreferrer">{t(['Ver o código', 'See the code'])}</a>
      </p>
    </section>
  );
}
