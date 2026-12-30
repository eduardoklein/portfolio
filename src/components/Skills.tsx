import { tr, type Lang, type L } from '../i18n';

const groups: { title: L; items: L }[] = [
  { title: ['Defesa', 'Defense'], items: ['Wazuh, alert triage, log analysis, 5 Ws, MITRE ATT&CK, incident report', 'Wazuh, alert triage, log reading, 5 Ws, MITRE ATT&CK, investigation reports'] },
  { title: ['Sistemas', 'Systems'], items: ['macOS, Linux, Docker, redes, netstat, lsof, suporte de TI', 'macOS, Linux, Docker, networking, netstat, lsof, IT support'] },
  { title: ['Desenvolvimento', 'Development'], items: ['Python, SQL, TypeScript, React, Node.js, PHP, Laravel, APIs REST', 'Python, SQL, TypeScript, React, Node.js, PHP, Laravel, REST APIs'] },
];

export default function Skills({ lang }: { lang: Lang }) {
  const t = tr(lang);
  return (
    <section className="section">
      <h2>{t(['Ferramentas', 'Tools'])}</h2>
      <ul className="rows">
        {groups.map((g) => (
          <li key={g.title[1]}>
            <h3 className="when">{t(g.title)}</h3>
            <p>{t(g.items)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
