import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
// import { getAuth, createUserWithEmailAndPassword,signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { getDatabase, ref, set, onChildAdded, remove } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-analytics.js";
const firebaseConfig = {
  apiKey: "AIzaSyCXAMcza7TxWeb5Em7rYV-ZDCqW0kNpsbA",
  authDomain: "fir-online-17322.firebaseapp.com",
  projectId: "fir-online-17322",
  storageBucket: "fir-online-17322.appspot.com", 
  messagingSenderId: "677510212950",
  appId: "1:677510212950:web:a9eff5d96201056cc4faf7",
  measurementId: "G-C6D8M7TBCT"
};
var todoArray=[];
const app = initializeApp(firebaseConfig);
// const auth = getAuth(app);
const db = getDatabase(app);
getAnalytics(app);

// --------------------------------

// create reference for data send to db.

var todoListRef = ref(db,"todoListDb");

// --end varriable
// data ka mtlab hai todoListRef sy jo data save huga wo data ma ay ga.
onChildAdded(todoListRef, (data)=>{
  // jo data  database sy ay ga wo todo ma save huga
  var todo = data.val();  
  todoArray.push(todo);      
  var CreatetrElement = document.createElement('tr');
  // ISt td data
  var IsttdElement = document.createElement('td');
  IsttdElement.textContent = todo.val;
  CreatetrElement.appendChild(IsttdElement);

//  2nd TD: Edit Button
    var tdEdit = document.createElement('td');
    var editBtn = document.createElement('button');
    var text_content_edit = document.createTextNode('Edit');
    // editBtn.setAttribute('onclick', 'editbtn(this)');
    editBtn.onclick = () => Editbuttonn(todo.id,CreatetrElement);
    editBtn.setAttribute('class','data-mdb-button-init data-mdb-ripple-init btn btn-success');
    editBtn.appendChild(text_content_edit);
    tdEdit.appendChild(editBtn);
    CreatetrElement.appendChild(tdEdit);
  
    // 3rd TD Delete Button
    var tdDelete = document.createElement('td');
    var deleteBtn = document.createElement('button');
    var deleteBtn_Text = document.createTextNode('Delete');
    deleteBtn.setAttribute('onclick', 'deletebtn(this)');
    deleteBtn.setAttribute('data-id', data.key);
    deleteBtn.setAttribute('class','data-mdb-button-init data-mdb-ripple-init btn btn-danger');
    deleteBtn.appendChild(deleteBtn_Text);
    tdDelete.appendChild(deleteBtn);
    CreatetrElement.appendChild(tdDelete);
    // get id jahan pay hmnay data show krwana hai
    var table_body=document.getElementById('table_body');
    table_body.appendChild(CreatetrElement); 
});

// add data to firsebase database
window.addTodo = ()=>{
  var todo_item = document.getElementById('todo-item');
  if(!todo_item.value.trim()){
    alert("enter todo");
    return
  }
  var id = Date.now().toString();
  var obj = {
    val : todo_item.value,
    id : id,
  }  
  set(ref(db,`todoListDb/${id}`),obj);
  todo_item.value="";
}
// clear All data from database
  window.clearButton = () =>{
  document.getElementById('table_body').innerHTML = "";
  remove(ref(db,`todoListDb`));
}    
// delete single todo from database
  window.deletebtn = (btnElement) => {
  // gets the <tr>
    var row = btnElement.parentElement.parentElement; 
    console.log(row);
    var todoId = row.querySelector('[data-id]')?.getAttribute("data-id");
    console.log(todoId)
    if (confirm("Are you sure you want to delete this todo?")) {
        remove(ref(db, `todoListDb/${todoId}`))
            .then(() => {
              // UI se delete kr do.
                row.remove(); 
            })
            .catch((error) => {
                console.error("Error deleting todo:", error);
            });
    }
}

// Edit Signle Todo from database
window.Editbuttonn = (id,trElement)=>{
  // Pehla <td> jisme todo text hai
  var firstTd = trElement.querySelector("td");
  if (!firstTd) {
    console.error("No <td> found inside <tr>");
    return;
  }
  var currentValue = firstTd.textContent;
  var updated_value = prompt("Enter new todo", currentValue);

  if (updated_value && updated_value.trim() !== "") {
    // DOM Update
    firstTd.textContent = updated_value;
    // Firebase Update
   var obj = {
    val : updated_value,
    id : id,
   }
   set(ref(db,`todoListDb/${id}`),obj);
};
}

// search todo from UI

window.findItem = () => {
  var input_item = document.getElementById('find-item');
  var find_item =input_item.value.trim().toLowerCase();

  // Check if todoArray is not empty

  if (!find_item.trim()) {
    alert("Please enter the todo");
    return;
  }

  // Search if any item matches

  var  found = todoArray.some(todo => 
    todo.val.toLowerCase().includes(find_item)
  )
  if (found) {
    alert(find_item +" is available.");
  } else {
    alert("Item is NOT available.");
  }
  input_item.value="";
}

// End Todo Application