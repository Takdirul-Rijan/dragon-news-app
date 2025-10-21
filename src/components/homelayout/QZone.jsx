import React from "react";

import swimmingImg from "../../assets/swimming.png";
import classImg from "../../assets/class.png";
import playGroundImg from "../../assets/playground.png";
import phLogo from "../../assets/bg.png";

const QZone = () => {
  return (
    <div className="bg-base-200 p-3 mt-5">
      <h2 className="font-bold my-3">Q-Zone</h2>
      <div className="div">
        <img src={swimmingImg} alt="" />
        <img src={classImg} alt="" />
        <img src={playGroundImg} alt="" />
        <img src={phLogo} alt="" />
      </div>
    </div>
  );
};

export default QZone;
