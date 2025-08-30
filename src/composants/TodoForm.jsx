import React from "react";

const TodoForm = ({ saisie, setSaisie, addTodo }) => {
    const handleInputChange = (event) => {
    setSaisie(event.target.value);
  }
    return ( 
    
        <form onSubmit={addTodo} className="search-form">
            <input type="text" value={saisie} onChange={handleInputChange}/>
            <button type="submit" className="search-button">Envoyer</button>
        </form>
    
     );
}
 
export default TodoForm;