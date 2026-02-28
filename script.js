let todos = JSON.parse(localStorage.getItem("todos")) || []
const addTask=document.getElementById("add-btn")
const input=document.getElementById("input")
const todoList=document.getElementById("list")
const clearBtn=document.getElementById("clear-btn")

renderTodos()

addTask.addEventListener("click",handleadd)
clearBtn.addEventListener("click", () => {
    todos = []
    localStorage.setItem("todos", JSON.stringify(todos))
    renderTodos()
})

function handleadd(){
    const text=input.value.trim()
    if(text===""){
        return
    }
    const newtodo={
        id:Date.now(),
        text:text,
        completed:false
    }
    todos.push(newtodo)
    localStorage.setItem("todos", JSON.stringify(todos))
    input.value=""

    renderTodos()
}

function renderTodos(){
    todoList.innerHTML = ""
    todos.forEach(todo => {
        const li=document.createElement("li")
        li.textContent=todo.text

        const completeBtn = document.createElement("button")
        completeBtn.textContent = todo.completed ? "✓" : "○"
        completeBtn.style.marginLeft = "auto" 
        completeBtn.addEventListener("click", () => {
            todo.completed = !todo.completed
            localStorage.setItem("todos", JSON.stringify(todos))
            renderTodos()
        })
        
        if(todo.completed){
            li.style.textDecoration="line-through"
            li.style.opacity="0.5"
        }

        const editBtn = document.createElement("button")
editBtn.textContent = "✎"
editBtn.style.marginLeft = "2px"

editBtn.addEventListener("click", () => {
    const updatedText = prompt("Edit your task:", todo.text)

    if (updatedText === null) return   

    const trimmedText = updatedText.trim()

    if (trimmedText === "") {
        alert("Task cannot be empty!")
        return
    }

    todo.text = trimmedText
    localStorage.setItem("todos", JSON.stringify(todos))
    renderTodos()
}) 

        const deleteBtn = document.createElement("button")
        deleteBtn.textContent="x"
        deleteBtn.style.marginLeft = "2px" 
        deleteBtn.addEventListener("click", () => {
            todos = todos.filter(t => t.id !== todo.id)
            localStorage.setItem("todos", JSON.stringify(todos))
            renderTodos()
        })

        li.appendChild(completeBtn)
        li.appendChild(editBtn)
        li.appendChild(deleteBtn)
        todoList.appendChild(li) 
    })
}
