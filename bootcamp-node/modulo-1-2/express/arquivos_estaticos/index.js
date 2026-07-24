import express from "express"

const app = express();

app.use(express.json());

app.use("/images",express.static("public"));

app.listen(3000 , ()=>{
    console.log("api started")
});