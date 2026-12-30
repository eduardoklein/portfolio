import { experience, projects } from '../data/experienceProjects';
import { tr, type Lang } from '../i18n';

export default function CompanyProjectsSection({ lang }: { lang: Lang }) {
  const t = tr(lang);
  return (
    <section id="experiencia" className="section">
      <h2>{t(['Experiência', 'Experience'])}</h2>
      <ul className="rows">
        {experience.map((job) => (
          <li key={job.company}>
            <span className="when">{t(job.period)}</span>
            <div>
              <h3>{t(job.role)}, {job.company}</h3>
              <p>{t(job.text)}</p>
            </div>
          </li>
        ))}
      </ul>
      <h2 className="sub">{t(['Projetos públicos', 'Public projects'])}</h2>
      <div className="columns">
        {projects.map((p) => (
          <div key={p.name}>
            <h3><a href={p.url} target="_blank" rel="noreferrer">{p.name}</a></h3>
            <p>{t(p.text)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
