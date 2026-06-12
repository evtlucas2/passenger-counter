let count = 0
let countEl = document.getElementById("count-el")
let previousEntries = document.getElementById("previous-entries")

function increment() {
  count++
  countEl.innerText = count
}

function save() {
  let countStr = count + " - "
  previousEntries.textContent += countStr
  count = 0
  countEl.textContent = 0
}
