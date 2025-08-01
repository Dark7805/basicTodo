import { useState } from 'react'
import Inputcont from './comp/inputcont'
import Todocont from './comp/todocont'
import './App.css'

function App() {

  const [inputVal , setInputVal]= useState('');

  const [todos, setTodos] = useState([])
  function writeToDo(e){
    setInputVal(e.target.value);
  }

  function  addTodo(){
    if(inputVal!= ''){
      setTodos((prevTodos) => [...prevTodos,inputVal])
      setInputVal('')
    }
  }

  function delTodo(todoIndex){
    setTodos((prevTodos)=>{
     return prevTodos.filter((prevTodos, prevTodosIndex)=>{
        return prevTodosIndex != todoIndex
      })
    })
  }

console.log(todos)
  return (
    <>
     <main>
      <h1>To Do List</h1>
     <Inputcont inputVal={inputVal} writeToDo = {writeToDo} addTodo={addTodo} />
     <Todocont todos={todos}  delTodo={delTodo}/>
     </main>

    </>
  )
}

export default App
