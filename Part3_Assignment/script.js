// Get HTML elements
const btn = document.getElementById('triggerBtn');
const gateStatus = document.getElementById('gateStatus');
const logBox = document.getElementById('logBox');
const timerDisplay = document.getElementById('timerDisplay');
const timerValue = document.getElementById('timerValue');

// Utility function to print things to the system log on the page
function printLog(message) {
    const now = new Date();
    // E.g., "14:05:30"
    const timeStr = now.toLocaleTimeString(); 
    
    const div = document.createElement('div');
    div.innerHTML = `<span class="log-time">[${timeStr}]</span> <span>${message}</span>`;
    
    logBox.appendChild(div);
    // Keep it scrolled to the bottom
    logBox.scrollTop = logBox.scrollHeight; 
}

// Initial Boot Log
printLog("System initialized. Monitoring sensor.");

// Handle button click (Simulated physical hardware trigger)
btn.addEventListener('click', function() {
    
    // Prevent overlapping clicks
    if (btn.disabled) return;
    
    btn.disabled = true;
    btn.innerText = "Simulation Running...";

    // 1. Hardware Trigger detected
    printLog("Sensor triggered: Vehicle detected.");
    gateStatus.innerText = "Gate Opening...";
    gateStatus.className = "status-text state-opening";

    // 2. Wait 1.5 seconds to simulate a physical servo lifting
    setTimeout(function() {
        
        printLog("Gate is fully open.");
        gateStatus.innerText = "Gate Open";
        gateStatus.className = "status-text state-open";
        
        // Show the 5-second hold timer
        timerDisplay.classList.remove('hidden');
        let timeLeft = 5;
        timerValue.innerText = timeLeft;
        
        printLog("Holding gate open for 5 seconds.");

        // Loop every 1000ms (1 second) to run the timer down
        let timerInterval = setInterval(function() {
            timeLeft--; // subtract 1 from the remaining time
            timerValue.innerText = timeLeft;
            
            // 3. When 5 seconds have elapsed
            if (timeLeft <= 0) {
                clearInterval(timerInterval); // Stop looping
                timerDisplay.classList.add('hidden'); // Hide "Holding open for" text
                
                printLog("Area clear. Closing gate...");
                gateStatus.innerText = "Gate Closing...";
                gateStatus.className = "status-text state-closing";

                // 4. Wait 1.5 seconds to simulate physical servo dropping back down
                setTimeout(function() {
                    
                    printLog("Gate closed and secured.");
                    gateStatus.innerText = "Gate Closed";
                    gateStatus.className = "status-text state-closed";
                    
                    // Allow the user to press the button again
                    btn.disabled = false;
                    btn.innerText = "Trigger Sensor";
                    
                }, 1500);
            }
        }, 1000); 

    }, 1500); 
});