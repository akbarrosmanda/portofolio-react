import { FaEnvelope, FaGithub, FaLinkedin, FaInstagram, FaWhatsapp } from "react-icons/fa6";

export const profile = {
  name : 'Akbar Rosmanda',
  initials : 'AR',
  role : 'Teacher',
  tagline : '"This too shall pass"',
  cvUrl : 'https://docs.google.com/document/d/1cZf2xK3GEO_kdMSvaVbHK1XE2XkNa14C/edit?usp=sharing&ouid=114046222181215644499&rtpof=true&sd=true',
  photo : '/foto.jpg',
  about : [
    "I am an experienced teacher at SMK Muhammadiyah 2 Cibiru with 10 years of teaching experience in Software Engineering (RPL) and Computer and Network Engineering (TKJ). I am passionate about education, particularly in developing students' technical competencies, practical skills, and ability to adapt to the rapidly evolving world of technology. Beyond academic and technical achievements, I strongly believe that education should also shape students' character, personality, discipline, responsibility, and integrity. I pay close attention to developing students' critical thinking, creativity, and problem-solving skills while encouraging them to become independent, confident, and lifelong learners. My goal is to help students grow into competent professionals with strong character who are ready to face future challenges and contribute positively to society.",
    "I hold a Bachelor's degree in Informatics Engineering from STMIK Bandung. My expertise includes programming, web development, database management, networking, system administration, and Internet of Things (IoT). I also have leadership experience as a former Vice Principal for Student Affairs and currently as Vice Principal for Curriculum, as well as leading curriculum development initiatives. I am passionate about developing students' technical competencies, practical skills, critical thinking, and problem-solving abilities while fostering strong character and adaptability to technological advancements.",
  ],
  stats : [
    {value: "10++", label: "Years Teaching"},
    {value: "1000+", label: "Students Mentored"},
    {value: "10", label: "Projects Built"},
  ],
  focusArea : [
    {title: "Technical Competency Development", description:"I focus on developing students' technical skills and practical competencies in programming, web development, databases, computer networking, and emerging technologies to prepare them for industry demands."},
    {title: "Character and Personal Development", description:"I focus on nurturing students' character, critical thinking, problem-solving abilities, responsibility, and adaptability to help them become competent and well-rounded individuals."}
  ],
  domains : ["Information Technology & Digital Skills", "Teaching & Curriculum Development", "Character & Personal Development"]
}

export const navLinks = [
    {id: "about", label: "About"},
    {id: "skills", label: "Skills"},
    {id: "projects", label: "Projects"},
    {id: "contact", label: "Contact"}
];

export const skills = [
    {
        title: "Teaching",
        description: "Skills in designing effective learning experiences, developing students' competencies, and integrating character education into teaching and learning activities.",
        items: ["Instructional Design", "Curriculum Development", "Learning Module Development", "Project-Based Learning", "Student Competency Assessment", "Critical Thinking Development", "Character Education", "Classroom Management"]
    },
    {
        title: "Technology",
        description: "Technical skills in software development, database management, computer networking, system administration, and Internet of Things (IoT).",
        items: ["HTML, CSS, and JavaScript", "PHP and C++", "Web Development", "MySQL Database Management", "MikroTik Networking", "TCP/IP Networking", "Linux and Windows Server", "ESP32 and Arduino", "MQTT and Node-RED"]
    },
    {
        title: "Tools",
        description: "Proficient in using various digital tools and software to support teaching, programming, networking, project development, and educational administration.",
        items: ["Visual Studio Code", "XAMPP", "phpMyAdmin", "MySQL", "MikroTik WinBox", "Arduino IDE", "Microsoft Office"],
    },
];

export const projects = [
    {
        id: 1,
        title: "Smart Garden",
        description: "Developed an IoT-based smart garden system using ESP32 to automate plant watering based on scheduled settings and remote control. This project integrates hardware and software technologies to introduce students to practical IoT applications.",
        category: "Internet of Things (IoT)",
        tags : ["ESP32", "Arduino IDE", "MQTT", "Blynk"],
        link: "#",
        image: "",
        color: "from-blue-500 to-cyan-400",
    },
    {
        id: 2,
        title: "Web-Based",
        description: "Designed and developed web-based applications as part of programming and database learning activities for Software Engineering students. The projects help students understand web development, database integration, and practical problem-solving through hands-on experience.",
        category: "Web Development",
        tags : ["HTML", "CSS", "JavaSript", "PHP", "MySQL"],
        link: "#",
        image: "",
        color: "from-violet-500 to-fuchsia-400",
    },
    {
        id: 3,
        title: "Networking",
        description: "Developed practical networking and system administration learning activities for Computer and Network Engineering students. The project focuses on network configuration, server management, troubleshooting, and building students' technical competencies through hands-on laboratory practice.",
        category: "System Administration",
        tags : ["MikroTik", "Winbox", "TCP/IP", "LAN Configuration"],
        link: "#",
        image: "",
        color: "from-emerald-500 to-teal-400",
    },
];

export const contacts = [
    {
        label: "Email",
        handle: "akbarrosmanda@gmail.com",
        url: "mailto:akbarrosmanda@gmail.com",
        icon: FaEnvelope,
        color: "hover:text-red-500"
    },
    {
        label: "Github",
        handle: "akbarrosmanda",
        url: "https://github.com/akbarrosmanda",
        icon: FaGithub,
        color: "hover:text-black-100"
    },
    {
        label: "Linkedin",
        handle: "Akbar Rosmanda",
        url: "https://www.linkedin.com/in/akbarrosmanda",
        icon: FaLinkedin,
        color: "hover:text-blue-900"
    },
    {
        label: "Instagram",
        handle: "akbar_r12",
        url: "https://www.instagram.com/akbar_r12/",
        icon: FaInstagram,
        color: "hover:text-red-300"
    },
    {
        label: "WhatsApp",
        handle: "0896 6990 7509",
        url: "https://wa.me/6289669907509",
        icon: FaWhatsapp,
        color: "hover:text-green-500"
    }
];