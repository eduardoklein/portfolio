import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroPremium from './components/HeroPremium';
import CasesSection from './components/CasesSection';
import About from './components/About';
import Profile from './components/Profile';
import HoneypotSection from './components/HoneypotSection';
import CompanyProjectsSection from './components/CompanyProjectsSection';
import Skills from './components/Skills';
import CredentialsSection from './components/CredentialsSection';
import Contact from './components/Contact';
import type { Lang } from './i18n';

// ?lang= wins over the saved choice; Portuguese is the default.
function initialLang(): Lang {
  const value = new URLSearchParams(window.location.search).get('lang') ?? localStorage.getItem('lang');
  return value === 'en' ? 'en' : 'pt';
}

export default function App() {
  const [lang, setLang] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.title = lang === 'pt' ? 'Eduardo Klein | Segurança defensiva (blue team)' : 'Eduardo Klein | Defensive security (blue team)';
    localStorage.setItem('lang', lang);
    const url = new URL(window.location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang', lang);
      history.replaceState(null, '', url);
    }
  }, [lang]);

  return (
    <>
      <a className="skip" href="#conteudo">{lang === 'pt' ? 'Pular para o conteúdo' : 'Skip to content'}</a>
      <Navbar lang={lang} setLang={setLang} />
      <main id="conteudo">
        <HeroPremium lang={lang} />
        <Profile lang={lang} />
        <CasesSection lang={lang} />
        <About lang={lang} />
        <HoneypotSection lang={lang} />
        <CompanyProjectsSection lang={lang} />
        <Skills lang={lang} />
        <CredentialsSection lang={lang} />
        <Contact lang={lang} />
      </main>
      <footer>© {new Date().getFullYear()} Eduardo Klein Carvalho</footer>
    </>
  );
}
