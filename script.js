const quotes = [
    "The best way to get started is to quit talking and begin doing.",
    "Success is not in what you have, but who you are.",
    "Dream big and dare to fail.",
    "Do something today that your future self will thank you for.",
    "It always seems impossible until it’s done.",
    "Push yourself, because no one else is going to do it for you."
];

function generateQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    document.getElementById("quote").textContent = quotes[randomIndex];
}