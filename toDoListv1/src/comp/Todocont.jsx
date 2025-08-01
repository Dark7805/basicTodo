import React from "react";
import Todo from "./Todo";

function Todocont({ todos, delTodo }) {
    return (
        <div className="task-container">
            {todos.map((todo, index) => {
                return (
                    <Todo 
                        key={index} 
                        todo={todo} 
                        index={index} 
                        delTodo={delTodo} 
                    />
                )
            })}
        </div>
    )
}

export default Todocont;