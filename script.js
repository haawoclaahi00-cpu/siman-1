function generatePassword() {
  let length = document.getElementById("length").value;
  let uppercase = document.getElementById("uppercase").checked;
  let lowercase = document.getElementById("lowercase").checked;
  let numbers = document.getElementById("numbers").checked;
  let symbols = document.getElementById("symbols").checked;
  let message = document.getElementById("message");

  // Validation
  if (length === "" || length < 4 || length > 20) {
    message.innerText = "❌ Enter password length between 4 and 20";
    return;
  }

  if (!uppercase && !lowercase && !numbers && !symbols) {
    message.innerText = "❌ Select at least one option";
    return;
  }

  let characters = "";

  if (uppercase) characters += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (lowercase) characters += "abcdefghijklmnopqrstuvwxyz";
  if (numbers) characters += "0123456789";
  if (symbols) characters += "!@#$%^&*()_+";

  let password = "";

  for (let i = 0; i < length; i++) {
    let randomIndex = Math.floor(Math.random() * characters.length);
    password += characters[randomIndex];
  }

  message.innerText = "✅ Your Password: " + password;
}