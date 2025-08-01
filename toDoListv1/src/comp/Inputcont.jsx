import React from "react";

function Inputcont({inputVal , writeToDo, addTodo}){


    return(
         <div className = 'input-container'>
        <input type="text" name="" id="" value={inputVal} onChange={writeToDo} />
        <button onClick={addTodo}>+</button>
      </div>
    )
}

export default Inputcont;