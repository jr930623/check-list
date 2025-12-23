document.addEventListener("DOMContentLoaded", () => {
  let notes = JSON.parse(localStorage.getItem("notes")) || [];
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  const searchInput = document.getElementById("search");
  const filterSelect = document.getElementById("filter");

  /* ========= NOTAS ========= */
  const noteTitle = document.getElementById("noteTitle");
  const noteContent = document.getElementById("noteContent");
  const addNoteBtn = document.getElementById("addNote");
  const notesList = document.getElementById("notesList");

  addNoteBtn.onclick = () => {
    if (!noteTitle.value || !noteContent.value) return;
    notes.push({ title: noteTitle.value, content: noteContent.value });
    noteTitle.value = "";
    noteContent.value = "";
    saveNotes();
  };

  function renderNotes() {
    notesList.innerHTML = "";
    const query = searchInput.value.toLowerCase();

    notes.forEach((note, i) => {
      if (
        !note.title.toLowerCase().includes(query) &&
        !note.content.toLowerCase().includes(query)
      )
        return;

      const div = document.createElement("div");
      div.className = "note";
      div.innerHTML = `
        <strong>${note.title}</strong>
        <p>${note.content}</p>
        <div class="note-actions">
          <button data-i="${i}" class="edit-note">Editar</button>
          <button data-i="${i}" class="delete-note">Eliminar</button>
        </div>
      `;
      notesList.appendChild(div);
    });
  }

  notesList.onclick = (e) => {
    const i = e.target.dataset.i;
    if (e.target.classList.contains("delete-note")) {
      notes.splice(i, 1);
      saveNotes();
    }
    if (e.target.classList.contains("edit-note")) editNote(i);
  };

  function editNote(i) {
    const n = notes[i];
    const div = document.createElement("div");
    div.className = "note";
    div.innerHTML = `
      <input value="${n.title}">
      <textarea>${n.content}</textarea>
      <div class="note-actions">
        <button class="save">Guardar</button>
        <button class="cancel">Cancelar</button>
      </div>
    `;
    notesList.replaceChild(div, notesList.children[i]);

    div.querySelector(".save").onclick = () => {
      n.title = div.querySelector("input").value;
      n.content = div.querySelector("textarea").value;
      saveNotes();
    };

    div.querySelector(".cancel").onclick = renderNotes;
  }

  function saveNotes() {
    localStorage.setItem("notes", JSON.stringify(notes));
    renderNotes();
  }

  /* ========= TAREAS ========= */
  const taskInput = document.getElementById("taskInput");
  const addTaskBtn = document.getElementById("addTask");
  const taskList = document.getElementById("taskList");

  addTaskBtn.onclick = () => {
    if (!taskInput.value) return;
    tasks.push({ text: taskInput.value, done: false });
    taskInput.value = "";
    saveTasks();
  };

  function renderTasks() {
    taskList.innerHTML = "";
    const query = searchInput.value.toLowerCase();
    const filter = filterSelect.value;

    tasks.forEach((task, i) => {
      if (!task.text.toLowerCase().includes(query)) return;
      if (filter === "pending" && task.done) return;
      if (filter === "done" && !task.done) return;

      const div = document.createElement("div");
      div.className = `task ${task.done ? "completed" : ""}`;
      div.innerHTML = `
        <span data-i="${i}" class="toggle">${task.text}</span>
        <button data-i="${i}" class="edit-task">Editar</button>
        <button data-i="${i}" class="delete">✕</button>
      `;
      taskList.appendChild(div);
    });
  }

  taskList.onclick = (e) => {
    const i = e.target.dataset.i;
    if (e.target.classList.contains("toggle")) {
      tasks[i].done = !tasks[i].done;
      saveTasks();
    }
    if (e.target.classList.contains("delete")) {
      tasks.splice(i, 1);
      saveTasks();
    }
    if (e.target.classList.contains("edit-task")) editTask(i);
  };

  function editTask(i) {
    const t = tasks[i];
    const div = document.createElement("div");
    div.className = "task";
    div.innerHTML = `
      <input value="${t.text}">
      <button class="save">Guardar</button>
      <button class="delete">Cancelar</button>
    `;
    taskList.replaceChild(div, taskList.children[i]);

    div.querySelector(".save").onclick = () => {
      t.text = div.querySelector("input").value;
      saveTasks();
    };

    div.querySelector(".delete").onclick = renderTasks;
  }

  function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
  }

  searchInput.oninput = () => {
    renderNotes();
    renderTasks();
  };

  filterSelect.onchange = renderTasks;

  renderNotes();
  renderTasks();
});
