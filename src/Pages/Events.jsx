import React from "react";
import Hero from "../Components/Events/Hero";
import UpcomingEvents from "../Components/Events/UpcomingEvents";
import EventsPossibilities from "../Components/Events/EventsPossibilities";
import EventGallery from "../Components/Events/EventGallery";
import HostEvent from "../Components/Events/HostEvent";

const Events = () => {
  return (
    <div>
      <Hero />
      <UpcomingEvents />
      <EventsPossibilities />
      <EventGallery />
      <HostEvent />
    </div>
  );
};

export default Events;
