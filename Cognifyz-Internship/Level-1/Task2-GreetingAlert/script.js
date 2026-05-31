let currentHour = new Date().getHours();

if(currentHour < 12){

    alert("Good Morning!");

}

else if(currentHour < 18){

    alert("Good Afternoon!");

}

else{

    alert("Good Evening!");

}