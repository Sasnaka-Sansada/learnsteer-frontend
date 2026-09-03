import React from "react";

function HeaderCard({ name, label, desc, color }) {
  return (
    <div className="header-card w-full h-auto p-6 pt-11 rounded-xl bg-sky-2 bg-opacity-90 ">
      <div className="container  ">
        {/* label shows Stream ex: BIO Science STREAM */}
        <span
          className="label pb-1  pt-1 pl-3 pr-3 rounded-xl text-xs uppercase font-bold align-middle tracking-wider"
          style={{ backgroundColor: color }}
        >
          {label}
        </span>

        {/* name show Subject ex: Biology  */}
        <h1 className="subject font-heading font-bold text-5xl align-middle leading-10 text-white pt-1 pb-2">
          {name} Subject Hub
        </h1>

        {/* desc shows Description about subject ex:Master the complecity of living... */}
        <p className="description font-normal text-lg leading-7 align-middle text-white pb-[1px]">
          {desc}
        </p>
      </div>
    </div>
  );
}

export default HeaderCard;
