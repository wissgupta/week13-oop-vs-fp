// Functional Programming-based To-Do List Controller

// Function to create a new task
const createTodo = (id, title) => ({
    id,
    title,
    completed: false
  });
  
  // Function to add a task (returns updated state)
  const addTodo = (todos, title, nextId) => ({
    todos: [...todos, createTodo(nextId, title)],
    nextId: nextId + 1
  });
  
  // Function to delete a task
  const deleteTodo = (todos, id) =>
    todos.filter(todo => todo.id !== id);
  
  // Function to toggle completion
  const toggleTodo = (todos, id) =>
    todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
  
  // Initial state
  let todos = [];
  let nextId = 1;
  
  // Add tasks
  ({ todos, nextId } = addTodo(todos, "Learn Functional Programming", nextId));
  ({ todos, nextId } = addTodo(todos, "Write Week 13 case study (FP)", nextId));
  
  // Toggle task completion
  todos = toggleTodo(todos, 1);
  
  // Delete a task
  todos = deleteTodo(todos, 2);
  
  // Display tasks
  console.log("Current Tasks:");
  todos.forEach(todo =>
    console.log(`${todo.id}. ${todo.title} - ${todo.completed ? "✅" : "❌"}`)
  );
  