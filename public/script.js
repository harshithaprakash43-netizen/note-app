async function loadNotes() {
    const res = await fetch("/notes");
    const notes = await res.json();

    const list = document.getElementById("notesList");
    list.innerHTML = "";

    notes.forEach((note, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            ${note}
            <button onclick="deleteNote(${index})">Delete</button>
        `;

        list.appendChild(li);
    });
}

async function addNote() {
    const input = document.getElementById("noteInput");
    const text = input.value;

    await fetch("/add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ text })
    });

    input.value = "";
    loadNotes();
}

async function deleteNote(index) {
    await fetch(`/delete/${index}`, {
        method: "DELETE"
    });

    loadNotes();
}

// Load notes on page load
loadNotes();