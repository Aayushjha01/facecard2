import React from "react";
import { FaFacebookF, FaThumbsUp } from "react-icons/fa";

const ProfileCard = ({
  name,
  role,
  image,
  socialLinks = [],
  likes = []
}) => {
  return (
    <div className="bg-white w-full rounded-2xl shadow-lg overflow-hidden relative">

      {/* Top Banner */}
      <div className="bg-blue-700 h-40 rounded-t-2xl"></div>

      {/* Profile Image */}
      <div className="absolute left-1/2 -translate-x-1/2 top-20">
        <img
          src={image}
          alt={name}
          className="w-36 h-36 rounded-full border-4 border-white shadow-md object-cover"
        />
      </div>

      {/* Content */}
      <div className="mt-24 text-center p-6">

        <h2 className="text-xl font-bold text-gray-800">
          {name}
        </h2>

        <p className="text-gray-500 mt-1">
          {role}
        </p>

        {/* Social Icons */}
        <div className="flex justify-center gap-4 mt-4">
          {socialLinks.map((link, index) => (
            <a
              key={index}
              href={link}
              className="w-10 h-10 rounded-full border-2 border-blue-500 flex items-center justify-center text-blue-500 hover:bg-blue-500 hover:text-white transition"
            >
              <FaFacebookF />
            </a>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mt-6">
          <button className="px-5 py-2 bg-blue-500 text-white rounded-full shadow hover:bg-blue-600 transition">
            Subscribe
          </button>
          <button className="px-5 py-2 bg-blue-500 text-white rounded-full shadow hover:bg-blue-600 transition">
            Follow
          </button>
        </div>

        {/* Likes */}
        <div className="flex justify-center gap-6 mt-6">
          {likes.map((like, index) => (
            <div key={index} className="flex items-center gap-2 text-gray-700">
              <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center">
                <FaThumbsUp size={14} />
              </div>
              <span>{like}</span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default ProfileCard;