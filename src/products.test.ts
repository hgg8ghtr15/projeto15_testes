import { app } from "./app"
import request from "supertest"

describe("Products", () => {
    it("should be able to list products", async () => {
        const response = await request(app).get("/products")
        expect(response.statusCode).toBe(200)
        expect(response.text).toEqual(JSON.stringify({
            products: [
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
        }))
    })
})