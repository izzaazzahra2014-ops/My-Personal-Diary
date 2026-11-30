function updateClock() {
    const now = new Date();

    const time = now.toLocaleTimeString('en-MY', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
    });

    const date = now.toLocaleDateString('en-MY', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    const clockElement = document.getElementById('clock');
    const dateElement = document.getElementById('today-date');

    if (clockElement) {
        clockElement.textContent = time;
    }

    if (dateElement) {
        dateElement.textContent = date;
    }
}

updateClock();
setInterval(updateClock, 1000);

// Random reminder on Favourites page
function showQuote() {
    const quotes = [
        "You are allowed to grow at your own pace. ♡",
        "Little progress is still progress.",
        "Make time for the things that make you happy.",
        "Every day is another chance to learn something new.",
        "Be proud of how far you have come."
    ];

    const randomIndex = Math.floor(Math.random() * quotes.length);
    const quoteElement = document.getElementById("random-quote");

    if (quoteElement) {
        quoteElement.textContent = quotes[randomIndex];
    }
}

// Demonstration contact form
function showContactMessage(event) {
    event.preventDefault();

    const visitorName = document.getElementById("visitor-name").value;

    alert("Thank you, " + visitorName + "! Your message has been received as a demonstration. ♡");
}
