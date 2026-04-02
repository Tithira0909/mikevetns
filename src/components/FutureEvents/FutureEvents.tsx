
import React from "react";
import FutureEventItem from "./FutureEventItem";
import SectionHeading from "@components/SectionHeading/SectionHeading";

interface Event {
  id: number;
  title: string;
  location: string;
  date: string;
  time: string;
  image: string;
  stock: "In Stock" | "free" | "Sold Out";
}

const events: Event[] = [
  {
    id: 1,
    title: "The Future of AI Trends & Innovations",
    location: "Main Auditorium, TechHub Event Center",
    date: "March 15, 2025",
    time: "10:00 AM – 12:00 PM",
    image: "assets/img/future/future-events-1.png",
    stock: "In Stock",
  },
  {
    id: 2,
    title: "Cybersecurity Protecting Data & Privacy",
    location: "Room A2, TechHub Event Center",
    date: "March 17, 2025",
    time: "2:00 PM – 3:30 PM",
    image: "assets/img/future/future-events-2.png",
    stock: "In Stock",
  },
  {
    id: 3,
    title: "Blockchain & Web3 Beyond Cryptocurrency",
    location: "Blockchain & Web3 Beyond Cryptocurrency",
    date: "March 03, 2025",
    time: "11:00 AM – 12:30 PM",
    image: "assets/img/future/future-events-3.png",
    stock: "In Stock",
  },
];

const FutureEvents: React.FC = () => {
  return (
    <>
      <div className="tm-height-150 tm-height-lg-80"></div>
      <section className="future-events">
        <div className="container">
          <SectionHeading title="Future Events" HeadingLeft={true} />
          <div className="future-events__wrapper">
            {events.map((event) => (
              <FutureEventItem key={event.id} {...event} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default FutureEvents;
