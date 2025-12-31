document.addEventListener('DOMContentLoaded', function() {
    const btnCV = document.getElementById('btnCV');
    if (btnCV) {
        btnCV.addEventListener('click', function() {
            // Optionnel : confirmation avant téléchargement
            const confirmation = confirm("Cliquez OK pour télécharger le CV");
            if (confirmation) {
                const lien = document.createElement('a');
                lien.href = 'cv-nihel.pdf'; // chemin vers ton CV
                lien.download = 'cv-nihel.pdf';     // nom du fichier téléchargé
                document.body.appendChild(lien);
                lien.click();
                document.body.removeChild(lien);
            }
        });
    }
});



function envoyerMessage(event) {
    event.preventDefault();
    alert("Message envoyé avec succès !");
     event.target.reset();
}
