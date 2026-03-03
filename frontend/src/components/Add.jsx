import React, { useState, useEffect } from "react";
import axios from "axios";
import { Button, TextField } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";

const Add = () => {

  const location = useLocation();
  const navigate = useNavigate();

  const [inputs, setInputs] = useState({
    title: "",
    content: "",
    img_url: "",
  });

  useEffect(() => {
    if (location.state != null) {
      setInputs(location.state);
    }
  }, []);

  const inputHandler = (e) => {
    setInputs({
      ...inputs,
      [e.target.name]: e.target.value,
    });
  };

  const addHandler = async () => {

    if (location.state != null) {

      await axios.put(
        `http://localhost:3002/update/${inputs._id}`,
        inputs
      );

    } else {

      await axios.post(
        "http://localhost:3002/add",
        inputs
      );

    }

    navigate("/");
  };

  return (
    <div style={{ padding: 20 }}>

      <TextField
        name="title"
        value={inputs.title}
        onChange={inputHandler}
        placeholder="title"
        fullWidth
      />

      <br /><br />

      <TextField
        name="content"
        value={inputs.content}
        onChange={inputHandler}
        placeholder="content"
        fullWidth
      />

      <br /><br />

      <TextField
        name="img_url"
        value={inputs.img_url}
        onChange={inputHandler}
        placeholder="image url"
        fullWidth
      />

      <br /><br />

      <Button
        variant="contained"
        color="secondary"
        onClick={addHandler}
      >
        Submit
      </Button>

    </div>
  );
};

export default Add;