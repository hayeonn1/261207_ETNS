// 할 일 데이터는 브라우저 localStorage에 저장됩니다.
const STORAGE_KEY = "todoapp.todos";

const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const emptyMessage = document.getElementById("empty-message");
const summary = document.getElementById("summary");

let todos = loadTodos();

function loadTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function saveTodos() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch (e) {
    alert("브라우저 저장소에 저장하지 못했습니다.");
  }
}

function makeId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function addTodo(text) {
  todos.push({ id: makeId(), text, done: false });
  saveTodos();
  render();
}

function toggleTodo(id) {
  const todo = todos.find((t) => t.id === id);
  if (todo) {
    todo.done = !todo.done;
    saveTodos();
    render();
  }
}

function deleteTodo(id) {
  todos = todos.filter((t) => t.id !== id);
  saveTodos();
  render();
}

function render() {
  list.innerHTML = "";

  for (const todo of todos) {
    const li = document.createElement("li");
    li.className = "todo-item" + (todo.done ? " done" : "");

    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.done;
    checkbox.addEventListener("change", () => toggleTodo(todo.id));

    const span = document.createElement("span");
    span.textContent = todo.text; // textContent로 넣어 HTML 삽입을 막습니다.

    label.append(checkbox, span);

    const del = document.createElement("button");
    del.type = "button";
    del.className = "delete";
    del.textContent = "삭제";
    del.setAttribute("aria-label", `"${todo.text}" 삭제`);
    del.addEventListener("click", () => deleteTodo(todo.id));

    li.append(label, del);
    list.appendChild(li);
  }

  const doneCount = todos.filter((t) => t.done).length;
  emptyMessage.hidden = todos.length > 0;
  summary.textContent = todos.length ? `전체 ${todos.length}개 · 완료 ${doneCount}개` : "";
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  addTodo(text);
  input.value = "";
  input.focus();
});

render();
