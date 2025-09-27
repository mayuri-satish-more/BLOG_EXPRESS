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
//   console.log(myBlog)
//   res.render('blogHome', {
//   title: myBlog[0].title,
//   content: myBlog[0].content

// })
// });


router.get('/blogpost/:slug', (req, res) => {
  const slug = req.params.slug;
  console.log("Slug received:", slug);

  const myBlog = blog.filter((e) => e.slug === slug);

  if (myBlog.length === 0) {
    console.log(`Blog post with slug '${slug}' not found.`);
    return res.status(404).send("Blog post not found");
  }

  // Blog found, print details in terminal
  console.log(`Blog opened:`);
  console.log(`Title: ${myBlog[0].title}`);
  console.log(`Content: ${myBlog[0].content}`);

  res.render('blogHome', {
    title: myBlog[0].title,
    content: myBlog[0].content
  });
});



module.exports = router;


