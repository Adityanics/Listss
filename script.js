function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value;

    if (task === "") return;

    let li = document.createElement("li");
    li.innerText = task;

    li.onclick = function () {
        this.remove(); // delete on click
    };

    document.getElementById("taskList").appendChild(li);
    input.value = "";
}