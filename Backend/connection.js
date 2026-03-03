const mongoose = require("mongoose");
//Write missing code here
mongoose
  .connect("mongodb://127.0.0.1:27017/blogapp")
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((error) => {
    console.log(error);
  });
