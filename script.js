const photoInput = document.getElementById('photo');
const resultatDiv = document.getElementById('resultat');
const enregistrerBtn = document.getElementById('enregistrer');
const listeDiv = document.getElementById('liste');

let observations = JSON.parse(localStorage.getItem('observations') || '[]');
afficherObservations();

photoInput.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    resultatDiv.textContent = "Analyse en cours...";

    const { data: { text } } = await Tesseract.recognize(file, 'fra');
    resultatDiv.textContent = text.trim() || "Aucun texte détecté.";
});

enregistrerBtn.addEventListener('click', () => {
    const eleve = document.getElementById('eleve').value;
    const type = document.getElementById('type').value;
    const texte = resultatDiv.textContent.trim();

    if (!texte) {
        alert("Aucun texte à enregistrer.");
        return;
    }

    const obs = { id: Date.now(), eleve, type, texte };
    observations.push(obs);
    localStorage.setItem('observations', JSON.stringify(observations));

    resultatDiv.textContent = "";
    photoInput.value = "";
    afficherObservations();
});

function afficherObservations() {
    listeDiv.innerHTML = "";
    observations.forEach(obs => {
        const div = document.createElement('div');
        div.className = 'observation';
        div.innerHTML = `<strong>${obs.eleve}</strong> - ${obs.type}<br>${obs.texte}
                         <br><button onclick="supprimerObservation(${obs.id})">Supprimer</button>`;
        listeDiv.appendChild(div);
    });
}

function supprimerObservation(id) {
    observations = observations.filter(o => o.id !== id);
    localStorage.setItem('observations', JSON.stringify(observations));
    afficherObservations();
}
