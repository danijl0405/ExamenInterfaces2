var express = require('express');
var router = express.Router();
const dataService = require('../data/dataService');

/* Página principal - muestra todos los pokémon */
router.get('/', function (req, res, next) {
  const pokemons = dataService.findAllPokemons();
  const tipos = Array.from(dataService.findAllPokemonTypes());
  res.render('inicio', { pokemons, tipos });
});

/* Página de detalle de pokémon */
router.get('/pokemon/:id', function (req, res, next) {
  const pokemon = dataService.findPokemonById(req.params.id);
  const tipos = Array.from(dataService.findAllPokemonTypes());

  if (!pokemon) {
    return res.status(404).send('Pokémon no encontrado');
  }

  res.render('detalle', { pokemon, tipos });
});

/* Pokémon filtrados por tipo */
router.get('/tipo/:tipo', (req, res, next) => {
  const tipo = req.params.tipo;
  const pokemons = dataService.findAllPokemonsByType(tipo);
  const tipos = Array.from(dataService.findAllPokemonTypes());
  res.render('inicio', { pokemons, tipos, tipoActual: tipo });
});


module.exports = router;