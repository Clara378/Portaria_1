const portariaModel = require("../Models/Portaria.model");


const portariahome = (req, res) => {
    portariaModel.ReadAllPortaria()
        .then((dados) => {
            // Passa os dados do banco para o EJS sob o nome 'dados'
            res.render("index", { title: "principal", dados: dados, query: req.query });
        })
        .catch(err => res.status(500).send("Erro ao carregar a home: " + err));
}


const criariahome = (req, res) => {
    const { Nome, CPF } = req.body; 

    portariaModel.CreateMorador(Nome, CPF)  
        .then(() => {
            res.redirect("/?sucesso=Morador cadastrado com sucesso");
        })
        .catch(err => {
            console.error(err);
            res.redirect("/?erro=Erro ao salvar morador");
        });
}


const registrarEntrada = async (req, res) => {
    const { id_morador } = req.body;

    try {

        const dentroPredio = await portariaModel.buscarAcessoAberto(id_morador);

        if (dentroPredio) {

            req.flash('erro', 'Este morador já possui uma entrada!');
            return res.redirect("/registro");
        }

     
        await portariaModel.regisEntrada(id_morador);
        res.redirect("/"); 

    } catch (err) {
        
       req.flash('erro', 'Erro ao registrar entrada no banco de dados.');
        res.redirect("/registro");
    }
}

const registrarSaida = async (req, res) => {
    const { id_morador } = req.body;

    try {
      
        const estaNoPredio = await portariaModel.buscarAcessoAberto(id_morador);

        if (!estaNoPredio) {
            
            req.flash('erro', 'Este morador não está no prédio (não possui entrada aberta).');
            return res.redirect("/registro");
        }

        
        await portariaModel.regisSaida(id_morador);
        res.redirect("/"); 

    } catch (err) {
        req.flash('erro', 'Erro ao registrar saída no banco de dados.');
        res.redirect("/registro");
    }
}


const carregarPaginaRegistro = async (req, res) => {
    try {
        const moradores = await portariaModel.ReadAllPortaria();
        res.render("registro", { moradores: moradores });
    } catch (err) {
        res.status(500).send("Erro ao carregar página de registro.");
    }
}

const exibirHistorico = async (req, res) => {
    try {
        const termoBusca = req.query.busca || ""; 
        let listaAcessos;

        if (termoBusca) {

            listaAcessos = await portariaModel.SearchAcessosByName(termoBusca);
        } else {
            
            listaAcessos = await portariaModel.ReadAllAcessos();
        }
       
        res.render("historico", {
            acessos: listaAcessos,
            busca: termoBusca
        });
    } catch (err) {
        console.error(err);
        res.status(500).send("Erro ao carregar histórico.");
    }
}


module.exports = {
    portariahome,
    criariahome,
    registrarSaida,
    registrarEntrada,
    carregarPaginaRegistro,
    exibirHistorico
};