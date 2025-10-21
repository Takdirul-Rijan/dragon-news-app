import React from "react";
import {
  FaFacebook,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa";

const FindUs = () => {
  return (
    <div>
      <h2 className="font-bold my-5">Find Us On</h2>
      <div className="div">
        <div className="join join-vertical w-full">
          <button className="btn bg-base-100 join-item justify-start">
            <FaFacebookF></FaFacebookF> Facebook
          </button>
          <button className="btn bg-base-100 join-item justify-start">
            <FaTwitter></FaTwitter> Twitter
          </button>
          <button className="btn bg-base-100 join-item justify-start">
            <FaInstagram></FaInstagram> Instagram
          </button>
        </div>
      </div>
    </div>
  );
};

export default FindUs;
