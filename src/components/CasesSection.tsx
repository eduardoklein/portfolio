import { useEffect, useState } from 'react';
import { cases, techniqueNames, wLabels, type W } from '../data/investigations';
import { tr, type Lang } from '../i18n';

const caseFromHash = () => Math.max(0, cases.findIndex((c) => `#${c.id}` === window.location.hash));

export default function CasesSection({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const [index, setIndex] = useState(caseFromHash);
  const [w, setW] = useState<W>('who');
  const [guess, setGuess] = useState<number | null>(null);
  const [shot, setShot] = useState<string | null>(null);
  const c = cases[index];

  useEffect(() => {
    const follow = () => {
      if (!cases.some((item) => `#${item.id}` === window.location.hash)) return;
      setIndex(caseFromHash());
      setW('who');
      setGuess(null);
    };
    window.addEventListener('hashchange', follow);
    return () => window.removeEventListener('hashchange', follow);
  }, []);

  const open = (i: number) => {
    setIndex(i);
    setW('who');
    setGuess(null);
    history.replaceState(null, '', `#${cases[i].id}`);
  };

  return (
    <section id="investigacoes" className="section" data-tone="light">
      <h2>{t(['Investigações', 'Investigations'])}</h2>
      <p className="lead">
        {t([
          'Errei senhas de sudo e de SSH e reiniciei o Docker. Estes são os alertas que o Wazuh gerou e o que concluí de cada um.',
          'I failed sudo and SSH logins and restarted Docker. These are the alerts Wazuh raised and what I concluded from each.',
        ])}
      </p>

      <div className="mitre" role="group" aria-label={t(['Técnicas MITRE ATT&CK testadas', 'MITRE ATT&CK techniques tested'])}>
        {Object.entries(techniqueNames).map(([id, name]) => (
          <button key={id} className="chip" aria-pressed={c.techniques.includes(id)} onClick={() => open(cases.findIndex((x) => x.techniques.includes(id)))}>
            <code>{id}</code> {name}
          </button>
        ))}
      </div>

      <div className="cases">
        <nav className="case-list" aria-label={t(['Casos', 'Cases'])}>
          {cases.map((item, i) => (
            <button key={item.id} id={item.id} aria-current={i === index ? 'true' : undefined} onClick={() => open(i)}>
              <span className={`sev sev-${item.severity}`}>
                {item.severity === 'medium' ? 'Medium' : 'Low'}
              </span>
              <strong>{t(item.title)}</strong>
              <code>{item.date}</code>
            </button>
          ))}
        </nav>

        <article className="case">
          <header>
            <h3>{t(c.title)}</h3>
            <p>
              {c.rules.map((r) => (
                <code key={r.id} className="tag">rule {r.id}, level {r.level}</code>
              ))}
              {c.techniques.length === 0 && <code className="tag">{t(['sem mapeamento MITRE', 'no MITRE mapping'])}</code>}
              <span className="tag tag-ok">{'True positive, benign'}</span>
            </p>
          </header>

          <div className="reading">
          <div>
          <h4>{t(c.logLabel)}</h4>
          <div className="log">
            {c.log.map((line, i) => (
              <p key={i}>
                {line.map((part, j) =>
                  typeof part === 'string' ? (
                    part
                  ) : (
                    <button type="button" key={j} aria-label={`${part[1]} (${t(wLabels[part[0]])})`} aria-pressed={part[0] === w} title={t(wLabels[part[0]])} onClick={() => setW(part[0])}>
                      {part[1]}
                    </button>
                  ),
                )}
              </p>
            ))}
          </div>
          <p className="hint">{t(['Clique em um trecho do log para ver qual pergunta ele responde.', 'Click part of the log to see which question it answers.'])}</p>
          </div>

          <dl className="ws">
            {(Object.keys(wLabels) as W[]).map((key) => (
              <div key={key} data-active={key === w}>
                <dt><button aria-pressed={key === w} onClick={() => setW(key)}>{t(wLabels[key])}</button></dt>
                <dd>{t(c.ws[key])}</dd>
              </div>
            ))}
          </dl>
          </div>

          <fieldset className="quiz">
            <legend>{t(['Qual seria o seu próximo passo?', 'What would you do next?'])}</legend>
            {c.quiz.options.map((option, i) => (
              <button key={i} aria-pressed={guess === i} data-result={guess === null ? undefined : i === c.quiz.answer ? 'right' : guess === i ? 'wrong' : undefined} onClick={() => setGuess(i)}>
                {t(option)}
              </button>
            ))}
            <div aria-live="polite">
              {guess !== null && (
                <>
                  <p>
                    <strong>{guess === c.quiz.answer ? t(['Eu faria o mesmo.', 'I would do the same.']) : `${t(['Eu começaria por outra opção', 'I would start with another option'])}: ${t(c.quiz.options[c.quiz.answer])}.`}</strong>{' '}
                    {t(c.quiz.reason)}
                  </p>
                  <p>{t(['Ações registradas no caso:', 'Actions recorded in the case:'])}</p>
                  <ol>{c.actions.map((a, i) => <li key={i}>{t(a)}</li>)}</ol>
                </>
              )}
            </div>
          </fieldset>

          <h4>{t(['O que ainda não sei', 'What I still do not know'])}</h4>
          <ul>{c.open.map((q, i) => <li key={i}>{t(q)}</li>)}</ul>

          <h4>{t(['Evidências', 'Evidence'])}</h4>
          <div className="shots">
            {c.shots.map((file, n) => (
              <button type="button" key={file} onClick={() => setShot(file)}>
                <img src={`./evidence/${file}`} loading="lazy" alt={`${t(['Ampliar print do Wazuh', 'Enlarge Wazuh screenshot'])} ${n + 1}, ${t(c.title)}`} />
              </button>
            ))}
          </div>
        </article>

        {shot && (
          <dialog className="lightbox" ref={(el) => { if (el && !el.open) el.showModal(); }} onClose={() => setShot(null)}>
            <button type="button" className="button" onClick={(e) => e.currentTarget.closest('dialog')?.close()}>{t(['Fechar', 'Close'])}</button>
            <img src={`./evidence/${shot}`} alt={`${t(['Print do Wazuh', 'Wazuh screenshot'])} ${c.shots.indexOf(shot) + 1}, ${t(c.title)}`} />
          </dialog>
        )}
      </div>
    </section>
  );
}
