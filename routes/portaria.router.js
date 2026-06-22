const express = require("express");
const portariaController = require("../controllers/portaria.controller");
const router = express.Router();

router.get("/", portariaController.mostrarTabela);
router.get("/acessos/:tipo", portariaController.listarAcessosPorTipo);

router.post("/cadastrar", portariaController.inserirPessoa);
router.post("/editar", portariaController.editarPessoa);
router.post("/saida", portariaController.registrarSaida);

module.exports = router;