// console.log("coding is fun");

// select elements: document.getElementById(), document.getElementsByClassName(), document.getElementsByTagName(), document.querySelector(), document.querySelectorAll()

// const heading = document.getElementsByTagName("h1");
// console.log(heading);

const body = document.body;
// console.log(body);
// body.append("JavaScript is fun", "Hello World");

const h2 = document.createElement("h2");
h2.innerText = "Login successful! Welcome to your account.";

const img = document.createElement("img");
// img.setAttribute("src", "https://assets.fiba.basketball/image/upload/f_auto/q_auto/v1727163566/fzmo648w78xfj8xctgne.jpg");
// img.setAttribute("width", "100px");

img.src = "https://assets.fiba.basketball/image/upload/f_auto/q_auto/v1727163566/fzmo648w78xfj8xctgne.jpg";
img.width = 150;

const h3 = document.querySelector("h3");
// h3.setAttribute("id", "title");
h3.class = "learning";
console.log(h3)


// getAttribute
const logoImage = document.querySelector(".website-logo");
console.log(logoImage.getAttribute("class"));
// console.log(logoImage);


const div = document.createElement("div");
// div.innerText = "<strong>You disposal strongly quitting his endeavor two settling him. Manners ham him hearted hundred expense.</strong>";

// div.innerHTML = "<strong>You disposal strongly quitting</strong> his endeavor two settling him. Manners ham him hearted hundred expense.";

// div.innerHTML = "<ul><li>Rwanda</li><li>Burundi</li><li>DRC</li></ul>"

const ul = document.createElement("ul");
const li1 = document.createElement("li");
const li2 = document.createElement("li");
const li3 = document.createElement("li");
li1.innerText = "Rwanda";
li2.innerText = "Burundi";
li3.innerText = "DRC";
ul.appendChild(li1);
ul.appendChild(li2);
ul.appendChild(li3);

body.appendChild(ul);



// div.textContent = "<div>Hello Again</div>";

// body.appendChild(h2);
// body.appendChild(img);
body.appendChild(div);


const h6 = document.querySelector("h6");
h6.classList.add('title');
h6.classList.add("subtitle");
h6.classList.remove("title");
h6.classList.toggle("something");
console.log(h6);

h6.style.backgroundColor = "indigo";
h6.style.color = "white";
// h6.style.fontSize = "40px";


// Event Listeners

const description = document.querySelector(".description");
description.style.border = "1px solid gray";
description.style.padding = "10px";
console.log(description);


description.addEventListener("mouseenter", function(e) {
  console.log(e.target);
  description.style.backgroundColor = "#f45";
  description.style.color = "#fff";
})

description.addEventListener("mouseleave", function() {
  description.style.backgroundColor = "#000";
  description.style.color = "#f45";
})


const loginForm = document.querySelector("form");
const usernameInput = document.querySelector(".username");
const passwordInput = document.querySelector(".password");

const loginBtn = document.querySelector("button");

loginForm.addEventListener("submit", function(e) {
  e.preventDefault();
  const username = usernameInput.value;
  const password = passwordInput.value;
  console.log("Your username is: ", username);
  console.log("Your password is: ", password);

  // Connect to the database
  // check if there is a user with entered username and password
  // if available -> direct them to their profile,
  // else -> show them error message: No User Found.
});










