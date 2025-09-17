import receitasModel from "../models/receitasModel.js";

export const cadastrarReceita = async (request, response) => {
    const { titulo, descricao, ingredientes, modoPreparo, tempoPreparo, porcoes, dificuldade, id_chef} = request.body

    if(!titulo){
        response.status(500).json({
            erro: "campo titulo incorreto",
            mensagem: "titulo não pode ser nulo"
        });
        return;
    }
    if(!descricao){
        response.status(500).json({
            erro: "campo descricao incorreto",
            mensagem: "descricao não pode ser nulo"
        });
        return;
    }
    if(!ingredientes){
        response.status(500).json({
            erro: "campo ingredientes incorreto",
            mensagem: "ingredientes não pode ser nulo"
        });
        return;
    }
    if(!modoPreparo){
        response.status(500).json({
            erro: "campo modo preparo incorreto",
            mensagem: "modo preparo não pode ser nulo"
        });
        return;
    }
    if(!tempoPreparo){
        response.status(500).json({
            erro: "campo tempo preparo incorreto",
            mensagem: "tempo preparo não pode ser nulo"
        });
        return;
    }
    if(!porcoes){
        response.status(500).json({
            erro: "campo porcoes incorreto",
            mensagem: "porcoes não pode ser nulo"
        });
        return;
    }
    if(!dificuldade){
        response.status(500).json({
            erro: "campo dificuldade incorreto",
            mensagem: "dificuldade não pode ser nulo"
        });
        return;
    }
    if(!id_chef){
        response.status(500).json({
            erro: "campo id chef incorreto",
            mensagem: "id chef não pode ser nulo"
        });
        return;
    }

    const receitas = {
        titulo,
        descricao,
        ingredientes,
        modoPreparo,
        tempoPreparo,
        porcoes,
        dificuldade,
        id_chef
    }

    try{
        const novaReceita = await receitasModel.create(receitas);
        response
                 .status(201)
                 .json({mensagem: "Receita cadastrada com sucesso"})
    } catch (error) {
        console.log(error)
    };
};

export const listarReceitas = async (request, response) => {
    try{
        const receitas = await receitasModel.findAll();
        response.status(200).json(receitas);
    } catch (error){
        response.status(500).json({
            mensagem: "Erro ao buscar receitas"
        });
    }
};

export const listarReceita = async (request, response) => {
    const {id} = request.params;

    if(!id){
        response.status(400).json({
            erro:  "Parâmetro id incorreto",
            mensagem: "O id não pode ser nulo"
        });
        return;
    }
    
    try{
        const receita = await receitasModel.findByPk(id);

        if(!receita) {
            response.status(404).json({
                mensagem: "Receita não encontrada"
            })
            return;
        }
        response.status(200).json(receita);
    } catch (error){
        console.log(error)
        response.status(500).json({ mensagem: "Erro interno ao buscar receita"});
    }
};

export const atualizarReceita = async (request, response) => {
    const id = request.params.id;
    const { titulo, descricao, ingredientes, modoPreparo, tempoPreparo, porcoes, dificuldade, id_chef} = request.body;

    if(!id) {
        response.status(400).json({
            erro: "Parâmetro ID incorreto",
            mensagem: "O id não pode nulo"
        });
        return;
    }

    try{
        const receitaSelecionada = await receitasModel.findOne({
            where: { id },
        });

        if(!receitaSelecionada){
            response.status(400).json({ mensagem: "Receita não encontrada"})
            return
        }

        if( titulo !== undefined){
            receitaSelecionada.titulo = titulo
        }
        if( descricao !== undefined){
            receitaSelecionada.descricao = descricao
        }
        if( ingredientes !== undefined){
            receitaSelecionada.ingredientes = ingredientes
        }
        if( modoPreparo !== undefined){
            receitaSelecionada.modoPreparo = modoPreparo
        }
        if( tempoPreparo !== undefined){
            receitaSelecionada.tempoPreparo = tempoPreparo
        }
        if( porcoes !== undefined){
            receitaSelecionada.porcoes = porcoes
        }
        if( dificuldade !== undefined){
            receitaSelecionada.dificuldade = dificuldade
        }
        if( id_chef !== undefined){
            receitaSelecionada.id_chef = id_chef
        }

        await receitaSelecionada.save()
        response.status(200).json({mensagem: "Receita atualizada com sucesso"})
    } catch (error){
        console.log(error)
        response.status(500).json({ mensagem: "Erro interno ao atualizar receita"})
    }
};

export const deletarReceita = async (request, response) => {
    const id = request.params.id;

     if (!id) {
    response.status(400).json({
      erro: "Parâmetro ID incorreto",
      mensagem: "O id não pode ser nulo",
    });
    return;
  }

  try{
    const deletarReceita = await receitasModel.destroy({
        where: {id}
    })

    if(deletarReceita === 0){
        response.status(404).json({ mensagem: "Receita não encontrada"})
        return;
    }
    response.status(204).send()

  } catch (error) {
    console.log(error)
    response.status(500).json({
        mensagem: "erro interno ao deletar receita"
    })
  };
};