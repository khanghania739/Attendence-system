let students = JSON.parse(localStorage.getItem("students")) || [];




function registerStudent(){

    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let email = document.getElementById("email").value;


    let student = {

        name: name,
        roll: roll,
        email: email,
        status: "Absent",
        coordinate: "Not Available"

    };


    students.push(student);


    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );


    alert("Student Registered Successfully");


    document.getElementById("name").value="";
    document.getElementById("roll").value="";
    document.getElementById("email").value="";


    
}
showAttendance()
function markAttendance(){

    let allowedLatitude = 24.945549395642566;
    let allowedLongitude = 67.11541485700694;



    if(students.length === 0){

        alert("Please Register Student First");
        return;

    }



    if(navigator.geolocation){


        navigator.geolocation.getCurrentPosition(function(position){



            let studentLatitude = position.coords.latitude;
            let studentLongitude = position.coords.longitude;



            let coordinate =
            studentLatitude + ", " + studentLongitude;



            document.getElementById("location").innerHTML =
            "Your Location: " + coordinate;



            let latDifference = Math.abs(
                studentLatitude - allowedLatitude
            );


            let longDifference = Math.abs(
                studentLongitude - allowedLongitude
            );



            let currentStudent = students[students.length - 1];



            if(
                latDifference < 0.001 &&
                longDifference < 0.001
            ){


                currentStudent.status = "Present";

                alert("Attendance Marked Present ✅");


            }

            else{


                currentStudent.status = "Absent";

                alert("Location not matched ❌");


            }



            currentStudent.coordinate = coordinate;



            // Update Storage

            localStorage.setItem(
                "students",
                JSON.stringify(students)
            );



           
            showAttendance();



        },

        function(){

            alert("Please allow location access");

        });


    }

    else{

        alert("Geolocation not supported");

    }


}






// Show Attendance

function showAttendance(){


    let table = document.getElementById("attendanceData");


    table.innerHTML = "";



    students.forEach(student => {


        table.innerHTML += `

        <tr>

        <td>${student.name}</td>

        <td>${student.roll}</td>

        <td>${student.status}</td>

        <td>${student.coordinate}</td>

        </tr>

        `;


    });


}


