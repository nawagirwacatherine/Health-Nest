const express = require('express');
const app = express();
const PORT = 5000;

app.set('view engine', 'ejs')
app.get('/', (request, response) =>{
    // response.send('my backen');
    // response.render("index")
    console.log("Here")    
    // response.download("index.js")
    response.render("index", {text:'World'})
    
});

//Http methods: GET,POST, PUT, DELETE, PATCH
app.get('/about', (req, res) => {
    res.send('This is my about page');
});

app.get('/contact', (req, res) => {
    response.send('This is my contacts page');

});

app.get('/projects', (req,res)=>{
res.send('This page is for my projects')
})

//Route parameters
// app.get('/users/:id',(req,res) => {
//     const userId = req.params.id;
//     res.send('User ID is:' + userId);
// });

//Query parameters
app.get('/search',(req,res) => {
    const query = req.query.q;
    res.send('You searched for: ' + query);
})

//JSON response
app.get('/products',(req,res)=>{
    const products = [
        {id: 1, name: 'product1', price: 300},
        {id: 2, name: 'product 2', price: 2000},
        {id: 3, name: 'product 3', price: 400},
        {id: 4, name : 'product 4', price: 600}

    ];

    res.json(products);
});

const userRouter = require('./routes/users');
const router = require('./routes/users');
app.use("/users", userRouter)

router
.route("/:id" )
.get((req, res) => {
    res.send(`Get User with ID ${req.params.id}`)
})

.put((req, res) => {
    res.send(`Update User with ID ${req.params.id}`)
})

.delete((req,res) => {
    res.send(`Delete User with ID ${req.params.id}`)
})

app.listen(PORT,() => {
    console.log('server is running on' + PORT)
})


// Mern projects

