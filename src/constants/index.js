import project1 from "../assets/projects/project-1.jpg";
import project2 from "../assets/projects/project-2.jpg";
import project3 from "../assets/projects/project-3.jpg";
import project4 from "../assets/projects/project-4.jpg";

export const HERO_CONTENT = `I am a passionate full stack developer with a strong foundation in building modern and scalable web applications.
Currently pursuing my Master’s degree in Computer Applications (MCA) from Zeal College, Pune, 
I have gained hands-on experience in both front-end and back-end development. 
My expertise lies in the MERN stack (MongoDB, Express.js, React, Node.js) along with Java, 
which I utilize to create efficient and user-friendly solutions.
My goal is to leverage my technical expertise and problem-solving skills to contribute to impactful projects that drive innovation and deliver meaningful user experiences.`;

export const ABOUT_TEXT = `I am a dedicated and enthusiastic full stack developer with a passion for building scalable and impactful web applications. 
Currently pursuing my MCA at Zeal College, Pune, I have developed strong expertise in the MERN stack (MongoDB, Express.js, React, Node.js) along with Java. 
My journey in technology started with curiosity about how applications are built, and it has grown into a commitment to creating solutions that combine efficiency with great user experiences.

I have worked on projects such as a Blood Management System and a real-time Chat Application, 
which enhanced my skills in database management, REST APIs, and full stack development. 
I enjoy learning emerging technologies, exploring AI-driven applications, and collaborating with teams to solve real-world problems. Beyond coding, I am passionate about continuous growth and staying updated with industry trends.`;

export const EXPERIENCES = [
  {
    year: "Dec 2023 - Jan 2024",
    role: "Android Developement",
    company: "Ibase",
    description: `Completed real-world Android development training using Android Studio, Java, XML, and SQLite.Built Trip Planning Application with user authentication and offline data access.Learned and applied mobile UI/UX principles and lifecycle management.`,
    technologies: ["Android Studio", "Java", "XML", "SQLite"],
  },
  {
    year: "Dec 2024- jan 2025",
    role: "MERN Stack",
    company: "Microsoft | SAP | EduNet ",
    description: `Completed intensive training in MongoDB, Express.js, React.js, and Node.js.Built full-stack apps with REST APIs, user authentication, and CRUD operations.Improved debugging, API testing, and frontend-backend integration skill`,
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js","Bootstrap"],
  },
  {
    year: "2025 - present",
    role: "Java Full Stack Developer",
    company: "Facebook",
    description: `Trained in Core/Advanced Java, Spring Boot, Hibernate, and REST APIs.Built full-stack apps with React.js, MySQL, and CRUD functionality.Learned MVC, authentication, and deployment practices.`,
    technologies: ["HTML", "CSS", "JavaScript", "React.js","Bootstrap","CoreJava","ADV Java","Spring Boot"],
  },
];

export const PROJECTS = [
  {
    title: "TripIT",
    image: project1,
    description:
      "Designed UI for login, signup, trip planner, and package booking. - Integrated MySQL backend via PHP for data storage and retrieval. - Enabled offline access and user-specific trip planning. ",
    technologies: ["Android Studio", "Java", "XML", "PHP", "MySQL"],
  },
  {
    title: "Blood Donor Management System",
    image: project2,
    description:
      "Built a full-stack web platform for donor registration, search, and blood requests. - Implemented secure login system and real-time blood request notification. - Enabled search by location and blood group. An application for managing tasks and projects, with features such as task creation, assignment, and progress tracking.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP","MySQL","XAMPP"],
  },
  {
    title: "Portfolio Website",
    image: project3,
    description:
      "A personal portfolio website showcasing projects, skills, and contact information.",
    technologies: ["HTML", "CSS", "React", "Bootstrap"],
  },
  {
    title: "Chat Nova",
    image: project4,
    description:
      "Developed a real-time messaging app with user authentication. - Implemented socket-based communication for live chat and message history. - Designed modern UI including contact list, login/register screens. ",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "socket.IO"],
  },
];

export const CONTACT = {
  address: "pune Vadgaon,mahastrasha ",
  phoneNo: "+91 7028403435",
  email: "gauravfule70@gmail.com;",
};
