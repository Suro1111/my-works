import { getData } from "./getData.js";
const form = document.forms[0];
const todos = document.getElementById("todos");
const removeAll = document.getElementById("removeAll");
let todoArray = [];
let url = "https://jsonplaceholder.typicode.com/todos";

function addItem(obj) {
  const div = document.createElement("div");
  const id = document.createElement("span");
  const input = document.createElement("input");
  const box = document.createElement("div");
  const pencil = document.createElement("h3");
  const checkbox = document.createElement("input");
  const x = document.createElement("div");

  id.textContent = `Id: ${obj.id}`;
  id.classList.add("id");

  input.type = "text";
  input.classList.add("input");
  input.value = obj.title;
  input.readOnly = true;

  box.classList.add("box");

  pencil.textContent = "📝";
  pencil.style.cursor = "pointer";
  pencil.style.display = "none";

  pencil.onclick = () => {
    input.readOnly = false;
    input.focus();
  };

  input.onblur = () => {
    input.readOnly = true;
    obj.title = input.value.trim();
    localStorage.setItem("todos", JSON.stringify(todoArray));
  };

  checkbox.type = "checkbox";
  checkbox.checked = obj.completed;
  checkbox.classList.add("checkbox");

  function setStyles() {
    if (checkbox.checked) {
      div.style.backgroundColor = "#69ab";
      input.style.textDecoration = "line-through";
      pencil.style.display = "none";
      input.style.pointerEvents = "none";
      input.style.color = "#fff";
    } else {
      div.style.backgroundColor = "#fff";
      input.style.textDecoration = null;
      pencil.style.display = "block";
      input.style.pointerEvents = null;
      input.style.color = "#000";
    }
  }
  setStyles();

  checkbox.onchange = () => {
    obj.completed = checkbox.checked;
    setStyles();
    localStorage.setItem("todos", JSON.stringify(todoArray));
  };

  x.textContent = "x";
  x.classList.add("x");
  x.onclick = () => {
    div.remove();
    todoArray = todoArray.filter((item) => item.id !== obj.id);
    localStorage.setItem("todos", JSON.stringify(todoArray));
  };

  box.append(pencil, checkbox, x);
  div.append(id, input, box);
  div.classList.add("todoBox");

  return div;
}

function draw(data) {
  todos.innerHTML = "";
  data.forEach((item) => {
    todos.append(addItem(item));
  });
}

if (!localStorage.getItem("todos")) {
  getData(url).then((res) => {
    todoArray = res.map((item) => {
      return {
        ...item,
        id: item.id || Date.now() * Math.random(),
      };
    });
    localStorage.setItem("todos", JSON.stringify(todoArray));
    draw(todoArray);
  });
} else {
  todoArray = JSON.parse(localStorage.getItem("todos"));
  draw(todoArray);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const inputValue = e.target[0].value;
  console.log(inputValue);
  if (inputValue) {
    let newData = {
      id: Date.now(),
      title: inputValue,
      completed: false,
    };
    todoArray.unshift(newData);
    todos.prepend(addItem(newData));
    localStorage.setItem("todos", JSON.stringify(todoArray));
  }
  e.target.reset();
});

removeAll.onclick = () => {
  todos.innerHTML = "";
  todoArray = [];
  localStorage.setItem("todos", JSON.stringify(todoArray));
};
