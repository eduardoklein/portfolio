import { tr, type Lang } from '../i18n';

// Alerts between 14:11:20 and 14:11:43 on 2026-12-04, as listed in evidence/inv-03-alerts-list.png.
// Each column is one burst: its second on the Wazuh timestamp and the rules raised then.
const bursts: { second: number; rules: number[] }[] = [
  { second: 20.447, rules: [5710, 5710] },
  { second: 25.538, rules: [5710, 5710, 5710] },
  { second: 28.964, rules: [5710, 5710, 5712] },
  { second: 32.382, rules: [5710, 5710] },
  { second: 43.065, rules: [5710, 5710, 5758] },
];
const levels: Record<number, number> = { 5710: 5, 5712: 10, 5758: 8 };
const first = bursts[0].second;
const span = bursts[bursts.length - 1].second - first;

export default function AlertTimeline({ lang }: { lang: Lang }) {
  const t = tr(lang);
  return (
    <figure className="timeline">
      <figcaption>
        {t([
          'Alertas do Wazuh em um teste de SSH no meu lab, 4 de dezembro de 2026. Clique para abrir o caso.',
          'Wazuh alerts from an SSH test in my lab, December 4, 2026. Click to open the case.',
        ])}
      </figcaption>
      <div className="plot">
        {bursts.map((burst) => {
          const position = (burst.second - first) / span;
          return (
            <a
              key={burst.second}
              href="#caso-03"
              style={{ left: `calc(${position * 100}% - var(--bar) * ${position})` }}
              aria-label={`14:11:${burst.second.toFixed(3)}, ${'rules'} ${burst.rules.join(', ')}`}
            >
              {burst.rules.map((rule, i) => (
                <span key={i} data-high={rule !== 5710} style={{ height: levels[rule] * 7, animationDelay: `${position * 2.4}s` }}>
                  {rule !== 5710 && rule}
                </span>
              ))}
            </a>
          );
        })}
      </div>
      <div className="axis"><code>14:11:20</code><code>14:11:43</code></div>
    </figure>
  );
}
