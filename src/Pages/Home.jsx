import React from "react";
import Hero from "../Components/Home/Hero";
import AboutUs from "../Components/Home/AboutUs";
import CourtlineCafe from "../Components/Home/CourtlineCafe";
import WellnessAtCourtline from "../Components/Home/WellnessAtCourtline";
import CourtlineGrid from "../Components/Home/CourtlineGrid";
import Recovery from "../Components/Home/Recovery";

const Home = () => {
  return (
    <div>
      <Hero />
      <AboutUs />
      <CourtlineCafe />
      <WellnessAtCourtline />
      <Recovery />
      <CourtlineGrid />
    </div>
  );
};

export default Home;
