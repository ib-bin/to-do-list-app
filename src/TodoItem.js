// Import React and useState hook
import React, { useState } from 'react';

// Define the TodoItem component with props from the parent
function TodoItem({ todo, toggleTodo, deleteTodo, editTodo }) {
  // State to track if the current item is in editing mode
  const [isEditing, setIsEditing] = useState(false);

  // State to hold the edited task text
  const [editedTask, setEditedTask] = useState(todo.task);

  // Handle form submission when editing is done
  const handleEditSubmit = (e) => {
    e.preventDefault(); // Prevent page reload
    editTodo(todo.id, editedTask); // Call the parent's editTodo function
    setIsEditing(false); 
  };

  // Handle cancel button click
  const handleCancel = () => {
    setEditedTask(todo.task); // Reset edited text to the original task
    setIsEditing(false); // Exit editing mode
  };

  return (
    // Main container with conditional class if the task is completed
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      
      {/* Checkbox to toggle completed status */}
      <input 
        type="checkbox" 
        checked={todo.completed} 
        onChange={() => toggleTodo(todo.id)} 
      />
      
      {isEditing ? (
        // If editing mode is active, show an input form
        <form onSubmit={handleEditSubmit}>
          <input
            type="text"
            value={editedTask}
            onChange={(e) => setEditedTask(e.target.value)} // Update task text on change
          />
          <button type="submit">Save</button> 
          <button className="btn3" type="button" onClick={handleCancel}>Cancel</button> {/* Cancel editing */}
        </form>
      ) : (
        
        <span onClick={() => setIsEditing(true)}>{todo.task}</span> 
      )}
      
      <div>
        <button 
          className="btn1" 
          onClick={() => setIsEditing(true)} 
        >
          Edit
        </button>

        <button className="btn2" onClick={() => deleteTodo(todo.id)}>Delete</button>
      </div>
    </div>
  );
}

// Export the component to use it elsewhere
export default TodoItem;
