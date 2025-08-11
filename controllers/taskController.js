const fs = require("fs");
const path =  require("path");
const filepath = path.join(__dirname , "../data/tasks.json");

function readTasks(){
  const data  = fs.readFileSync(filepath);
  return JSON.parse(data);
}
function writeTasks(tasks){
  fs.writeFileSync(filepath, JSON.stringify(tasks, null, 2));
}
exports.getTask = (req, res) => {
  try{
    const tasks = readTasks();
    const { status } = req.query;

    const filtered = status ?  tasks.filter(t => t.status === status) : tasks;
    res.status(200).json(filtered);
  }
  catch(err)
  {
     res.status(500).json({ error: "Failed to load tasks" });
  }
}
exports.addTask = (req, res) => {
  try{
    const tasks = readTasks();
    const {title, status} =  req.body;
    if(title == "" )
    {
      return res.status(400).json({ error: "Title is required" });
    }
    const newTask = {
      id: Date.now().toString(),
      title,
      status : status || "pending",
      createdAt: new Date().toISOString(),
    }
    tasks.push(newTask);
    writeTasks(tasks);
    res.status(201).json(newTask);
  }
  catch(err)
  {
     res.status(500).json({ error: "Failed to add task" });
  }
}
exports.updateTask = (req, res) => {
  try{
    const tasks = readTasks();
    const { id } = req.params;
    const {title , status} = req.body;
    const index = tasks.findIndex(t => t.id === id);
    if(index === - 1)
    {
      return res.status(404).json({ error: "Task not found" });
    }
   if (title !== undefined) {
      tasks[index].title = title;
  }
  if (status !== undefined) {
      tasks[index].status = status;
  }
    writeTasks(tasks);
    res.status(200).json(tasks[index]);
  }
  catch(err)
  {
    res.status(500).json({ error: "Failed to update task" });
  }
} 
exports.deleteTask = (req, res) => {
  try{
    const tasks = readTasks();
    const { id } = req.params;

     const index = tasks.findIndex(t => t.id === id);
     if(index === -1)
    {
      return res.status(404).json({ error: "Task not found" });
    }
    const deleted = tasks.splice(index, 1);
    writeTasks(tasks);
    res.status(200).json(deleted[0]);

  }
  catch(err)
  {
    res.status(500).json({ error: "Failed to delete task" });
  }
}