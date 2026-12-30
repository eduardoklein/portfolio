import { tr, type Lang } from '../i18n';

export default function Navbar({ lang, setLang }: { lang: Lang; setLang: (lang: Lang) => void }) {
  const t = tr(lang);
  return (
    <header className="nav">
      <a href="#inicio" className="brand">Eduardo Klein</a>
      <nav aria-label={t(['Seções', 'Sections'])}>
        <a href="#sobre">{t(['Sobre', 'About'])}</a>
        <a href="#investigacoes">{t(['Investigações', 'Investigations'])}</a>
        <a href="#laboratorio">{t(['Lab', 'Lab'])}</a>
        <a href="#honeypot">Honeypot</a>
        <a href="#experiencia">{t(['Experiência', 'Experience'])}</a>
        <a href="#credenciais">{t(['Certificações', 'Certifications'])}</a>
        <a href="#contato">{t(['Contato', 'Contact'])}</a>
      </nav>
      <div className="langs" role="group" aria-label={t(['Idioma', 'Language'])}>
        {(['pt', 'en'] as const).map((l) => (
          <button key={l} lang={l} aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</button>
        ))}
      </div>
    </header>
  );
}
