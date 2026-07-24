import express from "express"

const app = express();

app.use(express.json())
app.all("/testAll", (req, res) => {
    res.send(req.method);
});

//opcional letra anterior ao '?'
app.get("/teste?", (req, res) => {
    res.send("/teste?");
});

//repitições da letra anterior ao '+' são intendidas
app.get("/buzz+", (req, res) => {
    res.send("/buzz+");
});

// * valores que vão ser  ignorados no path caso a requisão tenha o padrão 
app.get("/one*Blue", (req, res) => {
    res.send(req.path);
});

// () trata como unidade
app.post("/teste(img)?", (req, res) => {
    res.send("/teste(img)?")
    console.log(req.body);
});


//paramentros na rota

app.get("/testParam/:id/:a?", (req, res) => {
    res.send(req.params.id + " " + req.params.a);
})

//parametros via query
app.get("/testQuery", (req, res) => {
    res.send(req.query);
})

//next


app.get("/testMultiplesHandlers", (req, res, next) => {
    console.log("callback 1");
    next();
}, (req, res) => {
    console.log("callback 2");
    res.send("teste callback 2")
})

const callback1 = (req, res, next) =>{
    console.log("calback 1")
    next()

}
const callback2 = (req, res, next) =>{
    console.log("calback 2")
    next()
}
const callback3 = (req, res) =>{
    console.log("calback 3")
    res.end()
}

// array
app.get("/testMultiplesHandlersArray", [callback1,callback2,callback3])

app.route("/testRoute")
    .get((req, res)=>{
        res.send("Get /testRoute")
    })
    .post((req, res)=>{
        res.send("Post /testRoute")
    })
    .delete((req, res)=>{
        res.send("Delete /testRoute")
    })

app.listen(8080, () => {
    console.log("api start")
});

/* Resumo
* Metodo all
* Caracteres Especiais
* Paramêtros na rota
* Paramêtros query 
* Next
* Route
*/