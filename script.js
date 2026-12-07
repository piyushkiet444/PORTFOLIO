// Show or hide hobbies
var more = document.getElementById("more");
var moreBtn = document.getElementById("moreBtn");
moreBtn.addEventListener("click", function () {
  more.hidden = !more.hidden;
  moreBtn.textContent = more.hidden ? "Show Hobbies" : "Hide Hobbies";
});

// Validate the contact form
document.getElementById("form").addEventListener("submit", function (event) {
  event.preventDefault();
  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var message = document.getElementById("message").value.trim();
  var result = document.getElementById("result");

  if (name === "" || email === "" || message === "") {
    result.textContent = "Please fill in all fields.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    result.textContent = "Please enter a valid email.";
  } else {
    result.textContent = "Thank you, " + name + "! Form submitted successfully. (Demo form: nothing is sent.)";
    this.reset();
  }
});
