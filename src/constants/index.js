import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  carrent,
  jobit,
  tripguide,
  threejs,
  decover,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "React Developer",
    icon: mobile,
  },
  {
    title: "User Interface Developer",
    icon: backend,
  },
  {
    title: "Automation Testing",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
];

const experiences = [
  {
    title: "Frontend Intern",
    company_name: "DecoverHq",
    icon: decover,
    iconBg: "#383E56",
    date: "Feb 2024 - July 2024",
    points: [
      "Built modular and reusable UI components using React.js and Styled Components to ensure scalability and design consistency.",
      "Integrated multiple RESTful APIs to fetch and render dynamic data across the application.",
      "Implemented interactive charts and network graphs using Highcharts for better data visualization.",
      "Gained hands-on experience in collaborative development and contributed to delivering production-ready features.",
    ],
  },
  {
    title: "Founding Software Developer",
    company_name: "DecoverHq",
    icon: decover,
    iconBg: "#E6DEDD",
    date: "July 2024 - Current",
    points: [
      "Developed and maintained frontend architecture using React.js and Styled Components with a focus on scalability and performance.",
      "Led the creation of an in-house file upload system, eliminating third-party dependency and improving security and efficiency.",
      "Built a real-time collaborative rich text editor using Tiptap, enabling features like commenting and formatting.",
      "Developed an internal dashboard for user data visualization and admin configuration management, replacing Swagger-based edits.",
      "Implemented Cypress for end-to-end testing and improved load times by 60% using lazy loading and code splitting.",
      "Worked closely with backend engineers and designers to deliver a cohesive and user-friendly product experience.",
    ],
  }  
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "Vibe Vista",
    description:
      "A vibrant social media platform powered by the MERN stack, enabling users worldwide to connect, share, and engage through a seamless, responsive experience.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: carrent,
    source_code_link: "https://github.com/anubhavRaj27/socialMedia",
  },
  {
    name: "Image Search",
    description:
      "A web platform offering hundreds of related pictures for projects, where users enter a keyword to instantly fetch desired images via an external API.",
    tags: [
      {
        name: "HTML",
        color: "blue-text-gradient",
      },
      {
        name: "restapi",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    source_code_link: "https://github.com/anubhavRaj27/image_search",
  },
  {
    name: "Study Sync",
    description:
      "A web platform that sllows students to watch educational Youtube courses, save playlist, track progress similar to a paid course platform",
    tags: [
      {
        name: "React",
        color: "blue-text-gradient",
      },
      {
        name: "YoutubeDataAPI",
        color: "green-text-gradient",
      },
      {
        name: "MUI",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    source_code_link: "https://github.com/sourabhjo7/StudySync-Hackout",
  },
];

export { services, technologies, experiences, testimonials, projects };