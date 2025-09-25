
// const express = require('express')
// const router = express.Router()

// router.use(logger)
// router.get('/',(request, response) =>{
// response.send("User List")
// })

// router.get('/new',(request,response) => {
// res.send("User New Form")
// });


// router
// .route("/:id" )
// .get((req, res) => {
//     console.log(req.user)
//     res.send(`Get User with ID ${req.params.id}`)
// })

// .put((req, res) => {
//     res.send(`Update User with ID ${req.params.id}`)
// })

// .delete((req,res) => {
//     res.send(`Delete User with ID ${req.params.id}`)
// })

// const users = [{ name: "kyle"}, {name: "sally"}]
// router.param("id",(req, res, next, id) => {
//     req.user = users[id]
//     next()
// })


// function logger(req,res,next){
//     console.log(req.originalUrl)
//     next()
// }
// module.exports = router

const express = require ("express");
const router = express.Router();

router.route("/").get((req,res) =>{
    res.status(200).json({message:"Get all contacts"});

});

router.route("/").post((req,res)=>{
    res.status({message:"Create Contact"})
});

router.route("/:id").put((req,res)=>{
    res.status(200).json({message:`Update contact for ${req.params.id}`});
})

router.route("/").delete((req,res) =>{
    res.status(200).json({message:`Delete contact for ${req.params.id}`});
});

module.exports = router;