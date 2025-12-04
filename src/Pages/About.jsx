import React from "react";
import Hero from "../Components/About/Hero";
import OurStory from "../Components/About/OurStory";
import OurVision from "../Components/About/OurVision";
import JoinCommunity from "../Components/About/JoinCommunity";
import WhatWeStandFor from "../Components/About/WhatWeStandFor";
import WhatWeStandForCards from "../Components/About/WhatWeStandForCards";

const About = () => {
  return (
    <div>
      <Hero />
      <OurStory />
      <WhatWeStandFor />
      <WhatWeStandForCards />
      <OurVision />
      <JoinCommunity />
    </div>
  );
};

export default About;
