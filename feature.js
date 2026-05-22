function getInputById(id) {
  const input = document.getElementById(id).value;
  const inputNumber = parseFloat(input);
  return inputNumber;
}
function getTextById(id) {
  const textField = document.getElementById(id).innerText;
  const textFielNumber = parseFloat(textField);
  return textFielNumber;
}

// btn
function getBtnById(id) {
  const btn = document.getElementById(id);
  const btnStyle = (btn.style.background = "limegreen");
}
