import React from "react";
import RightcardContent from "./RightcardContent";

const RightCard = (props) => {
  return (
    <div className="h-full w-80 shrink-0 relative overflow-hidden rounded-4xl">
      <img
        className="w-full h-full object-cover"
        src={props.img}
        alt=""
      />
      <RightcardContent tag={props.tag} intro={props.intro} id={props.id}/>
    </div>
  );
};

export default RightCard;
