import React from "react";

function Card(props) {
  const { title, desc, link, children } = props;

  return (
    <>
      <div className="h-full flex flex-col">
        <div className="flex justify-between items-center mb-2">
          <div className="text-2xl text-gray-02">{title}</div>
          {link && <div className="text-xs text-gray-02">View All</div>}
        </div>
        <div className="flex-1 bg-white rounded-lg px-6 py-5 shadow-xl">
          {desc || children}
        </div>
      </div>
    </>
  );
}

export default Card;