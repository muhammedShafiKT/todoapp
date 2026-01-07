import { useEffect, useRef, useState } from "react"

function Todolist(){

const[task,settask]=useState("")
const[todos,settodos]=useState([])
const[id,setid]=useState(null)
const myref = useRef(null)


function readdata(e){
settask(e.target.value)

}
function addoredittasktodo(){
    if(!task.trim())return

    if(id!==null){
        settodos(prev=>
            prev.map(todo=> 
                id==todo.id ? {...todo, text : task} : todo))
        setid(null)
        settask("")
    }else{
   settodos(t=>[...t,{id : Date.now(),text : task}])
    settask("")
     }
}

function deletetask (id){
    settodos(prev=>prev.filter(todo=>todo.id!==id))
}

useEffect(()=>{
    myref.current.focus()
    myref.current.style.backgroundColor="red"
})

function edittasks(todo){
settask(todo.text)
setid(todo.id)
}
return(
    
    <div style={{backgroundColor : "yellow", height : "auto", width : "50vw"  , display : "flex",justifyContent : "center" ,marginLeft:"25vw",borderRadius:"50px"}}> 
    <div style={{}}>
        <h2>hiiii iam todo</h2>
        <input type="text " placeholder="enter your task" value={task} ref={myref} onChange={readdata}  />
        <button onClick={addoredittasktodo}>{id==null?"ADD":"UPDATE"}</button>

        <ol>
            {todos.map(todo=>
                <li style={{backgroundColor : "blue", width : "400px" , display:"flex", justifyContent:"space-between",alignItems:"center", borderRadius:"20px",color:"white",margin:"10px"}} key={todo.id }> 
                <div style={{marginLeft:"30px", }}>{todo.text}</div>
                <div>
             <button onClick={()=>edittasks(todo)}>edit</button>
             <button onClick={()=>deletetask(todo.id)}>delete</button>
             </div>
                </li>
            )}
        </ol>
        </div>
    </div>
)

}
export  default Todolist