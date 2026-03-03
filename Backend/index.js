const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
const PORT = 3002;

app.use(express.json());
app.use(cors());

mongoose.connect("mongodb+srv://Farseena:farsi123@cluster0.mgj1dzz.mongodb.net/?appName=Cluster0")
.then(() => {
    console.log("Connected to MongoDB");
})
.catch((err) => {
    console.log(err);
});


// schema
const BlogSchema = new mongoose.Schema({
    title: String,
    content: String,
    img_url: String,
});

const BlogModel = mongoose.model("blog", BlogSchema);

app.get("/blogs", async (req, res) => {
    try {
        const data = await BlogModel.find();
        res.send(data);
    } catch (error) {
        res.send(error);
    }
});

app.post("/add", async (req, res) => {
    try {
        const newBlog = new BlogModel(req.body);
        await newBlog.save();
        res.send("Blog added");
    } catch (error) {
        res.send(error);
    }
});



app.listen(PORT, () => {
    console.log(PORT + " is up and running");
});
// DELETE
app.delete("/delete/:id", async (req, res) => {
  try {
    await BlogModel.findByIdAndDelete(req.params.id);
    res.send("Deleted");
  } catch (err) {
    console.log(err);
  }
});

app.put("/update/:id", async (req, res) => {
  try {
    await BlogModel.findByIdAndUpdate(req.params.id, req.body);
    res.send("Updated");
  } catch (err) {
    console.log(err);
  }
});