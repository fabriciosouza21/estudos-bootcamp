import {
    promises as fs
} from "fs"

// utilizando await

// init();

writeReadJson();

async function init() {
    try {
        await fs.writeFile("teste.txt", "bla bla bla")
        await fs.appendFile("teste.txt", "\n append file")
        const data = await fs.readFile("teste.txt", "utf-8")
        console.log(data)
    } catch (error) {
        console.log(error)
    }
}

async function writeReadJson(){
    try {
        const arrayCarros = [ "gol", "palio", "uno" ];
        const obj = {
            carros: arrayCarros
        };
        await fs.writeFile("teste.json", JSON.stringify(obj));
        const data =JSON.parse( await fs.readFile("teste.json"));
        data.carros.push("sandeiro")
        await fs.writeFile("teste.json",JSON.stringify(data))

    } catch (error) {
        console.log(error)
    }
}
// //utilizando promisses

// fs.writeFile("teste.txt","bla bla bla").then(()=>{
//     fs.appendFile("teste.txt","\n append file").then(()=>{
//         fs.readFile("teste.txt","utf-8").then(
//             (data)=>{
//                 console.log(data)
//             }
//         ).catch(errRead=>{
//             console.log(errRead)
//         })
//     }).catch((errAppend)=>{
//         console.log(errAppend);
//     })

// }).catch((errWrite)=>{  
//     console.log(errWrite)

// })

//Utilizando callback
// import fs from "fs"

// fs.writeFile("teste.txt", " bla bla bla", (erro) => {

//     if (erro) {
//         console.log(erro);
//     } else {
//         fs.appendFile("teste.txt", "\nteste append file", (err) => {
//             if (err) {
//                 console.log(err)
//             } else {
//                 fs.readFile("teste.txt", "utf-8", (err, data) => {
//                     if(err){
//                         console.log(err)
//                     }else{
//                         console.log(data)
//                     }
//                 })
//             }
//         })


//     }
// })