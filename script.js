
function addStudent() {

    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;

    if (name === "" || roll === "") {
        alert("Please enter all details");
        return;
    }

    let list = document.getElementById("studentList");

    let li = document.createElement("li");

    li.innerHTML = name + " - " + roll;

    let deleteBtn = document.createElement("button");

    deleteBtn.innerText = "Delete";

    deleteBtn.onclick = function() {
        li.remove();
    };

    li.appendChild(deleteBtn);

    list.appendChild(li);

    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
}
