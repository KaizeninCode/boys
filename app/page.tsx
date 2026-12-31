import React from "react";
import Home from "./components/Home";
import About from "./components/About";
import MissionVision from "./components/MissionVision";
import Contact from "./components/Contact";
import Programs from "./components/Programs";
import Testimonials from "./components/Testimonials";

const Main = () => {
  return (
    <main>
      <Home/>
      <About/>
      <MissionVision/>
      <Programs/>
      <Testimonials/>
      <Contact/>
    </main>
  );
};

export default Main;
