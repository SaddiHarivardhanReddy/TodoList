let arr=[
    "need to complete assignment @ 10pm",
    "interview @ 1pm",
]
function dispaly(){


    let trs="";


    for(let i in arr){
        trs+=`
             <tr>
                <td>${arr[i]}</td>
  <td>
                    <button onclick="deleteTask(${i});">Delete</button>
                </td>
                <td>
                    <button onclick="editTask(${i});">Edit</button>
                </td>
            </tr>
        `
    }
    let table=`
        <table border="1px" class="table">
            ${trs}
        </table>
   
    `
    console.log(table);
    let refElem=document.getElementById("ref");
    refElem.innerHTML=table;
   
}
dispaly();




function deleteTask(index){
    let res=confirm("want to delete???");
    if(res==false){
        return;
    }
    arr.splice(index,1);
    dispaly();
}


function editTask(index){
    let enteredTask=prompt("enter task");
    if (enteredTask.trim() == "") {
        alert("please enter task");
        return;
    }
    arr[index]=enteredTask;
    dispaly();
}


function addTask(){
    let textBoxElem=document.getElementById("textBox");
    let enteredTask=textBoxElem.value;
    if(enteredTask.trim()==""){
        alert("please enter task");
        return;
    }
    arr.push(enteredTask);
    dispaly();
    alert("added!!!");
}
