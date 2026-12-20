let input1 = document.getElementById('hrs')
let input2 = document.getElementById('mins')
let input3 = document.getElementById('secs')
let timerId = null;
let Times = 0;
let displays = document.getElementById('timer-display');
document.getElementById('submit-btn').addEventListener('click', function(){
    clearInterval(timerId);
    timerId = null;
    let input11 = input1.value;
    let input22 = input2.value;
    let input33 = input3.value;
    let hrHr = input11 * 3600;
    let minMin = input22 * 60;
    let secSec = input33 * 1;
    Times = hrHr + minMin + secSec;
    getTime();
});
function getTime(){
    let hrss = Math.floor(Times / 3600);
    let minss = Math.floor((Times % 3600)/ 60);
    let secss = Times % 60;
    if (secss >= 0 && secss < 10){
        secss = '0' + secss;
    }
    if (minss >= 0 && minss < 10){
        minss = '0' + minss;
    }
    if (hrss >= 0 && hrss < 10){
        hrss = '0' + hrss;
    }
    displays.innerText = hrss + ':' + minss + ':' + secss;
}
function startTimer() {
    if (timerId !== null) {
        return;
    }
    timerId = setInterval(function() {
        Times = Times - 1;
        getTime();
        document.getElementById('start-btn').innerText = 'Start';
        if (Times <= 0) {
            pauseTimer(); 
            document.getElementById('start-btn').innerText = 'Start';
            displays.innerText = '00:00:00';
        }
    }, 1000);
}
function pauseTimer() {
    clearInterval(timerId);
    document.getElementById('start-btn').innerText = 'Continue';
    timerId = null; 
}
document.getElementById('start-btn').addEventListener('click', startTimer);
document.getElementById('pause-btn').addEventListener('click', pauseTimer);
function resetTimer(){
    clearInterval(timerId);
    timerId = null;
    Times = 0;
    getTime();
}
document.getElementById('reset-btn').addEventListener('click', resetTimer);
