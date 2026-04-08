function updateTime() {
    const timeDisplay = document.getElementById('time');
    const dateDisplay = document.getElementById('date');
    const now = new Date();

    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    timeDisplay.textContent = `${hours}:${minutes}`;

    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    dateDisplay.textContent = now.toLocaleDateString(undefined, options);
}

const quotes = [
    { text: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" },
    { text: "Everything has beauty, but not everyone sees it.", author: "Confucius" },
    { text: "Design is not just what it looks like and feels like. Design is how it works.", author: "Steve Jobs" },
    { text: "The details are not the details. They make the design.", author: "Charles Eames" },
    { text: "Beauty begins the moment you decide to be yourself.", author: "Coco Chanel" }
];

function setRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    document.getElementById('quote').textContent = `"${quotes[randomIndex].text}"`;
    document.getElementById('author').textContent = `- ${quotes[randomIndex].author}`;
}

document.getElementById('search-input').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        const query = encodeURIComponent(this.value);
        window.location.href = `https://www.google.com/search?q=${query}`;
    }
});

setInterval(updateTime, 1000);
updateTime();
setRandomQuote();