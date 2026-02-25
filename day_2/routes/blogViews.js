const exp = require('express')
const blogRoutes = require("../controllers/blogController")
const auth = require("../middleware/authMiddleware");

const view = exp.Router()

view.post('/blog',auth,blogRoutes.createBlog)
view.get('/blog-view',blogRoutes.getBlog)
view.get('/blog_name/:Blog_name',blogRoutes.getBlogbyName)
view.get('/yourBlog',auth,blogRoutes.getBlogByUser)
view.get("/", auth,blogRoutes.getBlogs);

module.exports = view