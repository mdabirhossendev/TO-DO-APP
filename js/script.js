let inputBox = document.querySelector(".inputBox");
let submitBtn = document.querySelector(".submitBtn");
let inputList = document.querySelector(".inputList");

submitBtn.addEventListener("click", task)

inputBox.addEventListener("keydown", (event) => {
    // console.log(inputBox.value)
    if(event.key === "Enter"){
        task()
    }    
}
)


function task() {

    let text = inputBox.value
    // console.log(text)
    inputBox.value = ""

    if (text === "") {
        alert("Please Input Your Type ")
        return
    }

    const li = document.createElement("li")
    // console.log(li)

    li.innerHTML = `
        <span>${text}</span>
        <div class="btnEiditng">
        <button class="edit">Edit</button>
        <button class="delete">Delete</button>
        </div>
    `
    inputList.appendChild(li)


    li.querySelector(".edit").addEventListener("click", () => {
        const updatedTodo = prompt("Update This", li.querySelector("span").textContent)

        if (updatedTodo !== "") {
            li.querySelector("span").textContent = updatedTodo
        }

    })


    li.querySelector(".delete").addEventListener("click", () => {
        li.remove()

    })


}

