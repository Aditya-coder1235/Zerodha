require('dotenv').config();

const express=require('express')
const mongoose=require('mongoose');

const PORT=process.env.PORT || 3002;
const url = process.env.MONGO_URL;

const app=express();

async function main(){
    await mongoose.connect(url)
}
main().then((res)=>console.log("connected to db"))
.catch((err)=>console.log(err));

app.listen(PORT,()=>{
    console.log("server start at 8080 port");
})