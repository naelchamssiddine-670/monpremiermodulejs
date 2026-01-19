/**
 * genereteHeure est un module qui exporte une fonction pour générer l'heure automatiquement de l'heure
 */

// Je déclre la fonction qui retourne l'heure actuelle
function genereteHeure() {
    const date = new Date();
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const seconds = date.getSeconds().toString().padStart(2, '0');
    return `${hours}:${minutes}:${seconds}`;
}
// seconde dinamique
setInterval(() => {
    const date = new Date();
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const seconds = date.getSeconds().toString().padStart(2, '0');
    document.getElementById('heure').textContent = `${hours}:${minutes}:${seconds}`;
}, 1000);
// J'exporte la fonction pour qu'elle soit accessible dans d'autres fichiers
export default { 
    genereteHeure
}