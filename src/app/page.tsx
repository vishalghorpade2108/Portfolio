import Image from "next/image";
import Navbar from "./components/navbar";
import Profile from "./components/profile";
import Skills from "./components/skills";
import Projects from "./components/projects";
import ContactMe from "./components/contactMe";
import Footer from "./components/footer";

export default function Home() {
  return (
    <>
    <Navbar></Navbar>
    <Profile/>
   <Skills/>
   <Projects/>
   <ContactMe/>
   <Footer/>
    </>
  );
}
