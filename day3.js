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
