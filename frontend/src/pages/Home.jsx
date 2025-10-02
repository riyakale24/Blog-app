import React, { useEffect, useState } from "react";
import BlogCard from "../components/BlogCard";
import { getBlogs } from "../../api/Api";
import { useSearchParams } from "react-router-dom";

const Home = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [blogs, setBlogs] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const allBlogs = await getBlogs();
      setBlogs(allBlogs.data);
    }
    fetchData();
  }, []);

  useEffect(() => {
    async function fetchData() {
      const allBlogs = await getBlogs(searchParams.get("category"));
      setBlogs(allBlogs.data);
    }
    fetchData();
  }, [searchParams]);

  const data = [
    {
      title: "Is it worth investing in real estate?",
      image: "https://picsum.photos/id/200/300/200",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      createdon: "24 Jan, 2024",
      comments: "0",
    },
    {
      title: "Is it worth investing in real estate?",
      image: "https://picsum.photos/id/201/300/200",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      createdon: "24 Jan, 2024",
      comments: "0",
    },
    {
      title: "Is it worth investing in real estate?",
      image: "https://picsum.photos/id/202/300/200",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      createdon: "24 Jan, 2024",
      comments: "0",
    },
    {
      title: "Is it worth investing in real estate?",
      image: "https://picsum.photos/id/203/300/200",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      createdon: "24 Jan, 2024",
      comments: "0",
    },
    {
      title: "Is it worth investing in real estate?",
      image: "https://picsum.photos/id/204/300/200",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      createdon: "24 Jan, 2024",
      comments: "0",
    },
    {
      title: "Is it worth investing in real estate?",
      image: "https://picsum.photos/id/210/300/200",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      createdon: "24 Jan, 2024",
      comments: "0",
    },
    {
      title: "Is it worth investing in real estate?",
      image: "https://picsum.photos/id/206/300/200",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      createdon: "24 Jan, 2024",
      comments: "0",
    },
    {
      title: "Is it worth investing in real estate?",
      image: "https://picsum.photos/id/212/300/200",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      createdon: "24 Jan, 2024",
      comments: "0",
    },
    {
      title: "Is it worth investing in real estate?",
      image: "https://picsum.photos/id/208/300/200",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      createdon: "24 Jan, 2024",
      comments: "0",
    },
    {
      title: "Is it worth investing in real estate?",
      image: "https://picsum.photos/id/209/300/200",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      createdon: "24 Jan, 2024",
      comments: "0",
    },
  ];

  return (
    <div>
      {/* <p>{JSON.stringify(blogs.data)}</p> */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
        {blogs ? (
          blogs.map((x, index) => <BlogCard blogdata={x} key={index} />)
        ) : (
          <p>Loading blogs...</p>
        )}
      </div>
    </div>
  );
};

export default Home;
