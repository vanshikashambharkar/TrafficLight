let trafficLight1 = document.getElementById ("light1")
let trafficLight2 = document.getElementById ("light2")
let trafficLight3 = document.getElementById ("light3")
let stopBtn = document.getElementById ("stop")
let readyBtn = document.getElementById ("Ready")
let gobtn = document.getElementById ("Go")

function onButton(light){
   
    switch (light) {
        case "stopBtn":
            trafficLight1.style.backgroundColor = "red";
            trafficLight2.style.backgroundColor = "rgb(90, 90, 131)";
            trafficLight3.style.backgroundColor = "rgb(90, 90, 131)";
            break;
        case "readyBtn":
           trafficLight2.style.backgroundColor = "yellow";
           trafficLight1.style.backgroundColor = "rgb(90, 90, 131)";
           trafficLight3.style.backgroundColor = "rgb(90, 90, 131)"
            break;
        case "gobtn":
            trafficLight3.style.backgroundColor = "green";
            trafficLight1.style.backgroundColor = "rgb(90, 90, 131)";
            trafficLight2.style.backgroundColor = "rgb(90, 90, 131)";
            break;

        default:
            main.style.backgroundColor = "rgb(90, 90, 131)";
    }
}