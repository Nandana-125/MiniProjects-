// get the input field
const display = document.getElementById("numberField");
// get all the buttons
const buttons = document.querySelectorAll("button");

//listen for the button click

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.innerText;
    if (value == "Clear") {
      display.value = "";
    } else if (value == "=") {
      display.value = eval(display.value);
    } else {
      display.value += value;
    }
  });
});
