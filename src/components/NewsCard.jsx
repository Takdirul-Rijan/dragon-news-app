import React, { useState } from "react";
import { FaRegEye, FaStar, FaShareAlt } from "react-icons/fa";
import { format } from "date-fns";
import { CiBookmark } from "react-icons/ci";
import { Link } from "react-router";

const NewsCard = ({ news }) => {
  const { id, title, author, image_url, details, rating, total_view } = news;

  // ✅ Step 1: Add local state to control text visibility
  const [showFullText, setShowFullText] = useState(false);

  return (
    <div className="card bg-base-100 shadow-md border border-gray-100">
      {/* Author + Share */}
      <div className="flex justify-between items-center p-4 bg-base-200">
        <div className="flex items-center gap-3">
          <img
            src={author?.img}
            alt={author?.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h3 className="font-semibold text-gray-800">{author?.name}</h3>
            <p className="text-sm text-gray-500">
              {format(new Date(author?.published_date), "yyyy-MM-dd")}
            </p>
          </div>
        </div>
        <button className="text-gray-500 hover:text-primary flex gap-1">
          <CiBookmark size={24} />
          <FaShareAlt size={20} />
        </button>
      </div>

      {/* Title */}
      <div className="px-4">
        <h2 className="text-lg font-bold text-gray-800 leading-snug mb-2">
          {title}
        </h2>
      </div>

      {/* Image */}
      <figure>
        <img
          src={image_url}
          alt={title}
          className="w-full h-56 object-cover rounded-md"
        />
      </figure>

      {/* Details */}
      <div className="p-4">
        {/* Step 2: Show partial or full text based on state */}
        <p className="text-sm text-gray-600 leading-relaxed">
          {showFullText ? details : `${details.slice(0, 200)}...`}
        </p>

        <Link
          to={`/news-details/${id}`}
          className="text-primary font-semibold mt-2 inline-block hover:underline"
        >
          Read More
        </Link>

        {/* Step 3: Button to toggle text */}
        {/* <button
          onClick={() => setShowFullText(!showFullText)}
          className="text-primary font-semibold mt-2 inline-block"
        >
          {showFullText ? "Read Less" : "Read More"}
        </button> */}
      </div>

      {/* Footer: Rating + Views */}
      <div className="flex justify-between items-center px-4 pb-4 border-t border-gray-100 pt-3">
        <div className="flex items-center gap-1 text-warning">
          {[...Array(rating.number)].map((_, i) => (
            <FaStar key={i} />
          ))}
          <span className="ml-1 text-gray-700 font-semibold">
            {rating.number}
          </span>
        </div>
        <div className="flex items-center gap-2 text-gray-500">
          <FaRegEye /> {total_view}
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
