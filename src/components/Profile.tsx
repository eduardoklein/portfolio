import { tr, type Lang, type L } from '../i18n';

const paragraphs: L[] = [
  [
    'Comecei em TI em 2014, no suporte do porto de SUAPE, com usuários, redes e sistemas. Fiz o técnico em TI e um estágio em desenvolvimento.',
    'I started in IT in 2014, doing support at the Port of Suape: users, networks and systems. I took an IT technical degree and a development internship.',
  ],
  [
    'Depois me formei em Direito e voltei para a tecnologia pelo desenvolvimento full stack. Hoje trabalho na Evenyx com APIs, autenticação e validação de identidade.',
    'Then I earned a law degree and came back to technology through full stack development. Today I work at Evenyx on APIs, authentication and identity validation.',
  ],
  [
    'Agora estou indo para a defesa. Mantenho um lab e um honeypot, estudo para a Security+ e faço Ciência da Computação.',
    'Now I am moving into defense. I run a lab and a honeypot, study for Security+ and take a computer science degree.',
  ],
];

const facts: { label: L; value: L }[] = [
  { label: ['Onde', 'Based in'], value: ['Recife, UTC-3', 'Recife, Brazil, UTC-3'] },
  { label: ['Procuro', 'Looking for'], value: ['Primeira vaga em SOC ou blue team', 'First SOC or blue team role'] },
  { label: ['Idiomas', 'Languages'], value: ['Português nativo, inglês C2', 'Native Portuguese, C2 English'] },
  { label: ['Certificado em', 'Certified in'], value: ['AWS Cloud e AI Practitioner', 'AWS Cloud and AI Practitioner'] },
];

export default function Profile({ lang }: { lang: Lang }) {
  const t = tr(lang);
  return (
    <section id="sobre" className="section">
      <h2>{t(['Sobre mim', 'About me'])}</h2>
      <div className="profile">
        <div>{paragraphs.map((p) => <p key={p[0]}>{t(p)}</p>)}</div>
        <dl>
          {facts.map((f) => (
            <div key={f.label[1]}>
              <dt>{t(f.label)}</dt>
              <dd>{t(f.value)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
