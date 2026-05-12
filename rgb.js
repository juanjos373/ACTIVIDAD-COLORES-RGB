const red = document.getElementById("red")
const green = document.getElementById("green")
const blue = document.getElementById("blue")

const textRed = document.getElementById("text-red")
const textGreen = document.getElementById("text-green")
const textBlue = document.getElementById("text-blue")

const body = document.body

function updateColor() {
  const r = red.value
  const g = green.value
  const b = blue.value

  textRed.textContent = r
  textGreen.textContent = g
  textBlue.textContent = b

  body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`
}

red.addEventListener("input", updateColor)
green.addEventListener("input", updateColor)
blue.addEventListener("input", updateColor)

// Inicializar color
updateColor()