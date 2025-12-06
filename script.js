let quotes = JSON.parse(localStorage.getItem("quotes")) || [];

const input = document.getElementById("quoteInput");
const btn = document.getElementById("addBtn");
const list = document.getElementById("quoteList");

function render() {
    list.innerHTML = "";
    quotes.forEach((q, index) => {
        const li = document.createElement("li");
        li.textContent = q

        const del = document.createElement("button");
        del.textContent = "Delete";
        del.className = "delete-btn";
        del.onclick = () => {
            deleteQuote(index)
        };


        li.appendChild(del);
        list.appendChild(li);
    });
}

function addQuote() { 
    if (input.value.trim() === "") {return;}
    quotes.push(input.value.trim());
    localStorage.setItem("quotes", JSON.stringify(quotes));
    input.value = "";
    render();
}

function deleteQuote(i) {
    quotes.splice(i, 1);
    localStorage.setItem("quotes", JSON.stringify(quotes));
    render();
}



btn.addEventListener("click", addQuote);

input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addQuote();
    }
});

render();