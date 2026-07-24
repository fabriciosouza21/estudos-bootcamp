import express from "express"
import routerCarros from "./carrosRouter.js";


const app = express();

// use middlerware aplicação
app.use(express.json());

app.use("/carros", routerCarros);

app.use((req, res, next) => {
    console.log(new Date());
    next();
});

app.get("/test",(req, res)=>{
    res.end()
})

app.listen(8080,()=>{
    console.log("api start")
})