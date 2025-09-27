document.addEventListener("DOMContentLoaded",()=>{
    let input = document.querySelector("input");
    let inputButton = document.getElementById("inputButton");
    let form = document.querySelector("form")

    inputButton.addEventListener("click",(e)=>{
        listFunc(e)
    })
    let localTodoList = [];

    let listFunc = (e)=>{
        e.preventDefault();
        let todoValue = input.value
        localTodoList.push(todoValue);
        localTodoList = [... new Set(localTodoList)];
        localStorage.setItem("youtubeTodoList",JSON.stringify(localTodoList))
        console.log(localTodoList)
        let divElem = document.createElement("div");
        divElem.classList.add("listItem")
        divElem.innerHTML = `<li>${input.value}</li>
            <button>Delete</button>`;
        form.append(divElem);
    }
})