const container = document.querySelector("#container");

const content = document.createElement("div");
content.textContent = "This is the glorious text-content!";

container.appendChild(content);

const p = document.createElement("p")
p.textContent = "Hey I'm red!"
p.setAttribute("Style", "color: red")

container.appendChild(p)

const h3 = document.createElement("h3")
h3.textContent = "I'm a blue h3"
h3.setAttribute("Style", "color: blue")

container.appendChild(h3)

const div = document.createElement("div")
div.setAttribute("Style", "border: 2px solid black")

container.appendChild(div)

const h1 = document.createElement("h1")
h1.textContent = "I'm in a div"

div.appendChild(h1)

const pp = document.createElement("p")
pp.textContent = "ME TOO!"

div.appendChild(pp)

const btn = document.querySelector("#btn")
btn.onclick = () => alert("Hello World")


