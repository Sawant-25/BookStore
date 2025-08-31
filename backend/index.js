// const express =require("express");
import express from 'express';
const app=express();

// const dotenv=require('dotenv');
import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';

import BookRoute from './route/book_route.js';
import UserRoute from './route/user_route.js';
import ContactRoute from './route/contact_route.js';
import cors from 'cors';
app.use(cors());

app.use(express.json());

const port=process.env.PORT || 5000;

// app.get("/",(req,res)=>{
//     res.send("Hello Bookstore");
// });

// connect to database
const dburi=process.env.DBURI;
try {
    mongoose.connect(dburi,{
        useNewUrlParser:true,
        useUnifiedTopology:true,
    });
    console.log("DB connected");
} catch (error) {
    console.log("Error: ",error);
}

// defining route
app.use("/book", BookRoute);

app.use("/user", UserRoute);

app.use('/contact',ContactRoute);




app.listen(port, ()=>{
    console.log('Server is up!!!');
})