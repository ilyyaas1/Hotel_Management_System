import React from "react";
import NavBar from "../Components/NavBar";
import Section from "../Components/Section";
import HomeFeatures from "../Components/HomeFeatures";
import FeaturedRooms from "../Components/FeaturedRooms";
import Testimonials from "../Components/Testimonials";
import Stats from "../Components/Stats";
import Footer from "../Components/Footer";

export default function Home() {
  return (
    <>
      <NavBar />
      <Section />
      <HomeFeatures />
      <FeaturedRooms />
      <Testimonials />
      <Stats />
      <Footer />
    </>
  );
}
