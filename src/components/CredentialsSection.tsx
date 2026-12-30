import { tr, type Lang, type L } from '../i18n';

const badges = [
  { name: 'AWS Certified AI Practitioner', image: './badges/aws-ai-practitioner.png', url: 'https://www.credly.com/badges/f4199abb-5b31-4e6e-9689-4337b3e1e932', valid: ['2026 a 2029', '2026 to 2029'] as L },
  { name: 'AWS Certified Cloud Practitioner', image: './badges/aws-cloud-practitioner.png', url: 'https://www.credly.com/badges/70673efa-5a96-459a-ae58-280f8393f9a3', valid: ['2026 a 2029', '2026 to 2029'] as L },
];

const studying: { name: string; detail: L; url?: string }[] = [
  { name: 'Google Cybersecurity Certificate', detail: ['Curso em andamento', 'Course in progress'] },
  { name: 'CompTIA Security+', detail: ['Estudando para o exame', 'Studying for the exam'] },
  { name: 'TryHackMe', detail: ['Salas práticas, perfil EddieKl', 'Hands-on rooms, profile EddieKl'], url: 'https://tryhackme.com/p/EddieKl' },
  { name: 'Ciência da Computação, UNINTER', detail: ['2025 a 2029', '2025 to 2029'] },
];

const education: L[] = [
  ['Direito, UNIFACOL, 2017 a 2022. Aprendi a lidar com evidência e documentação.', 'Law, UNIFACOL, 2017 to 2022. I learned to handle evidence and documentation.'],
  ['Desenvolvimento Web Full Stack, Trybe, 2023 a 2024.', 'Full Stack Web Development, Trybe, 2023 to 2024.'],
  ['Técnico em TI, UNINASSAU, 2014 a 2015.', 'IT technical degree, UNINASSAU, 2014 to 2015.'],
];

export default function CredentialsSection({ lang }: { lang: Lang }) {
  const t = tr(lang);
  return (
    <section id="credenciais" className="section" data-tone="light">
      <h2>{t(['Certificações', 'Certifications'])}</h2>
      <div className="certs">
        <div>
          <ul className="badges">
            {badges.map((b) => (
              <li key={b.name}>
                <a href={b.url} target="_blank" rel="noreferrer">
                  <img src={b.image} alt="" width={180} height={180} loading="lazy" />
                  <strong>{b.name}</strong>
                </a>
                <span>{t(b.valid)}. {t(['Verificável no Credly', 'Verifiable on Credly'])}</span>
              </li>
            ))}
          </ul>
          <p className="english"><code>C2</code><span>{t(['Inglês, EF SET, nota 79/100', 'English, EF SET, score 79/100'])}</span></p>
        </div>
        <div>
          <h3>{t(['Em andamento', 'In progress'])}</h3>
          <ul className="rows">
            {studying.map((s) => (
              <li key={s.name}>
                <div>
                  {s.url ? <a href={s.url} target="_blank" rel="noreferrer">{s.name}</a> : <strong>{s.name}</strong>}
                  <p>{t(s.detail)}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <h3 className="sub">{t(['Formação', 'Education'])}</h3>
      <ul>{education.map((e) => <li key={e[0]}>{t(e)}</li>)}</ul>
      <p className="hint">
        {t([
          'Cursos livres: Claude Code in Action e Claude 101 (Anthropic), PHP e Python (Trybe). Idiomas: português nativo, inglês C2, alemão básico.',
          'Short courses: Claude Code in Action and Claude 101 (Anthropic), PHP and Python (Trybe). Languages: native Portuguese, C2 English, basic German.',
        ])}
      </p>
    </section>
  );
}
