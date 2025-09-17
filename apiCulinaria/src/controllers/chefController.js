import chefModel from "../models/chefModel.js";

export const cadastrarChef = async (request, response) => {
    const { nome, biografia, especialidade, experiencia, nacionalidade } = request.body;

    if (!nome){
        response.status(400).json({
            erro: "Campo nome incorreto",
            mensagem: "nome não pode ser nulo",
        });
        return;
    }
    if (!biografia) {
    response.status(400).json({
      erro: "Campo biografia incorreto",
      mensagem: "biografia não pode ser nulo",
    });
    return;
}
    if (!especialidade) {
    response.status(400).json({
      erro: "Campo especialista incorreto",
      mensagem: "especialista não pode ser nulo",
    });
    return;
}
    if (!experiencia) {
    response.status(400).json({
      erro: "Campo experiencia incorreto",
      mensagem: "experiencia não pode ser nulo",
    });
    return;
}
  if (!nacionalidade) {
    response.status(400).json({
      erro: "Campo nacionalidade incorreto",
      mensagem: "nacionalidade não pode ser nulo",
    });
    return;
}
const chefs = {
    nome,
    biografia,
    especialidade,
    experiencia,
    nacionalidade
};

try {
    const novoChef = await chefModel.create(chefs);
    response
            .status(201)
            .json({mensagem: "Chef cadastrado com sucesso", novoChef});
} catch (error) {
    console.log(error);
   
};
};

export const listarChefs = async (request, response) => {
  try {
    const chefs = await chefModel.findAll();
    response.status(200).json(chefs);
  } catch (error) {
    console.error(error);
    response.status(500).json({
      mensagem: "Erro ao buscar os chefs",
    });
  }
};

export const listarChef = async (request, response) => {
    const {id} = request.params;

    if (!id) {
    response.status(400).json({
      erro: "Parâmetro ID incorreto",
      mensagem: "O id não pode ser nulo",
    });
    return;
  }

  try {
    const chef = await chefModel.findByPk(id);

    if(!chef) {
        response.status(404).json({ mensagem: "Chef não existe"});
        return;
    }

    response.status(200).json(chef);
  } catch (error) {
    console.log(error);
    response.status(500).json({ mensagem: "Erro interno ao buscar chef"})
  }
};

export const atualizarChefs = async (request, response) => {
    const id = request.params.id;
    const { nome, biografia, especialidade, experiencia, nacionalidade } = request.body;

    if(!id) {
        response.status(400).json({
            erro: "Parâmetro ID incorreto",
            mensagem: "O id não pode nulo"
        });
        return;
    }

    try {
        const chefSelecionado = await chefModel.findOne({
            where: { id },
        });

        if(!chefSelecionado){
            response.status(400).json({mensagem: "Chef não encontrado"})
            return
        }
        
        if (nome !== undefined){
            chefSelecionado.nome = nome
        }
        if (biografia !== undefined){
            chefSelecionado.biografia = biografia
        }
        if (especialidade !== undefined){
            chefSelecionado.especialidade = especialidade
        }
        if (experiencia !== undefined){
            chefSelecionado.experiencia = experiencia
        }
        if (nacionalidade !== undefined){
            chefSelecionado.nacionalidade = nacionalidade
        }

        await chefSelecionado.save()
        response.status(200).json({ mensagem: "Chef atualizado com sucesso"})
    } catch (error){
        console.log(error)
        response.status(500).json({ mensagem: "Erro interno ao atualizar chef"})
    }
};

export const deletarChef = async (request, response) => {
    const id = request.params.id;

      if (!id) {
    response.status(400).json({
      erro: "Parâmetro ID incorreto",
      mensagem: "O id não pode ser nulo",
    });
    return;
  }

  try{
    const deletarChef = await chefModel.destroy({
        where: {id}
    })

    if(deletarChef === 0){
        response.status(404).json({mensagem: "Chef não encontrado"})
        return
    }

    response.status(204).send()

  } catch (error) {
    console.log(error)
    response.status(500).json({ mensagem: "Erro interno ao excluir chef"})
  }
}
