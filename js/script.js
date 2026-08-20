function login(){
let username =
document.getElementById("username").value;
let password =
document.getElementById("password").value;
if(username=="admin" && password=="1234"){


localStorage.setItem("login","true");


window.location="dashboard.html";


}
else{
document.getElementById("msg").innerHTML=
"Invalid Username or Password";
}
}
function checkLogin(){
let login =
localStorage.getItem("login");
if(login!="true"){
window.location="index.html";
}
}
function logout(){
localStorage.removeItem("login");
window.location="index.html";
}
function addRoom(){


let rooms =
JSON.parse(localStorage.getItem("rooms")) || [];



let data={


number:
document.getElementById("roomNo").value,


type:
document.getElementById("roomType").value


};



rooms.push(data);


localStorage.setItem(
"rooms",
JSON.stringify(rooms)
);



displayRooms();


}




function displayRooms(){


let list =
document.getElementById("roomList");



if(!list)return;



let rooms =
JSON.parse(localStorage.getItem("rooms")) || [];



list.innerHTML="";



rooms.forEach((r,index)=>{


list.innerHTML += `

<tr>

<td>${r.number}</td>

<td>${r.type}</td>

<td>

<button onclick="deleteRoom(${index})">

Delete

</button>

</td>

</tr>

`;

});


}




function deleteRoom(index){


let rooms =
JSON.parse(localStorage.getItem("rooms"));



rooms.splice(index,1);



localStorage.setItem(
"rooms",
JSON.stringify(rooms)
);



displayRooms();


}



// CUSTOMER MANAGEMENT


function addCustomer(){


let customers =
JSON.parse(localStorage.getItem("customers")) || [];



let data={


name:
document.getElementById("customerName").value,


phone:
document.getElementById("phone").value


};



customers.push(data);



localStorage.setItem(
"customers",
JSON.stringify(customers)
);



displayCustomers();


}




function displayCustomers(){


let list =
document.getElementById("customerList");



if(!list)return;



let customers =
JSON.parse(localStorage.getItem("customers")) || [];



list.innerHTML="";



customers.forEach(c=>{


list.innerHTML +=`

<tr>

<td>${c.name}</td>

<td>${c.phone}</td>

</tr>

`;

});


}




// BOOKING SYSTEM


function saveBooking(){


let bookings =
JSON.parse(localStorage.getItem("bookings")) || [];



let data={


guest:
document.getElementById("guest").value,


room:
document.getElementById("room").value,


amount:
document.getElementById("amount").value


};



bookings.push(data);



localStorage.setItem(
"bookings",
JSON.stringify(bookings)
);



alert("Room Booked Successfully");


displayBooking();


}




function displayBooking(){


let list =
document.getElementById("bookingList");



if(!list)return;



let bookings =
JSON.parse(localStorage.getItem("bookings")) || [];



list.innerHTML="";



bookings.forEach(b=>{


list.innerHTML +=`

<tr>

<td>${b.guest}</td>

<td>${b.room}</td>

<td>₹${b.amount}</td>

</tr>

`;

});


}




// BILL GENERATION


function generateBill(){


let days =
Number(document.getElementById("days").value);



let price =
Number(document.getElementById("price").value);



let total =
days * price;



document.getElementById("billResult").innerHTML=

"Customer: "
+document.getElementById("billName").value
+"<br>Total Bill: ₹"
+total;


}



// DASHBOARD DATA


function dashboardData(){


let rooms =
JSON.parse(localStorage.getItem("rooms")) || [];


let customers =
JSON.parse(localStorage.getItem("customers")) || [];


let bookings =
JSON.parse(localStorage.getItem("bookings")) || [];



if(document.getElementById("totalRooms"))

document.getElementById("totalRooms").innerHTML =
rooms.length;



if(document.getElementById("totalCustomers"))

document.getElementById("totalCustomers").innerHTML =
customers.length;



if(document.getElementById("totalBookings"))

document.getElementById("totalBookings").innerHTML =
bookings.length;



let income=0;


bookings.forEach(b=>{

income += Number(b.amount);

});



if(document.getElementById("income"))

document.getElementById("income").innerHTML=
"₹"+income;


}