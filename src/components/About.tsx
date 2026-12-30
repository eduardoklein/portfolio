import { tr, type Lang, type L } from '../i18n';

const lessons: { title: L; text: L }[] = [
  {
    title: ['Um sudo bem-sucedido não gerou alerta', 'A successful sudo raised no alert'],
    text: [
      'Alertar a cada sudo encheria a fila. A rule que vale criar avisa quando um sudo funciona depois de várias falhas.',
      'Alerting on every sudo would flood the queue. The rule worth writing fires when a sudo succeeds after several failures.',
    ],
  },
  {
    title: ['Escrevi como se houvesse invasão', 'I wrote as if someone had broken in'],
    text: [
      'O log mostrava só tentativas de SSH que falharam. Agora separo o que o log mostra do que eu suponho.',
      'The log showed only failed SSH attempts. Now I separate what the log shows from what I assume.',
    ],
  },
  {
    title: ['O horário do alerta não é o horário do evento', 'The alert time is not the event time'],
    text: [
      'O alerta 5758 tem horário 14:11:43.065. A linha do log marca 14:11:42.923. Uso o horário do log.',
      'Alert 5758 is stamped 14:11:43.065. Its log line says 14:11:42.923. I use the log time.',
    ],
  },
];

export default function About({ lang }: { lang: Lang }) {
  const t = tr(lang);
  return (
    <section id="laboratorio" className="section">
      <h2>{t(['O lab', 'The lab'])}</h2>
      <p className="lead">{t(['O Wazuh roda em Docker no meu Mac e monitora o próprio Mac.', 'Wazuh runs in Docker on my Mac and monitors that same Mac.'])}</p>
      <div className="diagram">
        <p className="node">{t(['Agente Wazuh', 'Wazuh agent'])}<span>{t(['macOS monitorado', 'monitored macOS'])}</span></p>
        <p className="node">Manager<span>{t(['aplica as rules', 'applies the rules'])}</span></p>
        <p className="node">Indexer<span>{t(['guarda os alertas', 'stores the alerts'])}</span></p>
        <p className="node">Dashboard<span>{t(['onde eu analiso', 'where I analyze'])}</span></p>
      </div>
      <div className="columns cards">
        {lessons.map((l) => (
          <div key={l.title[0]}>
            <h3>{t(l.title)}</h3>
            <p>{t(l.text)}</p>
          </div>
        ))}
      </div>
      <p className="actions">
        <a className="button" href="https://github.com/eduardoklein/soc-lab-wazuh" target="_blank" rel="noreferrer">{t(['Ver o repositório do lab', 'See the lab repository'])}</a>
      </p>
    </section>
  );
}
