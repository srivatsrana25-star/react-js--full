import { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Section from './components/Section.jsx';
import ProjectCard from './components/ProjectCard.jsx';
import ContactForm from './components/ContactForm.jsx';
import { profile, skills, projects } from './data.js';

export default function App() {
  const [theme, setTheme] = useState('light');
  const { name, role, intro, about, github } = profile;

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'));

  return (
    <>
      <Navbar name={name} theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <section id="home" className="hero">
          <h1>{name}</h1>
          <p className="role">{role}</p>
          <p>{intro}</p>
          <div className="actions">
            <a className="btn" href="#projects">View projects</a>
            <a className="btn outline" href="#contact">Contact me</a>
          </div>
        </section>

        <Section id="about" title="About">
          <p>{about}</p>
          <a href={github} target="_blank" rel="noreferrer">See my GitHub</a>
        </Section>

        <Section id="skills" title="Skills">
          <ul className="skills">
            {skills.map((skill) => <li key={skill}>{skill}</li>)}
          </ul>
        </Section>

        <Section id="projects" title="Projects">
          <div className="grid">
            {projects.map(({ id, ...project }) => <ProjectCard key={id} {...project} />)}
          </div>
        </Section>

        <Section id="contact" title="Contact">
          <ContactForm />
        </Section>
      </main>
      <footer>© {new Date().getFullYear()} {name}</footer>
    </>
  );
}
