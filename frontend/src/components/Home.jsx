import React, { useEffect, useState } from "react";
import axios from "axios";
import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

const Home = () => {

  const [blogs, setBlogs] = useState([]);

  const navigate = useNavigate();

  const fetchData = async () => {
    const res = await axios.get("http://localhost:3002/blogs");
    setBlogs(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // DELETE
  const deleteBlog = async (id) => {
    await axios.delete(`http://localhost:3002/delete/${id}`);
    fetchData();
  };

  // UPDATE
  const updateBlog = (blog) => {
    navigate("/add", { state: blog });
  };

  return (
    <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
      {blogs.map((blog) => (
        <div key={blog._id} style={{ width: "250px", border: "1px solid white", padding: "10px" }}>

          <img
            src={blog.img_url}
            width="100%"
            height="150"
            alt=""
          />

          <h3>{blog.title}</h3>
          <p>{blog.content}</p>

          <Button
            variant="contained"
            color="error"
            onClick={() => deleteBlog(blog._id)}
          >
            Delete
          </Button>

          <Button
            variant="contained"
            color="secondary"
            onClick={() => updateBlog(blog)}
            style={{ marginLeft: 10 }}
          >
            Update
          </Button>

        </div>
      ))}
    </div>
  );
};

export default Home;