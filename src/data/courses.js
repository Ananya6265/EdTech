const courses = [
  {
    id: "1",
    title: "Intro to React",
    instructor: "Anjusha P.",
    duration: "3h 20m",
    lessons: [
      { id: "l1", title: "JSX & Components", length: "20m" },
      { id: "l2", title: "State & Props", length: "30m" },
      { id: "l3", title: "Routing", length: "25m" },
    ],
    description: "Start building interactive UIs with React. Component-based approach.",
  },
  {
    id: "2",
    title: "HTML & CSS Fundamentals",
    instructor: "Vikram K.",
    duration: "2h 10m",
    lessons: [
      { id: "l1", title: "HTML Essentials", length: "25m" },
      { id: "l2", title: "Box model & Layout", length: "35m" },
    ],
    description: "Strong foundation in HTML and CSS.",
  },
  {
    id: "3",
    title: "Node.js Basics",
    instructor: "Leena R.",
    duration: "4h 5m",
    lessons: [
      { id: "l1", title: "Node & NPM", length: "25m" },
      { id: "l2", title: "Express Intro", length: "40m" },
    ],
    description: "Build backend APIs using Node.js and Express.",
  },
];

export default courses;
