const musicModel = require('../models/MusicModels');

exports.getMusic = async (req, res) => { 
  try { 
    const musicas = await musicModel.findAll(); 
    res.json(musicas);  
  } catch (err) { 
    console.error('Erro ao buscar musicas:', err); 
    res.status(500).json({ error: 'Erro interno ao buscar musicas' }); 
  } 
}; 
 exports.createMusic = async (req, res) => { 
    // Extraímos os 4 campos do corpo da requisição
    const { nome, cantor, anoLancamento, linkMusica } = req.body;  
     
    // Validação: Todos os campos são obrigatórios para o cadastro
    if (!nome || !cantor || !anoLancamento || !linkMusica) { 
        return res.status(400).json({ error: 'Os campos nome, cantor, anoLancamento e linkMusica são obrigatórios.' }); 
    } 

    try { 
        // Passamos os 4 campos para o Model
        const newMusic = await musicModel.create(nome, cantor, anoLancamento, linkMusica); 
        res.status(201).json(newMusic);  
    } catch (err) { 
        console.error('Erro ao criar música:', err); 
        res.status(500).json({ error: 'Erro interno ao criar música' }); 
    } 
}; 
exports.updateMusic = async (req, res) => { 
    const id = req.params.id;
    const { nome, cantor, anoLancamento, linkMusica } = req.body; 
    if (!nome || !cantor || !anoLancamento || !linkMusica) { 
        return res.status(400).json({ error: 'Todos os campos são necessários para atualização.' }); 
    } 

    try { 
        // Passamos o ID e os novos campos para o Model
        const updateMusic = await musicModel.update(id, nome, cantor, anoLancamento, linkMusica); 

        if (!updateMusic) { 
            return res.status(404).json({ error: 'Musica não encontrada.' }); 
        } 

        res.json(updateMusic);  
    } catch (err) { 
        console.error('Erro ao atualizar musica:', err); 
        res.status(500).json({ error: 'Erro interno ao atualizar musica' }); 
    } 
}; 

// 4. DELETE (DELETE /music/:id) - Remover existente 
exports.deleteMusic = async (req, res) => {
    const { id } = req.params;

    try {
        const deletedMusic = await musicModel.delete(id);
        
        if (!deletedMusic) {
            return res.status(404).json({ error: 'Musica não encontrada para exclusão.' });
        }
        res.json({ message: 'Musica removida com sucesso', musica: deletedMusic });
    } catch (err) {
        console.error('Erro ao deletar musica:', err);
        res.status(500).json({ error: 'Erro interno ao deletar musica' });
    }
};