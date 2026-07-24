import express from "express";

const app = express();

app.get("/", (req, res)=>{
    res.send("hello world...")
});

app.post("/", (req, res)=>{
    res.send("POST hello world...")
});

app.listen(8080, ()=>{
    console.log("Api Start")
});