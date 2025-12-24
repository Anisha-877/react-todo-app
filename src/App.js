import './App.css';
import {Container} from 'react-bootstrap';
import { useState } from 'react';
//import { ToastContainer ,toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
function App() {
  let [toDoList,setToDoList]=useState([]);
  let saveToDoLidt=(event)=>{//event->submit, target->form , toname=input name
    let toname=event.target.toname.value;
    if(!toDoList.includes(toname)){
      let finalToDoList=[...toDoList,toname];
      setToDoList(finalToDoList)


    }else{
        alert("ToDo Name Already Exists!..")
    }
    event.preventDefault();

  }
  let list =toDoList.map((value,idx)=>{
      return(
        <ToDoListItem value={value} key={idx} indexNumber={idx} toDoList={toDoList} setToDoList={setToDoList} />
      );
  })
   return (
    <div className="App">
      <Container fluid>
        <Container>
      <h1>ToDo List</h1>
      <form onSubmit={saveToDoLidt}>
        <input type='text' placeholder='Add Your Tasks' name='toname'/><button className="btn btn-primary" type="submit" value="Submit">Save</button>
      </form>
      <div className='toDoListDiv'>
      <ul>
        {list}
      </ul>
      </div>
      </Container>
      </Container>
    </div>
  );
}

export default App;
function ToDoListItem({value,indexNumber,toDoList,setToDoList}){
  let [sts,setSts]=useState(false);
  let deleteRow=()=>{
    let finalList=toDoList.filter((v,i)=>i!==indexNumber);
    setToDoList(finalList);
  }
  let checkStatus=()=>{
    setSts(!sts);
  }
  return(
     <li  className={(sts)? 'textDecor' : ''}onClick={checkStatus}>{indexNumber+1+"."} {value} <span onClick={deleteRow}>&times;</span></li>
  );
}
