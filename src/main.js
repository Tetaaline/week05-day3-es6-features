import "./style.css"
import { products } from "./data.js"
import { productCard } from "./templates.js"

const grid = document.querySelector("#products")
grid.innerHTML = products.map(productCard).join("")
