import {
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaJava,
  FaPython,
  FaReact,
} from 'react-icons/fa';
import {
  SiJavascript,
  SiMysql,
  SiPostgresql,
  SiSpringboot,
  SiTailwindcss,
} from 'react-icons/si';
import { TbApi, TbDatabase } from 'react-icons/tb';
import { VscVscode } from 'react-icons/vsc';

export const skills = [
  {
    title: 'Programming',
    items: [
      { name: 'Java', icon: FaJava },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'Python', icon: FaPython },
    ],
  },
  {
    title: 'Frontend',
    items: [
      { name: 'React', icon: FaReact },
      { name: 'HTML5', icon: FaHtml5 },
      { name: 'CSS3', icon: FaCss3Alt },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
    ],
  },
  {
    title: 'Backend',
    items: [
      { name: 'Spring Boot', icon: SiSpringboot },
      { name: 'REST APIs', icon: TbApi },
    ],
  },
  {
    title: 'Database',
    items: [
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'SQL', icon: TbDatabase },
      { name: 'MySQL', icon: SiMysql },
    ],
  },
  {
    title: 'Tools',
    items: [
      { name: 'Git', icon: FaGitAlt },
      { name: 'GitHub', icon: FaGithub },
      { name: 'VS Code', icon: VscVscode },
    ],
  },
];
