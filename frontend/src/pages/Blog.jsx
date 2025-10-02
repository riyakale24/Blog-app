import React from "react";
import { getBlogById } from "../../api/Api";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import parse from "html-react-parser";
import dateformat from "dateformat";

const Blog = () => {
  const apiURL = "http://localhost:3000/";
  let { id } = useParams();
  const [blog, setBlog] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const allBlogs = await getBlogById(id);
      setBlog(allBlogs.data[0]);
    }
    fetchData();
  }, []);

  return (
    <div className="flex justify-center items-center">
      {blog && (
        <div className="flex flex-col w-[60%] overflow-hidden">
          <h1 className="mt-1 text-3xl font-extrabold">{blog.title}</h1>
          <div className="flex mt-4 mb-4">
            <small>{dateformat(blog.createdon, "mmmm dS, yyyy, h:MM")}</small>
          </div>
          <img className="rounded-lg" src={apiURL + blog.image} alt="" />
          <div className="prose max-w-none mx-auto px-4 py-6 text-gray-800 text-justify text-lg">
            {/* html react parser */}
            {typeof blog.post === "string" ? parse(blog.post) : ""}
          </div>
        </div>
      )}
    </div>
  );
};

export default Blog;
