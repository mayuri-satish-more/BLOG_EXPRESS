const express = require('express');
const router = express.Router();
const path= require('path');
const blog = require('../data/blog') 


router.get('/', (req, res) => {
  // res.sendFile(path.join(__dirname, ('../templates/index.html')));
  res.render('home');
})

router.get('/blog', (req, res) => {
  res.render('blogHome', {
    blog: blog
  });
})

// router.get('/blogpost/:slug', (req, res) => {
//   console.log("Slug received:", req.params.slug);

//   const myBlog = blog.filter((e) => e.slug === req.params.slug);
//   console.log("Filtered blog:", myBlog);

//   if (myBlog.length === 0) {
//     return res.status(404).send("Blog not found");
//   }

//   res.sendFile(path.join(__dirname, ('../templates/blogPage.html')));
//   res.json(myBlog);
// });

router.get('/blogpost/:slug', (req, res) => {
  const myBlog = blog.find((e) => e.slug === req.params.slug);

  if (!myBlog) {
    return res.status(404).send("Blog not found");
  }

  res.render('blogPage', {
    title: myBlog.title,
    content: myBlog.content
  });
});

module.exports = router;


