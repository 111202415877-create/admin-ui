import React from "react";

function Card(props) {
  const { title, desc, children, className = "" } = props;

  return (
    <div className={`bg-white rounded-lg px-6 py-5 shadow-xl ${className}`}>
      {title && <div className="text-lg text-gray-02 mb-2">{title}</div>}
      {desc || children}
    </div>
  );
}

export default Card;