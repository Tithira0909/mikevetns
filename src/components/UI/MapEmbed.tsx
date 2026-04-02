import React from "react";

interface MapEmbedProps {
  mapSrc?: string;
  className?: string;
}

const MapEmbed: React.FC<MapEmbedProps> = ({
  mapSrc = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.6!2d79.9014!3d6.7139!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2474a4e5d4f5b%3A0x1234567890abcdef!2sGalle+Road%2C+Panadura%2C+Sri+Lanka!5e0!3m2!1sen!2slk!4v1700000000000!5m2!1sen!2slk",
  className = "tm-google-map tm-bg google-map",
}) => {
  return (
    <div className={className}>
      <iframe
        title="Google Map"
        className="map"
        src={mapSrc}
        loading="lazy"
        allowFullScreen
      ></iframe>
    </div>
  );
};

export default MapEmbed;
