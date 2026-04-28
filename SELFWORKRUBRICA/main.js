console.log("JS collegato");


let contatti = [
    { nome: "Mario Rossi", telefono: "3331112222", email: "marikapellegrino92@gmail.com" },
    { nome: "Luisa Bianchi", telefono: "3205557777", email: "marikapellegrino92@gmail.com" }
];

let listaContatti = document.querySelector('#lista-contatti');
let toggleBtn = document.querySelector('#toggle');
let nomeInput = document.querySelector('#nome');
let telefonoInput = document.querySelector('#telefono');
let emailInput = document.querySelector('#email');
let salvaBtn = document.querySelector('#salva');


function mostraContatti() {
    listaContatti.innerHTML = "";

    contatti.forEach((contatto, index) => {
        let riga = document.createElement("tr");

        riga.innerHTML = `
            <td>${contatto.nome}</td>
            <td>${contatto.telefono}</td>
            <td>${contatto.email}</td>
            <td>
                <button class="elimina" data-index="${index}">Elimina</button>
                <button class="modifica" data-index="${index}">Modifica</button>
            </td>
        `;

        listaContatti.appendChild(riga);
    });
}


function toggleRubrica() {
    let tabella = document.querySelector('#rubrica');

    if (tabella.style.display === "none") {
        tabella.style.display = "table";
    } else {
        tabella.style.display = "none";
    }
}


function aggiungiContatto() {
    let nome = nomeInput.value;
    let telefono = telefonoInput.value;
    let email = emailInput.value;

    if (nome === "" || telefono === "" || email === "") {
        alert("Compila tutti i campi");
        return;
    }

    contatti.push({ nome, telefono, email });

    mostraContatti();

    nomeInput.value = "";
    telefonoInput.value = "";
    emailInput.value = "";
}


function eliminaContatto(index) {
    contatti.splice(index, 1);
    mostraContatti();
}


function modificaContatto(index) {
    let contatto = contatti[index];

    nomeInput.value = contatto.nome;
    telefonoInput.value = contatto.telefono;
    emailInput.value = contatto.email;

    salvaBtn.onclick = function() {
        contatto.nome = nomeInput.value;
        contatto.telefono = telefonoInput.value;
        contatto.email = emailInput.value;

        mostraContatti();

        nomeInput.value = "";
        telefonoInput.value = "";
        emailInput.value = "";

    
        salvaBtn.onclick = aggiungiContatto;
    };
}

toggleBtn.addEventListener("click", toggleRubrica);

salvaBtn.addEventListener("click", aggiungiContatto);

listaContatti.addEventListener("click", function(e) {
    if (e.target.classList.contains("elimina")) {
        eliminaContatto(e.target.dataset.index);
    }

    if (e.target.classList.contains("modifica")) {
        modificaContatto(e.target.dataset.index);
    }
});

mostraContatti();
