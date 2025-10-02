import axios from "axios";

const apiURL = "http://localhost:3000";

export const getBlogs = (cat) => {
  //Return Blogs
  if (!cat) {
    cat = "all";
  }
  return axios
    .get(apiURL + "/blog/" + cat)
    .then((result) => {
      return result.data;
    })
    .catch((error) => {
      return error;
    });
};

export const createBlog = (data) => {
  //Return Blog created
  return axios
    .post(apiURL + "/blog", data)
    .then((result) => {
      return result.data;
    })
    .catch((error) => {
      return error;
    });
};

export const getBlogById = (id) => {
  // return blog by id
  return axios
    .get(apiURL + "/blogbyid/" + id)
    .then((result) => {
      return result.data;
    })
    .catch((error) => {
      return error;
    });
};

export const uploadedFile = (file) => {
  const formData = new FormData();
  formData.append("file", file);
  const config = {
    headers: {
      "content-type": "multipart/form-data",
    },
  };
  return axios
    .post(apiURL + "/blogimage", formData, config)
    .then((result) => {
      return result.data;
    })
    .catch((error) => {
      return error;
    });
};
