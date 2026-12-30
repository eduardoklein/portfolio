import AlertTimeline from './AlertTimeline';
import { tr, type Lang } from '../i18n';

export default function HeroPremium({ lang }: { lang: Lang }) {
  const t = tr(lang);
  return (
    <section id="inicio" className="section hero">
      <h1>{t(['Desenvolvedor full stack em transição para segurança defensiva.', 'Full stack developer moving into defensive security.'])}</h1>
      <p className="lead">
        {t([
          'Sou o Eduardo Klein, de Recife. Trago a experiência de quem constrói sistemas para o trabalho de protegê-los.',
          'I am Eduardo Klein, from Recife, Brazil. I bring experience building systems to the work of protecting them.',
        ])}
      </p>
      <AlertTimeline lang={lang} />
    </section>
  );
}
