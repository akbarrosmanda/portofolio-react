import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contacts";
import Footer from "./components/Footer";
import { profile, navLinks, skills, projects, contacts } from "./data/portofolio";

export default function App(){
  return (
    <>
      <Navbar initials={profile.initials} links={navLinks}/>
      <main>
        <Hero profile={profile}/>
        <About profile={profile}/>
        <Skills skills={skills} />
        <Projects projects={projects}/>
        <Contact contacts={contacts}/>
      </main>
      <Footer name={profile.name}/>
    </>
  );
}