import { useState, useEffect } from "react";
import './App.css'
import TodoForm from "./composants/TodoForm";
import TodoList from "./composants/TodoList";
function App() {
  const [todos, setTodo] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      return JSON.parse(savedTodos);
    } else {
      return [
        { id: 1, text: 'Apprendre React', completed: true },
        { id: 2, text: 'Créer une To-Do List', completed: false },
        { id: 3, text: 'Acheter du lait', completed: false },
      ];
    }
  });
  
  const[saisie, setSaisie]= useState("")
  const [filter, setFilter] = useState('all');

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') {
      return !todo.completed;
    }
    if (filter === 'completed') {
      return todo.completed;
    }
    return true; // Si filter est 'all', on retourne toutes les tâches
  });

   
  const toggleTodo = (id) => {
    const newTodos = todos.map(todo => (
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
    setTodo(newTodos);
    console.log(newTodos);
  };

  const addTodo = (event) => {
    event.preventDefault(); // <-- Étape 1: Empêche le rechargement
    if (saisie.trim() === '') return; // Ne rien faire si l'input est vide

    // Étape 2: Crée un nouvel objet de tâche
    const newTodo = {
      id: Date.now(), // Un identifiant unique simple
      text: saisie,
      completed: false,
    };
     setTodo([...todos, newTodo]);
     console.log(newTodo);
     console.log(todos);
    
    // Réinitialise le champ de saisie
    setSaisie('');
  };

  const deleteTodo = (id) => {
      const newTodos = todos.filter(todo => todo.id !== id);
      setTodo(newTodos);
  };

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos])

  const editTodo = (id, newText) => {
    const newTodos = todos.map(todo => 
    todo.id === id ? { ...todo, text: newText } : todo
  );
  setTodo(newTodos);
  };
  return (
    <div className="App">
      
      <h1>Ma To-Do List</h1>
      <TodoForm saisie={saisie} setSaisie={setSaisie} addTodo={addTodo}/>
      <TodoList todos={filteredTodos} toggleTodo={toggleTodo} deleteTodo={deleteTodo} editTodo={editTodo}/>
      <div className="filter-buttons">
        <button className="boutt" onClick={() => setFilter('all')}>Toutes les tâches</button>
        <button className="boutt" onClick={() => setFilter('active')}>Tâches actives</button>
        <button className="boutt" onClick={() => setFilter('completed')}>Tâches terminées</button>
      </div>
    </div>
  )
}

export default App;
