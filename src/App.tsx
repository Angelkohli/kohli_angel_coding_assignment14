import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import styled from 'styled-components';
import './App.css';

// Import your components from Assignment 12
import { Button } from './components/Button';
import { Label } from './components/Label';
import { Text } from './components/Text';
import { Table } from './components/Table';
import {
  TableHeader,
  TableRow,
  TableCell,
  TableFooter,
} from './components/Table';
import { Dropdown } from './components/Dropdown';
import { RadioButton } from './components/RadioButton';
import { Img } from './components/Img';
import { HeroImage } from './components/HeroImage';
import { Card } from './components/Card';

// Styled container for layout
const PageContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const Section = styled.section`
  margin-bottom: 3rem;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-top: 1rem;
`;

// Custom card for projects (uses Img, Text, Button from your library)
const ProjectCard = styled.div`
  background: white;
  border-radius: 8px;
  padding: 1rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s;
  &:hover {
    transform: translateY(-4px);
  }
`;

// Same for resources
const ResourceCard = styled.div`
  background: white;
  border-radius: 8px;
  padding: 1rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  text-align: center;
  transition: transform 0.2s;
  &:hover {
    transform: translateY(-4px);
  }
`;

// Home Page
function HomePage() {
  return (
    <div className="page home-page">
      {/* Hero Section with your HeroImage component */}
      <HeroImage
        src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
        title="Angel Kohli"
        alt=""
        disabled={false}
      />

      <div className="container">
        {/* Basic Info - using your components */}
        <section className="basic-info glass-card">
          <Label text="👋 Hello, I'm" color="#fff" />
          <Text
            content="Software Development Student & Frontend Enthusiast"
            fontSize="1.4rem"
          />
          <Text content="📍 Winnipeg, Canada | ✉️ angel169236@gmail.com" />
        </section>

        {/* Skills Section with Table */}
        <section className="skills-section">
          <Label text="Technical Skills" color="#1e293b" />
          <div className="table-wrapper glass-card">
            <Table disabled={false}>
              <thead></thead>
              <tbody>
                <TableRow>
                  <TableCell>Languages</TableCell>
                  <TableCell>JavaScript, TypeScript, Python, Java</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Frontend</TableCell>
                  <TableCell>React, Next.js, Tailwind, Storybook</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Backend</TableCell>
                  <TableCell>Node.js, Express, PostgreSQL</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Tools</TableCell>
                  <TableCell>
                    Docker, Git, GitHub Actions, ESLint, Prettier
                  </TableCell>
                </TableRow>
              </tbody>
              <TableFooter>Always learning 🚀</TableFooter>
            </Table>
          </div>
        </section>

        {/* Developer Setup - using Card component */}
        <section className="dev-setup">
          <Label text="⚙️ Developer Setup" color="#1e293b" />
          <div className="cards-grid">
            <Card
              title="VS Code"
              content="Extensions: ESLint, Prettier, GitLens, Thunder Client. Theme: Dark+ | Font: Fira Code 14px"
              imageUrl="https://placehold.co/600x300/007acc/white?text=VS+Code"
            />
            <Card
              title="Terminal"
              content="Git Bash (Windows) / zsh (macOS) with Oh My Zsh + Powerlevel10k"
              imageUrl="https://placehold.co/600x300/000000/white?text=Terminal"
            />
          </div>
        </section>
      </div>
    </div>
  );
}

// Portfolio Page (Projects & Resources)
function PortfolioPage() {
  const projects = [
    {
      title: 'UI Component Library',
      description:
        'Reusable React components with Storybook, CI/CD, and pre‑commit hooks.',
      image:
        'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=250&fit=crop',
      link: '#',
      tech: 'React, TypeScript, Storybook, Docker',
    },
    {
      title: 'Portfolio Website',
      description:
        'This very portfolio – built with React, your component library, and Docker.',
      image:
        'https://images.unsplash.com/photo-1545235617-9465d2a55698?w=400&h=250&fit=crop',
      link: '#',
      tech: 'React, React Router, Docker, GitHub Actions',
    },
    {
      title: 'E‑Commerce Dashboard',
      description:
        'Full‑stack dashboard with analytics, product management, and order tracking.',
      image:
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop',
      link: '#',
      tech: 'React, Node.js, MongoDB, Chart.js',
    },
  ];

  const resources = [
    {
      title: 'React Docs',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
      summary: 'Official React documentation.',
      link: 'https://reactjs.org',
    },
    {
      title: 'Storybook',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/storybook/storybook-original.svg',
      summary: 'Build component-driven UIs.',
      link: 'https://storybook.js.org',
    },
    {
      title: 'Docker',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
      summary: 'Containerize your apps.',
      link: 'https://docker.com',
    },
    {
      title: 'GitHub Actions',
      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
      summary: 'Automate CI/CD workflows.',
      link: 'https://github.com/features/actions',
    },
  ];

  return (
    <div className="page portfolio-page">
      <div className="container">
        <section className="work-section">
          <Label text="📁 Featured Work" color="#1e293b" />
          <div className="projects-grid">
            {projects.map((project) => (
              <div className="project-card glass-card" key={project.title}>
                <Img
                  src={project.image}
                  alt={project.title}
                  width="100%"
                  disabled={false}
                />
                <div className="project-info">
                  <Text content={project.title} fontSize="1.3rem" />
                  <Text content={project.description} />
                  <Text content={`🛠️ ${project.tech}`} fontSize="0.85rem" />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="resources-section">
          <Label text="📚 Learning Resources" color="#1e293b" />
          <div className="resources-grid">
            {resources.map((res) => (
              <div className="resource-card glass-card" key={res.title}>
                <img src={res.icon} alt={res.title} className="resource-icon" />
                <Text content={res.title} fontSize="1.2rem" />
                <Text content={res.summary} />
                <Button
                  label="Explore"
                  backgroundColor="#10b981"
                  onClick={() => window.open(res.link, '_blank')}
                />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

// Main App
function App() {
  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          <div className="nav-container">
            <Link to="/" className="nav-brand">
              ✨ Angel Kohli
            </Link>
            <div className="nav-links">
              <Link to="/">Home</Link>
              <Link to="/portfolio">Portfolio</Link>
            </div>
          </div>
        </nav>
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
          </Routes>
        </main>
        <footer className="footer">
          <p>
            © 2025 Angel Kohli | Built with React, Storybook & Docker |{' '}
            <a href="https://github.com/angelkohli">GitHub</a>
          </p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
