import React from "react";
import { ArrowRight } from "lucide-react";

const RightcardContent = (props) => {
  return (
    <div className="w-full h-full absolute top-0 left-0 text-white p-6 flex flex-col justify-between">
      <h2 className="flex justify-center items-center bg-white w-10 h-10 rounded-full font-semibold text-2xl text-black">
        {props.id+1}
      </h2>
      <div>
        <p className="text-lg leading-normal mb-8">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Molestiae
          exercitationem, odio asperiores magni perferendis ut.
        </p>
        <div className="flex items-center justify-between">
          <button className="bg-blue-600 px-8 py-3 rounded-full font-medium">
           {props.tag}
          </button>
          <button className="bg-blue-600 px-4 py-3 rounded-full font-medium">
            <ArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default RightcardContent;
