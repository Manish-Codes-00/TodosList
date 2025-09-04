import './App.css';
import Navbar from './Components/Navbar';
import Todos from './Components/Todos';
import Footer from './Components/Footer';
import AddTodo from './Components/AddTodo';
import {useEffect, useState} from 'react';
import About from './Components/About';
import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";

function App() {
let initTodo;
if (localStorage.getItem("todos")===null) {
  initTodo=[];
}else{
  initTodo=JSON.parse(localStorage.getItem("todos"));
  
}
const [todos, setTodos] = useState(initTodo); 
  const onDelete=(todo)=>{
    console.log("i am ondelete todo", todo);
    setTodos(todos.filter((e)=>{
      return e!==todo;
    }));
    localStorage.getItem("todos");
  }

  const addTodo=(title,desc)=>{
    console.log("I am adding this todo", title, desc);
    let Sno;
    {todos.length === 0 ?
    Sno=1
    : Sno=todos[todos.length-1].Sno+1
    }
    const myTodo={
      Sno: Sno,
      title: title,
      desc: desc,
    };
    setTodos([...todos,myTodo]);
    console.log(myTodo);
  }
    useEffect(()=>{
      localStorage.setItem("todos", JSON.stringify(todos));
    }, [todos])
  return (
    <>
    <Router>
      <div className="app-container">
    <Navbar title="My Todos List"/>
    <div className='main-content container'>
       <Routes>
          <Route exact path="/" element={
            <>
            <AddTodo addTodo={addTodo}/>
            <Todos todos={todos} onDelete={onDelete}/>
            </>
            }/>
          <Route exact path="/about" element={<About/>}/>  
      </Routes>
      </div>
     <Footer/>
    </div>
    </Router>
    </>
  )
}

export default App;