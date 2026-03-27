let btn = document.getElementById("sim-btn");
let gateText = document.getElementById("gate-text");
let timerText = document.getElementById("timer-text");
let timeLeftSpan = document.getElementById("time-left");
let logs = document.getElementById("log-container");

// add messages to the log box
function addLog(msg) {
    let d = new Date();
    // get time in format HH:MM:SS
    let time = d.getHours() + ":" + d.getMinutes() + ":" + d.getSeconds();
    
    logs.innerHTML += "<div class='log-item'>[" + time + "] " + msg + "</div>";
    
    // auto scroll to bottom
    logs.scrollTop = logs.scrollHeight; 
}

addLog("Dashboard loaded. Waiting for sensor.");

// when the button is clicked
btn.addEventListener("click", function() {
    
    // disable button so they dont spam click it
    btn.disabled = true;
    btn.innerText = "Running...";
    
    addLog("Car detected by ultrasonic sensor!");
    gateText.innerText = "Gate Opening...";
    gateText.className = "status-opening";

    // wait 1.5 secs for gate to open
    setTimeout(function() {
        addLog("Gate is now open.");
        gateText.innerText = "Gate Open";
        gateText.className = "status-open";
        
        // start the 5 sec timer
        timerText.style.display = "block";
        let timeLeft = 5;
        timeLeftSpan.innerText = timeLeft;
        
        let countdown = setInterval(function() {
            timeLeft--;
            timeLeftSpan.innerText = timeLeft;
            
            // when time runs out
            if (timeLeft <= 0) {
                clearInterval(countdown);
                timerText.style.display = "none";
                
                addLog("Time is up. Closing gate.");
                gateText.innerText = "Gate Closing...";
                gateText.className = "status-closing";

                // wait 1.5 secs for gate to close
                setTimeout(function() {
                    addLog("Gate is fully closed.");
                    gateText.innerText = "Gate Closed";
                    gateText.className = "status-closed";
                    
                    // turn button back on
                    btn.disabled = false;
                    btn.innerText = "Trigger Sensor";
                }, 1500);
            }
        }, 1000);

    }, 1500);
});