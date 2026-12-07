import "./style.css"
import { products } from "./data.js"
import { productCard } from "./templates.js"
import { loadTodos, saveTodos } from "./storage.js"

const grid = document.querySelector("#products")
grid.innerHTML = products.map(productCard).join("")

// To-do list
const form = document.querySelector("#todo-form")
const input = document.querySelector("#todo-input")
const list = document.querySelector("#todo-list")

let todos = loadTodos()

// Every change goes through here so saving and re-rendering never get forgotten
function setTodos(newTodos) {
  todos = newTodos
  saveTodos(todos)
  renderTodos()
}

function renderTodos() {
  list.innerHTML = ""
  todos.forEach(({ id, text, done }) => {
    const item = document.createElement("li")
    item.className = "flex items-center gap-3 rounded bg-white p-3 shadow"

    const checkbox = document.createElement("input")
    checkbox.type = "checkbox"
    checkbox.checked = done
    checkbox.addEventListener("change", () =>
      setTodos(todos.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo)))
    )

    // textContent keeps typed text from being read as HTML
    const label = document.createElement("span")
    label.textContent = text
    label.className = done ? "flex-1 line-through text-gray-400" : "flex-1"

    const deleteButton = document.createElement("button")
    deleteButton.textContent = "Delete"
    deleteButton.className = "text-sm text-red-600"
    deleteButton.addEventListener("click", () => setTodos(todos.filter((todo) => todo.id !== id)))

    item.append(checkbox, label, deleteButton)
    list.append(item)
  })
}

form.addEventListener("submit", (event) => {
  event.preventDefault()
  const text = input.value.trim()
  if (!text) return
  setTodos([...todos, { id: Date.now(), text, done: false }])
  input.value = ""
})

renderTodos()
