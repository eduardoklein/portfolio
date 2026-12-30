import type { L } from '../i18n';

// No employer metrics, revenue or internal repository links here: the site is public.
export const experience: { company: string; role: L; period: L; text: L }[] = [
  {
    company: 'Evenyx',
    role: ['Desenvolvedor Full Stack', 'Full Stack Developer'],
    period: ['Nov 2025 até hoje', 'Nov 2025 to present'],
    text: [
      'Desenvolvo sistemas para eventos e ingressos: APIs, autenticação, validação de identidade e ferramentas internas.',
      'I build event and ticketing systems: APIs, authentication, identity validation and internal tools.',
    ],
  },
  {
    company: 'Effetive Sistemas',
    role: ['Estagiário de desenvolvimento', 'Software development intern'],
    period: ['Ago a nov 2016', 'Aug to Nov 2016'],
    text: ['Mantive módulos de um sistema corporativo de grande porte.', 'I maintained modules of a large corporate system.'],
  },
  {
    company: 'SUAPE',
    role: ['Estagiário de TI', 'IT intern'],
    period: ['Out 2014 a jul 2016', 'Oct 2014 to Jul 2016'],
    text: ['Atendi mais de 100 usuários, cerca de 120 chamados por mês, em sistemas, rede e periféricos.', 'I supported more than 100 users, about 120 tickets a month, on systems, network and peripherals.'],
  },
];

export const projects: { name: string; url: string; text: L }[] = [
  {
    name: 'http-honeypot',
    url: 'https://github.com/eduardoklein/http-honeypot',
    text: ['Honeypot HTTP em Python, com bait chain e report MITRE ATT&CK.', 'HTTP honeypot in Python with a bait chain and a MITRE ATT&CK report.'],
  },
  {
    name: 'soc-lab-wazuh',
    url: 'https://github.com/eduardoklein/soc-lab-wazuh',
    text: ['Lab SIEM com alert triage e mapeamento MITRE ATT&CK.', 'SIEM lab with alert triage and MITRE ATT&CK mapping.'],
  },
  {
    name: 'health-check',
    url: 'https://github.com/eduardoklein/health-check',
    text: ['Monitor em Python que avisa quando um site cai.', 'Python monitor that alerts when a site goes down.'],
  },
  {
    name: 'BlogsAPI',
    url: 'https://github.com/eduardoklein/BlogsAPI',
    text: ['API REST com autenticação JWT e validação de entrada.', 'REST API with JWT authentication and input validation.'],
  },
];
