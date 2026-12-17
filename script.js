// 1. menu button for phones
var menuBtn = document.getElementById("menuBtn");
var menu = document.getElementById("menu");

menuBtn.addEventListener("click", function () {
  var isOpen = menu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", isOpen);
});

// 2. filter on the items page
var buttons = document.querySelectorAll(".filter");
var items = document.querySelectorAll(".item");

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    var type = button.getAttribute("data-type");

    buttons.forEach(function (b) { b.classList.remove("active"); });
    button.classList.add("active");

    items.forEach(function (item) {
      if (type == "all" || item.getAttribute("data-type") == type) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});

// 3. check the contact form
var form = document.getElementById("contactForm");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var name = document.getElementById("name").value.trim();
    var phone = document.getElementById("phone").value.replace(/\s/g, "");
    var message = document.getElementById("message").value.trim();
    var formMsg = document.getElementById("formMsg");

    if (name == "") {
      formMsg.textContent = "Please type your name.";
    } else if (!/^0\d{9}$/.test(phone)) {
      formMsg.textContent = "Phone number should be 10 digits and start with 0.";
    } else if (message == "") {
      formMsg.textContent = "Please type your message.";
    } else {
      formMsg.textContent = "Thank you " + name + "! (This is a practice form, so the message is not sent yet.)";
      form.reset();
    }
  });
}

// 4. dark mode that is saved
var themeBtn = document.getElementById("themeBtn");

function showTheme(theme) {
  document.body.classList.toggle("dark", theme == "dark");
  themeBtn.textContent = theme == "dark" ? "Light mode" : "Dark mode";
}

showTheme(localStorage.getItem("theme"));

themeBtn.addEventListener("click", function () {
  var theme = document.body.classList.contains("dark") ? "light" : "dark";
  localStorage.setItem("theme", theme);
  showTheme(theme);
});
