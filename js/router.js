const app =
document.getElementById("app");

function render(){

const route =
location.hash || "#dashboard";

switch(route){

case "#dashboard":

app.innerHTML =
dashboardPage();

break;

case "#courses":

app.innerHTML =
coursesPage();

break;

case "#about":

app.innerHTML =
aboutPage();

break;

default:

app.innerHTML =
dashboardPage();

}

}

window.addEventListener(
"hashchange",
render
);

window.addEventListener(
"load",
render
);