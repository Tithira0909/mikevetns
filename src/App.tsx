import { Routes, Route } from "react-router-dom";
import Main from "@/layout/Main";
import Home from "@pages/Home";
import OnlineConference from "@pages/OnlineConference";
import EducationalConference from "@pages/EducationalConference";
import AboutUs from "@pages/AboutUs";
import Services from "@pages/Services";
import ServicesDetails from "@pages/ServicesDetails";
import Events from "@pages/Events";
import EventsGrid from "@pages/EventsGrid";
import EventsDetails from "@pages/EventsDetails";
import Faq from "@pages/Faq";
import ContactUs from "@pages/ContactUs";
import ErrorPages from "@pages/ErrorPages";
import ComingSoon from "@pages/ComingSoon";


function App() {
  return (
    <Routes>
      <Route path="/" element={<Main />}>
        <Route index element={<Home />} />
        <Route path="/online-conference" element={<OnlineConference />} />
        <Route
          path="/educational-conference"
          element={<EducationalConference />}
        />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services-details/:id" element={<ServicesDetails />} />
        <Route path="/events" element={<Events />} />
        <Route path="/events-grid" element={<EventsGrid />} />
        <Route path="/events-details/:id" element={<EventsDetails />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/*" element={<ErrorPages />}></Route>
      </Route>
      <Route path="/coming-soon" element={<ComingSoon />} />
    </Routes>
  );
}

export default App;
