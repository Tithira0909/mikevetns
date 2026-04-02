
import React from "react";
import VideoPopup from "./VideoPopup";
import aboutVideoBg from "/assets/img/bg/video-section-bg.png";

const Videos: React.FC = () => {
  return (
    <div className="video-section-wrapper">
      <VideoPopup
        thumbnail={aboutVideoBg}
        videoUrl="https://www.youtube.com/watch?v=Vtfg6uOa5n8&list=RDVtfg6uOa5n8&start_radio=1"
      />
    </div>
  );
};

export default Videos;
