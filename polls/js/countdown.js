let countdownDate = new Date("December 18, 2026 12:00:00").getTime();

let countdownFunction = setInterval(function() {

    let now = new Date().getTime();
    let distance = countdownDate - now;

    let days = Math.floor(distance / (1000 * 60 * 60 * 24));
    let hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    let minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    let seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("countdown").innerHTML = '<h1>' + days + "d " + hours + "h "
    + minutes + "m " + seconds + "s </h1>";

    if (distance < 0) {
        clearInterval(countdownFunction);
        document.getElementById("countdown").innerHTML = "Coming Soon! Check back later.";
    }
}, 1000);

// Show a countdown immediately without waiting for the first interval tick
let now = new Date().getTime();
let distance = countdownDate - now;
let days = Math.floor(distance / (1000 * 60 * 60 * 24));
let hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
let minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
let seconds = Math.floor((distance % (1000 * 60)) / 1000);
document.getElementById("countdown").innerHTML = '<h1>' + days + "d " + hours + "h "
    + minutes + "m " + seconds + "s </h1>";

if (distance < 0) {
    document.getElementById("countdown").innerHTML = "Coming Soon! Check back later.";
}