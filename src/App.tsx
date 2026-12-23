import { useLayoutEffect } from 'react';
import { DecodingText } from './components/DecodingText';
import { Divider } from './components/Divider';
import { Entry } from './components/Entry';
import { Nav } from './components/Nav';
import { ProjectCard } from './components/ProjectCard';
import { SectionHeading } from './components/SectionHeading';
import { about, email, experience, openSource, projects } from './data/portfolio';

function App() {
  useLayoutEffect(() => {
    const previousScrollRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';

    const scrollToTop = () => window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    scrollToTop();
    const frameId = window.requestAnimationFrame(scrollToTop);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.history.scrollRestoration = previousScrollRestoration;
    };
  }, []);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Nav />

      <main className="mx-auto max-w-7xl px-6 pb-6 pt-8 md:px-10 lg:px-12">
        <section>
          <h1 className="font-title text-[clamp(2rem,6vw,4.5rem)] font-normal uppercase leading-tight tracking-tight text-ink lg:whitespace-nowrap">
            <DecodingText text="Manisha Chand" delay={100} />
          </h1>
          <p className="reveal-content mt-6 max-w-4xl font-subtitle text-xs uppercase leading-6 tracking-[0.12em] text-inkDark md:text-sm md:tracking-[0.18em]" style={{ animationDelay: '100ms' }}>
            Energy Solutions · Digital Governance · Practical Optimization
          </p>
        </section>

        <Divider />

        <section className="grid gap-16 pt-8 lg:grid-cols-2">
          <div id="experience" className="scroll-mt-32 md:scroll-mt-24">
            <SectionHeading delay={100}>Experience</SectionHeading>
            <div className="reveal-content space-y-6" style={{ animationDelay: '100ms' }}>
              {experience.map((item) => (
                <Entry
                  key={`${item.organization}-${item.period}`}
                  title={item.organization}
                  href={item.href}
                  subtitle={item.role}
                  period={item.period}
                  description={item.description}
                />
              ))}
            </div>
            <section id="open-source" className="mt-[46px] scroll-mt-32 md:scroll-mt-24">
              <SectionHeading delay={100}>Open Source</SectionHeading>
              <div className="reveal-content space-y-6" style={{ animationDelay: '100ms' }}>
                {openSource.map((item) => (
                  <Entry key={item.title} {...item} />
                ))}
              </div>
            </section>
          </div>

          <div>
            <div className="reveal-content mb-10 space-y-4" style={{ animationDelay: '100ms' }}>
              {about.map((paragraph) => (
                <p key={paragraph} className="max-w-2xl font-experience text-base leading-7 text-ink md:text-lg md:leading-8">
                  {paragraph}
                </p>
              ))}
            </div>
            <div id="projects" className="scroll-mt-32 md:scroll-mt-24">
              <SectionHeading delay={100}>Projects</SectionHeading>
              <div className="reveal-content" style={{ animationDelay: '100ms' }}>
                {projects.map((project) => (
                  <ProjectCard key={project.title} {...project} />
                ))}
              </div>
            </div>
          </div>
        </section>

      </main>

      <footer className="mx-auto max-w-7xl px-6 pb-12 md:px-10 lg:px-12">
        <div className="border-t-2 border-dashed border-ink pt-8">
          <div className="reveal-content flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 font-mono text-xs uppercase tracking-wide text-inkDark md:text-sm" style={{ animationDelay: '100ms' }}>
            <a href={`mailto:${email}`} className="hover:underline hover:decoration-dashed hover:underline-offset-4">
              {email}
            </a>
            <p>© 2026 Manisha Chand</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
