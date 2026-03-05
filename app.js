// i always keep my outside variables at the top it's easier to find . 

// had to wrap up the node.js and the web browser because they won't work otherwise.
if (typeof process !== "undefined" && process.argv){
// node.js starts at index 2 with the file name and where it's installed so i made sure to remove that 
const args = process.argv.slice(2);
let start;
let floors = [];
let visitedFloors = [];
const singleFloorTravelTime = 10;
let totalTravelTime = 0;

//parsing to get the value only after start and floors from args
for (let i = 0; i < args.length; i++){
    if(args[i].startsWith("start=")){
        start = Number(args[i].split("=")[1]);
    }


if (args[i].startsWith("floors=")){
    let floorsString = args[i].split("=")[1];
    let floorsArray = floorsString.split(",");

    for(let j = 0; j < floorsArray.length; j++){
        floors.push(Number(floorsArray[j]))
    }
}
}

// storing the visited floor in order starting with start
visitedFloors.push(start);
// then we push floors that are going to be visited
for (let i = 0; i < floors.length; i++){
    visitedFloors.push(floors[i]);
}

// calculating the travel time 
for (let i = 0; i < visitedFloors.length -1; i++){
    let currentFloor = visitedFloors[i];
    let nextFloor = visitedFloors[i + 1];
    let floorsMoved = Math.abs(nextFloor - currentFloor);
    let travelTime = floorsMoved * singleFloorTravelTime;

    totalTravelTime += travelTime
}


// console.log("start:", start);
// console.log("floors:", floors);
// console.log("visitedfloors:", visitedFloors);
console.log(totalTravelTime + " " + visitedFloors.join(","));
}




// Elavator on the ui for interface
//
if (typeof document !== "undefined"){
// first we get the id that we created on the html 
const startInput = document.getElementById("startFloor");
const floorsInput = document.getElementById("floorsToVisit");
const runButton = document.getElementById("runElevator");
const result = document.getElementById("result");


// an event listner to listen when the user click on the button 
// we follow the same process we did for the node.js
runButton.addEventListener("click", function(){
    let start = Number(startInput.value);
    let floorsString = floorsInput.value;
    let floors = [];
    let visitedFloors = [];
    let singleFloorTravelTime = 10;
    let totalTravelTime = 0;

    let floorsArray= floorsString.split(",");
    //validation to check if the box is empty or the value is not a number
    if (startInput.value.trim() === "" || isNaN(start)) {
    result.textContent = "Please enter a valid start floor.";
    return;
    }

    for(let i = 0; i < floorsArray.length; i++){
        let floorValue = floorsArray[i].trim();

        if (floorValue !== ""){
            
            floors.push(Number(floorValue));
        }
    }

    // validation to checks if the input has spaces, not a number or incorrect values that uses commas
    for (let i = 0; i < floors.length; i++) {
    if (isNaN(floors[i])) {
        result.textContent = "Please enter valid floors using commas";
        return;
        }
    }

    visitedFloors.push(start);
    for (let i = 0; i < floors.length; i++){
        visitedFloors.push(floors[i]);
    }

    for(let i = 0; i < visitedFloors.length - 1 ; i++){
        let currentFloor = visitedFloors[i];
        let nextFloor = visitedFloors[i + 1];
        let floorsMoved = Math.abs(nextFloor - currentFloor);
        let travelTime = floorsMoved * singleFloorTravelTime;
        totalTravelTime += travelTime;
    }

    // console.log("start:", start)
    // console.log("floors:", floors);
    // console.log("visited floors:", visitedFloors);
    // console.log(totalTravelTime + " " + visitedFloors.join(","));
    result.textContent = totalTravelTime + " " + visitedFloors.join(",");
})
}




