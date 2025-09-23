

const mongoose = require('mongoose')
const connectDB = async ()=>{
    try{

        await mongoose.connect("put here the url for your database it has to be with the username and password")
           console.log()
    } catch (error){

    }
}