/**
 * init.js
 * ------------------------------------------------------------------
 * Point d'entrée : lance le premier rendu une fois le DOM prêt.
 * Tous les composants et les données doivent être chargés avant ce fichier.
 */
document.addEventListener("DOMContentLoaded", () => {
  renderAll(activeConfig, activeData);
});
