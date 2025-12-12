const TaskManager = (() => {
 
    let tasks = [];
    let idCounter = 1;
 
    function addTask(name) {
        const newTask = {
            id: idCounter++,
            title: name,
            completed: false
        };
        tasks.push(newTask);
        return newTask;
    }
 
    function removeTask(id) {
        tasks = tasks.filter(task => task.id !== id);
        return tasks;
    }
 
    function searchTask(keyword) {
        return tasks.filter(task =>
            task.title.toLowerCase().includes(keyword.toLowerCase())
        );
    }
 
   
    function countCompletedTasks() {
        return tasks.reduce((count, task) =>
            task.completed ? count + 1 : count
        , 0);
    }
 
   
    function completeTask(id) {
        tasks = tasks.map(task =>
            task.id === id ? { ...task, completed: true } : task
        );
    }
 
   
    return {
        addTask,
        removeTask,
        searchTask,
        countCompletedTasks,
        completeTask,
        getTasks: () => tasks
    };
 
})();
TaskManager.addTask("Learn JS");
TaskManager.addTask("Practice Array Methods");
TaskManager.addTask("Build a Project");
 
TaskManager.completeTask(1);
 
console.log("All Tasks:", TaskManager.getTasks());
 
console.log("Search 'learn':", TaskManager.searchTask("learn"));
 
console.log("Completed Count:", TaskManager.countCompletedTasks());
 
TaskManager.removeTask(2);
 
console.log("After Removing Task 2:", TaskManager.getTasks());
 
 