import express from "express";

const app = express();
app.use(express.json());

app.get("/",(req, res)=>{
    throw new Error("error messagem test")
})

// asycn tratamento
app.post("/", async (req, res, next)=>{
    try {
        throw new Error("error messagem asycn");
    } catch (error) {
        next(error);
    }
    
})

app.use((err,req,res, next)=>{
    console.log("erro 1")
    next(err)
})

app.use((err,req,res, next)=>{
    console.log("erro 2")
    res.status(500).send("ocorreu um erro tente novamente mais tarde")
})
app.listen(8080,()=>{
    console.log("api start")
})