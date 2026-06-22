
const { executarQuery } = require("../db/dbConnect");

class portaria {
    
   
    static async ReadAllPortaria() {
        const query = "select * from Moradores";
        const dados = await executarQuery(query);
        return dados;
    } 
    
     static async SearchAcessosByTipo(tipo) {
        const query = `
            SELECT A.id, M.Nome, A.data_entrada, A.data_saida 
            FROM Acessos A 
            INNER JOIN Moradores M ON A.Pessoas_id = M.id 
            WHERE M.Tipo LIKE ? 
            ORDER BY A.data_entrada DESC
        `;
    
        return await executarQuery(query, [`%${nome}%`]);
    }

    static async CreateMorador(Nome, CPF) {
        const query = "INSERT INTO Moradores (Nome, CPF) VALUES (?, ?)";
        const params = [Nome, CPF];
        return await executarQuery(query, params);
    }

    
  static async ReadAllAcessos(tipo) {
    const query = `
        SELECT A.id, M.Nome, A.data_entrada, A.data_saida 
        FROM Acessos A 
        INNER JOIN Moradores M ON A.Pessoas_id = M.id 
        WHERE M.Tipo LIKE ? 
        ORDER BY A.data_entrada DESC
    `;
    return await executarQuery(query, [`%${tipo}%`]);
}
    static regisEntrada = (id_morador) => {
        const sql = "INSERT INTO Acessos (Pessoas_id, data_entrada) VALUES (?, NOW())";
        return executarQuery(sql, [id_morador]);
    }

static regisSaida = (id_pessoa) => { 
    const sql = "UPDATE Acessos SET data_saida = NOW() WHERE Pessoas_id = ? AND data_saida IS NULL";
    return executarQuery(sql, [id_pessoa]);
}
}

module.exports = portaria;