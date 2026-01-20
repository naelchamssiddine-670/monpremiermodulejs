/**
 * Ici, je réunirai tous les modules de mon projet
 */

// J'importe la fonction monHeure ()
import genereteHeure from './genereteHeure.js';

// J'utilise la fonction pour afficher l'heure actuelle dans la console
console.log("Heure actuelle :", genereteHeure.genereteHeure());

// J'affiche l'heure actuelle dans la page HTML
document.getElementById('heure').textContent = genereteHeure.genereteHeure();

import user from './user.js';

console.log("Utilisateur connecté :" + " " + user.prenom + " " + user.nom + " | Email: " + user.email);
// J'affiche les informations utilisateur dans la page HTML
document.querySelector('#utilisateur').textContent = user.prenom + " " + user.nom + " | Email: " + user.email;



