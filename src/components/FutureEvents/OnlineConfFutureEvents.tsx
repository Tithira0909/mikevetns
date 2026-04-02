import React from "react";
import SectionHeading from "@components/SectionHeading/SectionHeading";
import OnlineConfFutureEventItem from "./OnlineConfFutureEventItem";

interface OnlineEvent {
  id: number;
  title: string;
  location: string;
  date: string;
  onlyDate: string;
  time: string;
  stock: "In Stock" | "free" | "Sold Out";
}

const events: OnlineEvent[] = [
  {
    id: 1,
    title: "The Future of AI Trends & Innovations",
    location: "Main Auditorium, TechHub Event Center",
    date: "March 2025",
    onlyDate: "25",
    time: "10:00 AM – 12:00 PM",
    stock: "In Stock",
  },
  {
    id: 2,
    title: "Cybersecurity Protecting Data & Privacy",
    location: "Room A2, TechHub Event Center",
    date: "March 2025",
    onlyDate: "27",
    time: "2:00 PM – 3:30 PM",
    stock: "free",
  },
  {
    id: 3,
    title: "Blockchain & Web3 Beyond Cryptocurrency",
    location: "Blockchain & Web3 Beyond Cryptocurrency",
    date: "March 2025",
    onlyDate: "27",
    time: "11:00 AM – 12:30 PM",
    stock: "Sold Out",
  },
];

const OnlineConfFutureEvent: React.FC = () => {
  return (
    <>
      <div className="tm-height-150 tm-height-lg-80"></div>
      <section className="future-events">
        <div className="container">
          <SectionHeading title="Future Events" />
          <div className="future-events__wrapper">
            {events.map((event) => (
              <OnlineConfFutureEventItem key={event.id} {...event} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default OnlineConfFutureEvent;
