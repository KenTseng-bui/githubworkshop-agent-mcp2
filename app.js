// 待辦事項儲存用的 localStorage 鍵值
const STORAGE_KEY = "todo-list-items";

// 取得頁面上的互動元件
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const emptyState = document.getElementById("empty-state");
const remainingCount = document.getElementById("remaining-count");

// 從瀏覽器讀取已儲存的待辦事項
function loadTodos() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    return [];
  }

  try {
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(
      (todo) =>
        todo &&
        typeof todo.id === "string" &&
        typeof todo.text === "string" &&
        typeof todo.completed === "boolean"
    );
  } catch (error) {
    console.warn("讀取待辦事項失敗，將以空清單開始。", error);
    return [];
  }
}

let todos = loadTodos();

// 將目前的待辦事項寫入瀏覽器
function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

// 依照目前資料更新清單、空狀態與未完成數量
function renderTodos() {
  list.replaceChildren();

  todos.forEach((todo) => {
    const item = document.createElement("li");
    item.className = todo.completed ? "todo-item completed" : "todo-item";
    item.dataset.id = todo.id;

    const checkbox = document.createElement("input");
    checkbox.className = "todo-checkbox";
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.setAttribute("aria-label", `標記「${todo.text}」為完成`);

    const text = document.createElement("span");
    text.className = "todo-text";
    text.textContent = todo.text;

    const deleteButton = document.createElement("button");
    deleteButton.className = "btn-delete";
    deleteButton.type = "button";
    deleteButton.textContent = "刪除";
    deleteButton.setAttribute("aria-label", `刪除「${todo.text}」`);

    item.append(checkbox, text, deleteButton);
    list.append(item);
  });

  emptyState.hidden = todos.length !== 0;
  const remaining = todos.filter((todo) => !todo.completed).length;
  remainingCount.textContent = `未完成:${remaining} 項`;
}

// 表單送出時新增一筆待辦事項
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (!text) {
    return;
  }

  todos.push({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    text,
    completed: false,
  });

  saveTodos();
  renderTodos();
  input.value = "";
  input.focus();
});

// 使用事件委派處理勾選與刪除
list.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) {
    return;
  }

  const item = target.closest(".todo-item");
  if (!item) {
    return;
  }

  const { id } = item.dataset;
  if (!id) {
    return;
  }

  if (target.matches(".btn-delete")) {
    todos = todos.filter((todo) => todo.id !== id);
    saveTodos();
    renderTodos();
  } else if (target.matches(".todo-checkbox")) {
    const checkbox = target;
    if (!(checkbox instanceof HTMLInputElement)) {
      return;
    }

    todos = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: checkbox.checked } : todo
    );
    saveTodos();
    renderTodos();
  }
});

// 頁面載入後顯示已儲存的待辦事項
renderTodos();
