export const productCard = ({ name, category, price }) => `
  <div class="rounded-lg bg-white p-4 shadow">
    <h3 class="text-lg font-semibold">${name}</h3>
    <p class="text-sm text-gray-500">${category}</p>
    <p class="mt-2 font-bold text-green-700">${price.toLocaleString()} RWF</p>
  </div>
`
