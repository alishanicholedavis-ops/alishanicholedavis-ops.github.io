var clock = document.getElementById("reminder-clock");
var countdown = document.getElementById("check-in-countdown");
var cancelButton = document.getElementById("cancel-check-in");
var checkInTime = 0;

// Tutorial 9: Keep track of the current day and time with a Date object.
function updateReminderClock() {
    var now = new Date();
    clock.textContent = now.toDateString() + " " + now.toLocaleTimeString();
    updateCountdown(now);
}

// Tutorial 9: Calculate and display a countdown to the next kitten check-in.
function updateCountdown(now) {
    if (checkInTime === 0) {
        return;
    }

    // Tutorial 9: Use Math methods to round the remaining time.
    var secondsLeft = Math.ceil((checkInTime - now.getTime()) / 1000);
    if (secondsLeft <= 0) {
        checkInTime = 0;
        cancelButton.disabled = true;
        countdown.textContent = "Time to check on the kittens.";
        // Tutorial 9: Send an alert when the countdown reaches zero.
        alert("Time to check on the kittens from a distance.");
        return;
    }

    var minutes = Math.floor(secondsLeft / 60);
    var seconds = secondsLeft % 60;
    // Tutorial 9: Convert the numbers to text for the timer display.
    var secondsText = seconds.toString();
    if (seconds < 10) {
        secondsText = "0" + secondsText;
    }
    countdown.textContent = minutes.toString() + ":" + secondsText + " remaining";
}

document.getElementById("start-check-in").onclick = function () {
    // Tutorial 9: Convert the selected minutes from text to a number.
    var minutes = parseInt(document.getElementById("check-in-minutes").value, 10);
    var now = new Date();
    checkInTime = now.getTime() + minutes * 60 * 1000;
    cancelButton.disabled = false;
    updateCountdown(now);
};

cancelButton.onclick = function () {
    checkInTime = 0;
    cancelButton.disabled = true;
    countdown.textContent = "Timer canceled.";
};

document.getElementById("kitten-reminder").hidden = false;
updateReminderClock();
// Tutorial 9: Run the clock and countdown updates once per second.
setInterval(updateReminderClock, 1000);
