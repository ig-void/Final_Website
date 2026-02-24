import { getAllTasks, delTask, editTask } from "./crud.js";
import { saveTask } from "./storage.js";

const recentTaskDiv = document.querySelector(".recent-tasks");
const searchInput = document.querySelector(".search-input");
const pagination = document.querySelector(".pagination");
const ascSort = document.getElementById("asc");
const dscSort = document.getElementById("dsc");

const newTask = document.querySelector(".new-task");
const overlay = document.querySelector(".overlay");
const editTaskDiv = document.querySelector(".edit-task");

let tasksData = [];
const rowPerPage = 3;
let currPage = 1;
let startRow = currPage - 1;
let endRow = startRow + rowPerPage;

let sortType = "dsc";

export const initUI = () => {
  tasksData = getAllTasks();
  displayTasks();
  displayPages();
};

export const displayTasks = () => {
  recentTaskDiv.textContent = "";
  tasksData.slice(startRow, endRow).forEach((task, i) => {
    const html = ` <div id="task-${i + 1}" class="task flex flex-col p-4 bg-white rounded-2xl w-11/12">
          <h3 class="font-semibold text-2xl data">${task.taskName}</h3>
          <p class="text-xl data">${task.taskDate}</p>
          <p class="text-xl data">${task.taskDescription}</p>
          <div class="flex gap-5 crud-btn text-2xl w-fit mx-auto">
            <i id="edit-btn" class="ri-edit-line edit-btn"></i>
            <i id="del-btn" class="ri-delete-bin-line del-btn"></i>
          </div>
        </div>`;

    recentTaskDiv.insertAdjacentHTML("beforeend", html);
  });
};

export const addNewTask = () => {
  newTask.classList.remove("hidden");
  overlay.classList.remove("hidden");
  const [taskName, taskDate, taskDescription] =
    newTask.querySelectorAll(".input");

  let task = {
    taskName: taskName.value,
    taskDate: taskDate.value,
    taskDescription: taskDescription.value,
  };
  return task;
};

const hideOverlay = () => {
  newTask.classList.add("hidden");
  editTaskDiv.classList.add("hidden");
  overlay.classList.add("hidden");
};
overlay.addEventListener("click", hideOverlay);

export const saveToLocal = function () {
  tasksData.push(addNewTask());
  saveTask(tasksData);
  hideOverlay();
};

export const deleteTask = (e) => {
  if (e.target.id === "del-btn") {
    const target = e.target;
    const index = target.closest(".task").id.slice(-1);
    delTask(index - 1);
    initUI();
  }
};

export const searchTask = () => {
  const taskToSearch = searchInput.value;
  const tasks = getAllTasks();
  tasksData = tasks.filter((t) => {
    return t.taskName.toLowerCase().includes(taskToSearch.toLowerCase());
  });
  displayTasks();
  displayPages();
};

export const displayPages = () => {
  pagination.textContent = "";
  const noOfPages = Math.ceil(tasksData.length / rowPerPage);

  for (let i = 1; i <= noOfPages; i++) {
    const pageBtn = `<button id="page-btn-${i}" class="size-9 page-btn rounded-md p-2 border border-green-500  cursor-pointer">${i}</button>`;
    pagination.insertAdjacentHTML("beforeend", pageBtn);
  }
  document
    .getElementById(`page-btn-${currPage}`)
    ?.classList.add("bg-green-500");
  document.querySelectorAll(".page-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();

      currPage = e.target.id.slice(-1);

      startRow = (currPage - 1) * rowPerPage;

      endRow = startRow + rowPerPage;

      initUI();
    });
  });
};

export const sortByDate = (e) => {
  sortType = "dsc" ? "asc" : "dsc";

  if (e.target.id === "asc") {
    tasksData.sort((a, b) => {
      let d1 = new Date(a.taskDate);
      let d2 = new Date(b.taskDate);
      return d1 - d2;
    });
    ascSort.classList.add("hidden");
    dscSort.classList.remove("hidden");
  } else {
    tasksData.sort((b, a) => {
      let d1 = new Date(a.taskDate);
      let d2 = new Date(b.taskDate);
      return d1 - d2;
    });
    ascSort.classList.remove("hidden");
    dscSort.classList.add("hidden");
  }
  currPage = 1;
  displayTasks();
};

export const editTaskFun = (e) => {
  if (e.target.id === "edit-btn") {
    overlay.classList.remove("hidden");
    editTaskDiv.classList.remove("hidden");
    const index = e.target.closest(".task").id.slice(-1);
    const taskDiv = e.target.closest(".task");
    // const [newutaskName, newutaskDate, newutaskDescription] =
    //   editTaskDiv.querySelectorAll(".input");
    // let taskNameVal = newutaskName.value;
    // let taskDateVal = newutaskDate.value;
    // let taskDescriptionVal = newutaskDescription.value;

    const task = getAllTasks()[index - 1];
    const { taskName, taskDate, taskDescription } = task;
    const [utaskName, utaskDate, utaskDescription] =
      editTaskDiv.querySelectorAll(".input");
    utaskName.value = taskName;
    utaskDate.value = taskDate;
    utaskDescription.value = taskDescription;

    document
      .querySelector(".edit-save-btn")
      .addEventListener("click", function (e) {
        editTask(index - 1, {
          taskName: utaskName.value,
          taskDate: utaskDate.value,
          taskDescription: utaskDescription.value,
        });
        hideOverlay();
        initUI();
      });
  }
};
