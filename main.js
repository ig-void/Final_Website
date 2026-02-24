import {
  addNewTask,
  saveToLocal,
  initUI,
  deleteTask,
  searchTask,
  sortByDate,
  editTaskFun,
} from "./ui.js";

import { editTask } from "./crud.js";

const addBtn = document.querySelector(".add-btn");
const saveBtn = document.querySelector(".save-btn");
const recentTaskDiv = document.querySelector(".recent-tasks");
const searchBtn = document.querySelector(".search-btn");
const searchInput = document.querySelector(".search-input");
const sortBtn = document.querySelector(".sort-btn");
// console.log(recentTaskDiv);

addBtn.addEventListener("click", function (e) {
  e.preventDefault();
  addNewTask();
});
saveBtn.addEventListener("click", function (e) {
  e.preventDefault();
  saveToLocal();
  initUI();
});

window.addEventListener("load", initUI);

recentTaskDiv.addEventListener("click", deleteTask);

searchBtn.addEventListener("click", searchTask);

searchInput.addEventListener("input", searchTask);

sortBtn.addEventListener("click", sortByDate);

recentTaskDiv.addEventListener("click", editTaskFun);
