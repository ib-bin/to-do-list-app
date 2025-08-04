// Import React library
import React from 'react';

// Define the TodoForm component with props passed from parent
function TodoForm({ addTodo, setNewTask, newTask }) {
  
  // Function to handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent default form reload behavior
    
    // Only add the task if it's not empty (ignoring spaces)
    if (newTask.trim()) {
      addTodo(newTask);       
      setNewTask(''); 
    }
  };

  return (
    // Form element with submission handler
    <form onSubmit={handleSubmit}>
      
      {/* Input field for new task */}
      <input
        type="text"
        value={newTask} // Bind input to the newTask state
        onChange={(e) => setNewTask(e.target.value)} // Update state on change
        placeholder="Add a new task"
        aria-label="New task" // (optional) accessibility improvement
      />

      {/* Button to submit the form and add the task */}
      <button type="submit">Add</button>
    </form>
  );
}

// Export the component for use in other files
export default TodoForm;
