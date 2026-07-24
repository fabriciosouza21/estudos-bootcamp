import {
    promises as fs
} from "fs"

readJson()

async function readJson(){
    try {

        const data =JSON.parse( await fs.readFile("atividade.json"));
        const quantidadePorMarca = []
        data.forEach(element => {
            const obj = {
                marca :element.brand,
                quantidade: element.models.length
            }
            quantidadePorMarca.push(obj)
            quantidadePorMarca.sort(function (a, b) {
                if (a.quantidade > b.quantidade) {
                  return -1;
                }
                if (a.quantidade < b.quantidade) {
                  return 1;
                }
                // a must be equal to b
                return 0;
              })
            
        });
        console.log(quantidadePorMarca.slice(0,10))
    } catch (error) {
        console.log(error)
    }
}