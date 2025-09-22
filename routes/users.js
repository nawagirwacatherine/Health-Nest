
const express = require('express')
const router = express.Router()


router.get('/',(request, response) =>{
response.send("User List")
})

router.get('/new',(request,response) => {
res.send("User New Form")
});

module.exports = router

