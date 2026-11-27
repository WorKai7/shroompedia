# Shroompedia - L'encyclopédie de ShroomTD

---

## Développeurs
- Jérôme Vandewalle

## Version
- v1.0.0
- Dernière mise à jour : 27 Novembre 2026

---

## Description

Shroompedia est une encyclopédie décrivant les éléments du jeu [ShroomTD](https://github.com/SparkasseLabank/Shroom-TD).

Grâce à Shroompedia, vous aurez toutes les informations sur tous les éléments du jeu ShroomTD et vous pourrez donc en apprendre plus sur ce jeu culte ! Vous comprendrez enfin toutes les subtilités du jeu et comment gagner à tous les coups !

### Technologies

- Back-end: Node.JS, Express, Drizzle ORM, SQLite
- Front-end: React, Motion
- Autres: Bruno

---

## Endpoints API

### Shrooms

| Méthode | Route          | Description             |
| ------- | -------------- | ----------------------- |
| GET     | `/shrooms`     | Liste tous les shrooms  |
| GET     | `/shrooms/:id` | Détails d’un shroom     |