export const saveTask = (tasks) => {
  localStorage.setItem("TODOData", JSON.stringify(tasks)); // TO give full array of tasks
  // alert("Task addes succefully");
};

export const getTask = () => {
  return JSON.parse(localStorage.getItem("TODOData")) || [];
};
