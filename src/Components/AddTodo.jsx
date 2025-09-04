import React from 'react'
import { useState } from 'react'

const AddTodo = (props) => {
  const [title,setTitle]=useState("");
  const [desc,setDesc]=useState("");
  const submit=(e)=>{
    e.preventDefault();
    if(!title){
      alert('Title cannot be empty');
    }
    else if(!desc){
      alert('Descryption cannot be empty');
    }
    else{
      props.addTodo(title,desc);
      setTitle="";
      setDesc="";
    }
  }
  return (
    <div className='container my-3'>
        <h3 className='text-center'>Add a Todo</h3>
<form onSubmit={submit}>
  <div className="mb-3">
    <label htmlFor="title" className="form-label">Todo Title</label>
    <input type="text" value={title} onChange={(e)=>{setTitle(e.target.value)}} className="form-control" id="title" />
    </div>
  <div className="mb-3">
    <label htmlFor="desc" className="form-label">Todo Descryption</label>
    <input type="text" value={desc} onChange={(e)=>{setDesc(e.target.value)}} className="form-control" id="desc" />
  </div>
  <button type="submit" className="btn btn-success btn-sm">ADD</button>
</form>
</div>
  )
}

export default AddTodo
