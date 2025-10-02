import React, { useState , useRef } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { uploadedFile, createBlog } from "../../api/Api";

const CreateBlog = () => {
  const fileInputRef = useRef(null);
  const blankBlog = {
    title: "",
    category: "",
    image: "",
    post: "<p><br></p>"
  };

  const [newBlog, setNewBlog] = useState(blankBlog);

  const handleUpload = async (event) => {
    let uploadFile = await uploadedFile(event.target.files[0]);
    if (uploadFile.path) {
      setNewBlog({ ...newBlog, image: uploadFile.path });
    }
  };

  const handleSubmit = async () => {
    let createdBlog = await createBlog(newBlog);
    if (createdBlog.desc == 1) {
      setNewBlog(blankBlog);
      fileInputRef.current.value = "";
      alert("Blog added successfully!");
    }
  };

  const menu = [
    { text: "Nature", path: "/" },
    { text: "Travel", path: "/" },
    { text: "Technology", path: "/" },
    { text: "Politics", path: "/" },
  ];

  return (
    <div className="flex w-full justify-center items-center">
      <div className="bg-slate-200 w-[60%] p-5 rounded-xl">
        <h1 className="text-2xl mb-5">Create Blog Post</h1>
        <div className="flex flex-col">
          <label htmlFor="" className="ml-1 text-gray-500">
            Title
          </label>
          <input
            type="text"
            value={newBlog.title}
            onChange={(e) => setNewBlog({ ...newBlog, title: e.target.value })}
            className="h-10 bg-white border border-gray-300 rounded my-2 p-2"
          />
          <label htmlFor="" className="ml-1 text-gray-500">
            Category
          </label>
          <select
            name=""
            id=""
            value={newBlog.category}
            onChange={(e) =>
              setNewBlog({ ...newBlog, category: e.target.value })
            }
            className="h-10 bg-white border border-gray-300 rounded my-2 p-2"
          >
            <option value="" default disabled>
              Select Category
            </option>
            {menu.map((x) => {
              return <option value={x.text}>{x.text}</option>;
            })}
          </select>
          <label htmlFor="" className="ml-1 text-gray-500">
            Image
          </label>
          <input
            type="file"
            ref={fileInputRef}
            onChange={(e) => handleUpload(e)}
            className="bg-white border-gray-300 rounded my-2 p-2"
          />
          <label htmlFor="" className="ml-1 text-gray-500">
            Post
          </label>
          <ReactQuill
            className="bg-white rounded mb-2 mt-2 editingarea"
            theme="snow"
            value={newBlog.post}
            onChange={(e) => {
              setNewBlog({ ...newBlog, post: e });
            }}
          />

          <button
            onClick={() => handleSubmit()}
            className="bg-slate-500 text-white h-8 w-[100px] mt-2 rounded"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateBlog;
