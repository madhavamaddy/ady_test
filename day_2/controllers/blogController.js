const blogModel = require("../models/Blog")

exports.createBlog = async (req, res) => {
  try {
    const { Blog_name, Author } = req.body;
    const blog = await blogModel.create({
      Blog_name,Author,
      user:req.user.id});
    res.status(201).json({"Success":"Created"});
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getBlog = async (req, res) => {
  const blog = await blogModel.find();
  res.status(200).json(blog);
};

exports.getBlogbyName = async (req, res) => {
  const blog = await blogModel.find({Blog_name:decodeURIComponent(req.params.Blog_name)});
  res.status(200).json(blog);
};


exports.getBlogByUser = async (req, res) => {
  const blog = await blogModel.find({user:req.user.id});
  res.status(200).json(blog);
};


exports.getBlogs = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const search = req.query.search || "";

    const query = {
      Blog_name: { $regex: search, $options: "i" } // case insensitive
    };

    const total = await blogModel.countDocuments(query);

    const blogs = await blogModel
      .find(query)
      .populate("user", "name email")
      .skip((page - 1) * limit)
      .limit(limit)
      .sort({ createdAt: -1 });

    res.json({
      total,
      page,
      totalPages: Math.ceil(total / limit),
      blogs
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
