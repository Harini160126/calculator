function goBack() {
    window.location.href = "index.html";
}
function clearHistory() {

    localStorage.removeItem("calcHistory");

    document.getElementById("history-list").innerHTML =
        "<p>No calculations yet.</p>";

}

const historyList =
    document.getElementById("history-list");

const history =
    JSON.parse(localStorage.getItem("calcHistory")) || [];

if (history.length === 0) {
    historyList.innerHTML = `
        <div class="history-item">
            No calculations yet.
        </div>
    `;

} else {

    history.forEach(item => {

        const div = document.createElement("div");

        div.classList.add("history-item");

        div.textContent = item;

        historyList.appendChild(div);

    });

}