// Part 1 — Destructuring drills

// 1. Array destructuring
const rgb = [255, 128, 0]
const [red, green, blue] = rgb
console.log("1.", red, green, blue)

// 2. Top three and the rest
const medals = ["gold", "silver", "bronze", "4th", "5th"]
const [first, second, third, ...others] = medals
console.log("2.", first, second, third, "| others:", others)

// 3. Rename, nested value and default
const movie = { title: "Inkotanyi", year: 2023, rating: { imdb: 8.1 } }
const { title, year: releaseYear, rating: { imdb }, director = "Unknown" } = movie
console.log("3.", title, releaseYear, imdb, director)

// 4. Destructured parameters with a default
function describePlace({ name, district, population = "unknown" }) {
  return `${name} is in ${district} district, population: ${population}.`
}
console.log("4.", describePlace({ name: "Nyamirambo", district: "Nyarugenge" }))

// 5. Print a scores object with for...of
const scores = { html: 90, css: 85, js: 70 }
console.log("5. Scores:")
for (const [subject, score] of Object.entries(scores)) {
  console.log(`${subject}: ${score}`)
}

// 6. Swap two variables
let a = 1
let b = 2
;[a, b] = [b, a]
console.log("6. a =", a, "b =", b)

// Part 2 — Spread/rest drills

// 7. Merge two arrays without duplicates
const morningClass = ["Aline", "Eric", "Grace"]
const eveningClass = ["Grace", "Jean", "Aline"]
const allStudents = [...new Set([...morningClass, ...eveningClass])]
console.log("7.", allStudents)

// 8. User preferences win because they come last
const defaults = { theme: "light", language: "en", notifications: true }
const userPrefs = { theme: "dark", language: "rw" }
const settings = { ...defaults, ...userPrefs }
console.log("8.", settings)

// 9. Remove password without delete
const user = { username: "aline", email: "aline@example.com", password: "secret123" }
const { password, ...safeUser } = user
console.log("9.", safeUser)

// 10. Immutable task helpers
const tasks = [
  { id: 1, text: "Read about destructuring", done: false },
  { id: 2, text: "Practise spread", done: true },
]
const addTask = (tasks, text) => [...tasks, { id: Date.now(), text, done: false }]
const removeTask = (tasks, id) => tasks.filter((task) => task.id !== id)
const toggleTask = (tasks, id) => tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task))
const renameTask = (tasks, id, text) => tasks.map((task) => (task.id === id ? { ...task, text } : task))

console.log("10. add:", addTask(tasks, "Write README"))
console.log("10. remove:", removeTask(tasks, 1))
console.log("10. toggle:", toggleTask(tasks, 1))
console.log("10. rename:", renameTask(tasks, 2, "Practise spread and rest"))
console.log("10. original tasks unchanged:", tasks)

// 11. Rest parameters
function average(...nums) {
  const total = nums.reduce((sum, num) => sum + num, 0)
  return total / nums.length
}
console.log("11.", average(90, 85, 70))
