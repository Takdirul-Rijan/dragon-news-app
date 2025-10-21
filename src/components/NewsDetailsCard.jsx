import React from "react";
import { FaArrowLeftLong } from "react-icons/fa6";
import { Link } from "react-router";

const NewsDetailsCard = ({ news }) => {
  const { title, image_url, details, category_id } = news;
  //   console.log(news);

  return (
    <div>
      <img className="w-full h-[350px] object-cover" src={image_url} alt="" />
      <h2 className="text-2xl font-semibold my-4">{title}</h2>
      <p>{details}</p>

      <Link
        className="btn btn-secondary mt-4 hover:underline"
        to={`/category/${category_id}`}
      >
        <FaArrowLeftLong /> Back to Category
      </Link>
    </div>
  );
};

export default NewsDetailsCard;
