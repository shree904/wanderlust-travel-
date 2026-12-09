const express = require("express");
const router = express.Router();

//index - users
router.get("/",(req,res)=> {
    res.send("Get for user");
});

//show
router.get("/:id",(req,res)=> {
    res.send("Get for user id");
});

//post
router.get("/",(req,res)=> {
    res.send("post for user");
});

//delete
router.get("/:id",(req,res)=> {
    res.send("delete for user id");
});


module.exports = router;