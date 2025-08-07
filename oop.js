// OOP-based To-Do List Controller

// Class for a single to-do item
class TodoItem {
    constructor(id, title) {
      this.id = id;
      this.title = title;
      this.completed = false;
    }
  
    toggleComplete() {
      this.completed = !this.completed;
    }
  }
  
  // Class to manage the to-do list
  class TodoList {
    constructor() {
      this.items = [];
      this.nextId = 1;
    }
  
    addTodo(title) {
      const newItem = new TodoItem(this.nextId++, title);
      this.items.push(newItem);
      console.log(`Added: "${title}"`);
    }
  
    deleteTodo(id) {
      this.items = this.items.filter(item => item.id !== id);
      console.log(`Deleted task with ID: ${id}`);
    }
  
    toggleTodo(id) {
      const item = this.items.find(item => item.id === id);
      if (item) {
        item.toggleComplete();
        console.log(`Toggled task "${item.title}" to ${item.completed ? 'Complete' : 'Incomplete'}`);
      }
    }
  
    listTodos() {
      console.log("Current Tasks:");
      this.items.forEach(item =>
        console.log(`${item.id}. ${item.title} - ${item.completed ? "✅" : "❌"}`)
      );
    }
  }
  
  // Sample usage
  const myList = new TodoList();
  myList.addTodo("Learn JavaScript OOP");
  myList.addTodo("Write Week 13 case study");
  myList.toggleTodo(1);
  myList.deleteTodo(2);
  myList.listTodos();
  