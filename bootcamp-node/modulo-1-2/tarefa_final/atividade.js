import {
    promises as fs
} from "fs"

readJson()

async function readJson() {
    try {

        const data = JSON.parse(await fs.readFile("pedidos.json"));
        // const pedidos = data.pedidos.filter(p=> p.produto === "Pizza Frango com Catupiry" && p.entregue ===true )
        // const pedidosValor = pedidos.map((p)=>p.valor);
        // console.log(pedidosValor.reduce((total, num)=> total + num)) 
        const pedidos = data.pedidos.filter(p => p.entregue === true)
        const produtosPedidos = []
        const produtosUnicos = []
        pedidos.forEach(p => {
            if (!produtosUnicos.includes(p.produto)) {
                produtosUnicos.push(p.produto)
            }
        });

        produtosUnicos.forEach(pu => {
            const pedidof = pedidos.filter((p)=> pu === p.produto )
            produtosPedidos.push({
                produto: pu,
                quantidade: pedidof.length
            })
        })

        console.log(produtosPedidos)

    } catch (error) {
        console.log(error)
    }
}

function myFunc(total, num) {
    return total + num;
}