import http from "http";

const products = [
    {
        id: 1,
        name: "Produto 1",
        price: 10,
    },
    {
        id: 2,
        name: "Produto 2",
        price: 20,
    },
    {
        id: 3,
        name: "Produto 3",
        price: 30,
    },
]
const app = http.createServer((req, res) => {
    if (req.method === "GET" && req.url === "/products") {
        res.statusCode = 200
        res.end(JSON.stringify({ products }))
    }
})

export { app }
