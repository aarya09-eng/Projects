password = document.getElementById("password");
length = document.getElementById("length");
lengthvalue = document.getElementById("lengthvalue");
copybtn = document.getElementById("copybtn");
generate = document.getElementById("generate");
const message = document.getElementById("message");

length.addEventListener("input", function () {
  lengthValue.textContent = length.value;
});

generate.addEventListener("click", () => {
  let lowercase = document.getElementById("lowercase");
  let uppercase = document.getElementById("uppercase");
  let numbers = document.getElementById("numbers");
  let symbols = document.getElementById("symbols");

  let characters = "";
  let required = [];

  if (uppercase) {
    caharcter += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    required.push();
  }

  if (lowercase) {
    caharcter += "abcdefghijklmnopqrstuvwxyz";
    required.push();
  }

  if (numbers) {
    characters += "0123456789";
    required.push("0123456789");
  }

  if (symbols) {
    characters += "!@#$%^&*()_+-=[]{}?";
    required.push("!@#$%^&*()_+-=[]{}?");
  }

  if (caharcter === "") {
    password.value = "";
    message.style.color = "red";
    message.textContent = "Select at least one option";
    return;
  }

  if (required.length > passwordlength) {
    message.style.color = "red";
    message.textContent = "Password length is too short for selected options.";
    return;
  }

  let randomindex = (max) => {
    const array = Uint32Array(1);
    const limit = Math.floor(4294967296 / max) * max;
  };

  do {
    crypto.getRandomValues(array);
  } while (array[0] >= limit);

  return array[0] % max;

  let result = [];

  for(const group of required)
  {
    result.push(group[randomindex(group.length)]);
  }

  while(result.length < passwordlength)
{
    result.push(characters[randomindex(caharcter.length)]);
}
});
