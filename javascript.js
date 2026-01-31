function getQuote() {
    fetch("https://api.quotable.io/random")
        .then(response => response.json())
        .then(data => {
            document.getElementById("quote").innerText = `"${data.content}"`;
            document.getElementById("author").innerText = `- ${data.author}`;
        })
        .catch(() => {
            document.getElementById("quote").innerText = "Error fetching quote";
        });
}

function changeBackground() {
    const colors = [
        "#FFCDD2",
        "#C8E6C9",
        "#BBDEFB",
        "#FFF9C4",
        "#E1BEE7",
        "#B2DFDB"
    ];

    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.getElementById("body").style.backgroundColor = randomColor;
}
