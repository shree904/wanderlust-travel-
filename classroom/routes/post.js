const express = require("express");
const router = express.Router();

//index
router.get("/",(req,res)=> {
    res.send("Get for posts");
});

//show
router.get("/:id",(req,res)=> {
    res.send("Get for post id");
});

//post
router.get("/",(req,res)=> {
    res.send("post for posts");
});

//delete
router.get("/:id",(req,res)=> {
    res.send("delete for posts id");
});


module.exports = router;