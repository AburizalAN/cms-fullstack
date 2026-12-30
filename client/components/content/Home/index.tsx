"use client";

import * as React from "react";
import { MotionConfig } from "framer-motion";

import Header from "./Header";
import Statement from "./Statement";
import Articles from "./Articles";
import Experiences from "./Experiences";
import Projects from "./Projects";
import Contact from "./Contact";
import AboutMe from "./AboutMe";
import Footer from "./Footer";
import IntersecObserver from "@/components/reusable/IntersecObserver";
import { ScrollProgressBar } from "@/components/reusable/Animation";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="portfolio-page">
        <ScrollProgressBar />
        <div className="px-6">
          <Header />
          <Statement />
          <AboutMe />
          <Experiences />
          <Projects />
          <IntersecObserver component={Contact} />
          <Articles />
        </div>
        <div>
          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
