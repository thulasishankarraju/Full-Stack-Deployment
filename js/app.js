let courses =
JSON.parse(localStorage.getItem("courses"))
|| [];

function saveCourses(){

localStorage.setItem(
"courses",
JSON.stringify(courses)
);

}

function dashboardPage(){

return `
<div class="card">
<h2>Dashboard</h2>
<p>Total Courses: ${courses.length}</p>
</div>
`;
}

function coursesPage(){

let html = `

<div class="card">

<h2>Course Management</h2>

<input
type="text"
id="courseInput"
placeholder="Course Name">

<button onclick="addCourse()">
Add Course
</button>

</div>
`;

courses.forEach(course => {

html += `

<div class="card">

<h3>${course.name}</h3>

<button
onclick="editCourse(${course.id})">

Edit

</button>

<button
onclick="deleteCourse(${course.id})">

Delete

</button>

</div>
`;

});

return html;

}

function aboutPage(){

return `
<div class="card">
<h2>About</h2>
<p>
Student Course Management Portal
built using HTML, CSS and JavaScript.
</p>
</div>
`;
}

function addCourse(){

const input =
document.getElementById("courseInput");

if(!input.value.trim()) return;

courses.push({

id:Date.now(),

name:input.value

});

saveCourses();

location.hash="#courses";

render();

}

function editCourse(id){

const course =
courses.find(c=>c.id===id);

const updated =
prompt(
"Edit Course",
course.name
);

if(updated){

course.name = updated;

saveCourses();

render();

}

}

function deleteCourse(id){

courses =
courses.filter(
c=>c.id!==id
);

saveCourses();

render();

}