const pool = require('../db'); 
exports.findAll = async () => { 
    const text = 'SELECT id, nome, cantor, anoLancamento, linkMusica FROM musicas ORDER BY id'; 
    const result = await pool.query(text); 
    return result.rows;  
};

exports.create = async (nome, cantor, anoLancamento, linkMusica) => { 
    const text = `
        INSERT INTO musicas(nome, cantor, anoLancamento, linkMusica) 
        VALUES($1, $2, $3, $4) 
        RETURNING *`; 
    const values = [nome, cantor, anoLancamento, linkMusica];  
    const result = await pool.query(text, values); 
    return result.rows[0]; 
};

// 3. PUT (Atualizar existente)
exports.update = async (nome, cantor, anoLancamento, linkMusica) => {
    const text = `
        UPDATE musicas 
        SET musica = $1, cantor = $2, ano = $3, link = $4 
        WHERE id = $5 
        RETURNING *`;
    const values = [nome, cantor, anoLancamento, linkMusica];
    const result = await pool.query(text, values);
    return result.rows[0]; 
};

// 4. DELETE (Remover registro)
exports.delete = async (id) => {
    const text = 'DELETE FROM musicas WHERE id = $1 RETURNING *';
    const values = [id];
    const result = await pool.query(text, values);
    return result.rows[0]; // Retorna o registro que foi deletado para confirmação
};