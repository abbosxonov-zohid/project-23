const quotes = [
    {
        text: "The best way to get started is to quit talking and begin doing.",
        author: "Walt Disney",
    },
    {
        text: "Don’t let yesterday take up too much of today.",
        author: "Will Rogers",
    },
    {
        text: "It’s not whether you get knocked down, it’s whether you get up.",
        author: "Vince Lombardi",
    },
    {
        text: "If you are working on something exciting, it will keep you motivated.",
        author: "Steve Jobs",
    },
    {
        text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
        author: "Winston Churchill",
    },
];

const quoteEl = document.getElementById("quote");
const authorEl = document.getElementById("author");
const btn = document.getElementById("btn");

btn.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    quoteEl.textContent = `"${quotes[randomIndex].text}"`;
    authorEl.textContent = `— ${quotes[randomIndex].author}`;
});
