const todolist=[];
function showtodo(){
    var todolisthtml='';
    todolist.forEach((todo,index) => {
        const {name,Duedate}=todo;
        
        const html=`<div>${name}</div><div>${Duedate}</div> <button class="delete-but" onclick="
        todolist.splice(${index},1);
        showtodo();
    
        "
       
        >Delete</button>`;
       
        todolisthtml+=html;
    })
    
    document.querySelector('.listing').innerHTML=todolisthtml;
}
document.querySelector('.add').addEventListener('click',()=>{

    const inputElement=document.querySelector('.inpname');
    const name=inputElement.value; 
    const inputElement2=document.querySelector('.inpdate');
    const Duedate=inputElement2.value; 
    todolist.push({name,Duedate});
    console.log(todolist);
    inputElement.value='';
    inputElement2.value='';

    showtodo();
})




