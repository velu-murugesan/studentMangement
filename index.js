const btn_course_add = document.getElementById("btn-course-add");
 const btn_course_get = document.getElementById("btn-course-get"); 
 const btn_mark_add = document.getElementById("btn-mark-add");
 const btn_mark_get = document.getElementById("btn-mark-get");
 const btn_attendance_add = document.getElementById("btn-attendance-add");
 const btn_attendance_get = document.getElementById("btn-attendance-get");
 const result_btn = document.getElementById("result");
 const buttonForWorkingDays = document.getElementById("btn-working-days");

let student = {
    courses:[],
    marks:[],
    attendance:[]
}

let totalCourseDay = 0;

buttonForWorkingDays.addEventListener("click",() => {
      totalCourseDay = Number(document.getElementById("totalWorkingDays").value);
       let totalCourseInput = document.getElementById("totalWorkingDays");
       totalCourseInput.value="";
})


  


btn_course_add.addEventListener("click",() => {

     const course = document.getElementById("course").value;
     let courseInput = document.getElementById("course");
     
   student = {
    ...student,
    courses:[...student.courses,course]
   }

   localStorage.setItem("students",JSON.stringify(student))

    console.log(course)
    console.log(localStorage.getItem("students"));
     courseInput.value = "";
})



btn_course_get.addEventListener("click",() => {



    let data = localStorage.getItem("students");

    console.log("fetch data" + data);

    let parsedJson = JSON.parse(data);
     console.log("parsedJson" + parsedJson.courses);

    let courses =  parsedJson.courses;

     let list = document.getElementById("course-list");

     list.innerHTML = "";

     for (let index = 0; index < courses.length; index++) {
         let li = document.createElement("li");;
        li.innerText = courses[index];
        list.appendChild(li);
     }
})




let count_mark = 0;

btn_mark_add.addEventListener("click",() => {


    const mark = Number(document.getElementById("mark").value);
    let markInput = document.getElementById("mark");

    if( count_mark < student.courses.length){

        student = {
            ...student,
            marks:[...student.marks,mark]
        }

        localStorage.setItem("students",JSON.stringify(student));

        count_mark++;

    }

    console.log(localStorage.getItem("students"));
    console.log( count_mark)
    console.log(mark)
    markInput.value = "";

})




  btn_mark_get.addEventListener("click",() => {

    let parsedJson = JSON.parse(localStorage.getItem("students"));

    let array = parsedJson.marks;

      let list = document.getElementById("mark-list");

     list.innerHTML = "";

     for (let index = 0; index < array.length; index++) {
         let li = document.createElement("li");;
        li.innerText = array[index];
        list.appendChild(li);
     }

})


let count_attendance = 0;


btn_attendance_add.addEventListener("click",() => {
    const attendance = Number(document.getElementById("attendance").value);

    let attendanceMark = document.getElementById("attendance");

  if(count_attendance < student.courses.length){
        student = {
        ...student,
        attendance:[...student.attendance,attendance]
    }

    localStorage.setItem("students",JSON.stringify(student));

    console.log(localStorage.getItem("students"));

    count_attendance++;
  }

  attendanceMark.value = "";

})


btn_attendance_get.addEventListener("click",() => {
      
                  let parsedJson = JSON.parse(localStorage.getItem("students"));

    let array = parsedJson.attendance;

      let list = document.getElementById("attendance-list");

     list.innerHTML = "";

     for (let index = 0; index < array.length; index++) {
         let li = document.createElement("li");;
        li.innerText = array[index];
        list.appendChild(li);
     }

})

result_btn.addEventListener("click",() => {

       

        let parsedJson = JSON.parse(localStorage.getItem("students"));

        let courseArray = parsedJson.courses;
          let markArray = parsedJson.marks;
          let attendanceArray = parsedJson.attendance;


          let studentDetails = [courseArray,markArray,attendanceArray];

          let copyStudentDetails = [];

          for (let i = 0; i < courseArray.length; i++) {

               copyStudentDetails[i] = [];
           
            for (let j = 0; j < studentDetails.length; j++) {
               
                copyStudentDetails[i][j] = studentDetails[j][i];
                
            }
            
          }

         let tableBody = document.getElementById("table-body");
         tableBody.innerHTML = "";
          for (let i = 0; i < copyStudentDetails.length; i++) {
               let tr = document.createElement("tr");
                 for (let j = 0; j < copyStudentDetails[i].length; j++) {
                    
                   let td = document.createElement("td");
                   td.innerText = copyStudentDetails[i][j];
                   tr.appendChild(td);
                 }

                  let colorTd = document.createElement("td");
                   colorTd.style.width = "100px"
                   colorTd.style.height = "10px";
                   
                   if(copyStudentDetails[i][2] > 85){
                      colorTd.style.backgroundColor = "green";
                   }else if(copyStudentDetails[i][2] >= 75 && copyStudentDetails[i][2] <= 85){
                    colorTd.style.backgroundColor = "yellow";
                   }else{
                    colorTd.style.backgroundColor = "red";
                   }
                 
                   tr.appendChild(colorTd);

                   tr.style.padding=".3em 0px";
                   
                 tableBody.appendChild(tr);
          }


        
})




