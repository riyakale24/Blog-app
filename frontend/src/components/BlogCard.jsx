import React from "react";
import { Link } from "react-router-dom";
import { IoApps } from "react-icons/io5";

const BlogCard = (props) => {
  let blogdata = props.blogdata;
  const apiURL = "http://localhost:3000/";
  // console.log(blogdata);
  return (
    <div className="bg-white shadow-md overflow-hidden rounded-xl">
      <Link to={`/blog/${blogdata.id}`}>
        <div className="flex flex-col w-full">
          <img
            className="w-full h-[250px] object-cover bg-center"
            src={apiURL + blogdata.image}
            alt=""
          />
          {/* <div
            className="w-full h-[250px]"
            style={{
              background: `url(${apiURL + blogdata.image})`,
              backgroundRepeat: "no-repeat",
            }}
          ></div> */}
          <div className="p-2">
            <h2 className="mt-1 mb-4 text-xl text-left ">{blogdata.title}</h2>
            <p className="flex justify-start items-center opacity-70  mb-2">
              <IoApps />
              <span className="text-sm text-left ml-2">
                {" "}
                {blogdata.category}
              </span>
            </p>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default BlogCard;
