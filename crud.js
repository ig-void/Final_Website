import { getTask, saveTask } from "./storage.js";

let tasks = getTask();

export const getAllTasks = () => tasks;

export const addTask = (task) => {
  tasks.push(task);
  saveTask(tasks);
};

export const editTask = (index, task) => {
  tasks[index] = task;
  saveTask(tasks);
};

export const delTask = (index) => {
  tasks.splice(index, 1);
  saveTask(tasks);
};
