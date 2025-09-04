import Todo from './Todo'
export default function Todos(props) {
  return (
    <div className="container">
      <h3 className="text-center my-3">Todos List</h3>
      {props.todos.length===0? "No todos to display":
      props.todos 
      .filter((todo) => todo && todo.title) 
      .map((todo,index)=>(
      <Todo key={todo.Sno || index} todo={todo} onDelete={props.onDelete}/>
      ))
  }
  </div>
  )
}