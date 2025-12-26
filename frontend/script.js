function addRoom() {
    let room = document.getElementById("roomNumber").value;
    if (room === "") return alert("Enter room number");

    let li = document.createElement("li");
    li.textContent = "Room " + room + " available";
    document.getElementById("roomList").appendChild(li);

    document.getElementById("roomNumber").value = "";
}

function addTenant() {
    let name = document.getElementById("tenantName").value;
    let room = document.getElementById("tenantRoom").value;

    if (name === "" || room === "") return alert("Fill all fields");

    let li = document.createElement("li");
    li.textContent = name + " → Room " + room;
    document.getElementById("tenantList").appendChild(li);

    document.getElementById("tenantName").value = "";
    document.getElementById("tenantRoom").value = "";
}

function payRent() {
    let name = document.getElementById("rentTenant").value;
    let amount = document.getElementById("rentAmount").value;

    if (name === "" || amount === "") return alert("Fill all fields");

    let li = document.createElement("li");
    li.textContent = name + " paid ₹" + amount;
    document.getElementById("rentList").appendChild(li);

    document.getElementById("rentTenant").value = "";
    document.getElementById("rentAmount").value = "";
}

function addComplaint() {
    let complaint = document.getElementById("complaintText").value;
    if (complaint === "") return alert("Enter complaint");

    let li = document.createElement("li");
    li.textContent = complaint;
    document.getElementById("complaintList").appendChild(li);

    document.getElementById("complaintText").value = "";
}