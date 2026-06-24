import About from '../components/About.jsx';
import Contact from '../components/Contact.jsx';
import Education from '../components/Education.jsx';
import FeaturedProject from '../components/FeaturedProject.jsx';
import Footer from '../components/Footer.jsx';
import GitHubStats from '../components/GitHubStats.jsx';
import Hero from '../components/Hero.jsx';
import Navbar from '../components/Navbar.jsx';
import Projects from '../components/Projects.jsx';
import Skills from '../components/Skills.jsx';
import Timeline from '../components/Timeline.jsx';
import { profile } from '../config/profile.js';
import { useGitHub } from '../hooks/useGitHub.js';

export default function Home() {
  const { repos, user, stats, status } = useGitHub(profile.githubUsername);

  return (
    <div className="min-h-screen bg-midnight text-slate-100">
      <Navbar />
      <main>
        <Hero githubUser={user} />
        <About />
        <Skills />
        <Education />
        <FeaturedProject />
        <Projects repos={repos} status={status} />
        <GitHubStats stats={stats} />
        <Timeline />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
