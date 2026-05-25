import React from "react";
import { ArrowUpRight } from "lucide-react";

const Left = () => {
  return (
    <div className="w-1/3 h-full  py-8 flex flex-col justify-between gap-4">
      <div className="top gap-8 flex flex-col">
        <h2 className="font-extrabold text-3xl">
          Prospective <br /> <span className="bg-gray-100 m-1"> Customer</span>{" "}
          <br /> Segmentation
        </h2>
        <p className="text-xl font-medium text-gray-600">
          Depending on customer satisfaction and access to banking products,
          potential target audiance can be devided into group's
        </p>
      </div>
      <div className="arrow text-2xl">
        <ArrowUpRight size={64} />
      </div>
    </div>
  );
};

export default Left;
