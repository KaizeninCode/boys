import React from "react";
import Home from "./components/Home";
import About from "./components/About";
import MissionVision from "./components/MissionVision";
import Contact from "./components/Contact";
import Programs from "./components/Programs";
import Testimonials from "./components/Testimonials";
import Gallery from "./components/Gallery";

const Main = () => {
  return (
    <main>
      <Home/>
      <About/>
      <MissionVision/>
      <Programs/>
      <Gallery/>
      <Testimonials/>
      <Contact/>
    </main>
  );
};

export default Main;
