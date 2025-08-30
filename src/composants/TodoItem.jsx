import { useState } from 'react';
import React from 'react';
import './TodoItem.css'; 
const TodoItem = ({ todo, toggleTodo, deleteTodo, editTodo }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [newText, setNewText] = useState(todo.text);
    const todoTextClass = `todo-text ${todo.completed ? 'completed-text' : ''}`;
    const handleEdit = () => {
        setIsEditing(true);
    };

    const handleSave = () => {
        // Si le texte est vide, on annule l'édition
        if (newText.trim() === '') {
        setIsEditing(false);
        return;
        }
        editTodo(todo.id, newText);
        setIsEditing(false);
};

    if (isEditing) {
    return (
      <li className="todo-item">
        <input
          type="text"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          onBlur={handleSave} // onBlur se déclenche quand le champ perd le focus
        />
        <button onClick={handleSave}>Enregistrer</button>
      </li>
    );
    }

  return (
    <li className="todo-item">
      <span onClick={() => toggleTodo(todo.id)} className={todoTextClass}>
        {todo.text}
      </span>
      <button onClick={() => deleteTodo(todo.id)}>Supprimer</button>
      <button onClick={handleEdit}>Modifier</button>
    </li>
  );
}
 
export default TodoItem;