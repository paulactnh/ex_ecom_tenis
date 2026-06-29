const Usuario = require('../models/Usuario')

const cadastrar = async(req,res)=>{
    valores = req.body

    if(!valores.nome|| !valores.email || !valores.senha){
        return res.status(400).json({message: 'Todos os campos são obrigatórios!!'})
    }
    try{
        await Usuario.create(valores)
        res.status(201).json({message: 'Usuário cadastrado com sucesso!!'})
    }catch(err){
        console.error('Não foi possível cadastrar o usuário',err)
        res.status(500).json({message: 'Não foi possível cadastrar o usuário'})
    }
}

const listar = async(req,res)=>{
    try{
        const dados = await Usuario.findAll()
        res.status(200).json(dados)
    }catch(err){
        console.error('Não foi possível listar o usuário',err)
        res.status(500).json({message: 'Não foi possível listar o usuário'})
    }
}

const buscarPorCod = async(req,res)=>{
    const id = req.params.id
    try{
        const dados = await Usuario.findByPk(id)
        if(!dados){
            res.status(404).json({message: 'Usuário não encontrado!!'})
        }else{
            res.status(200).json(dados)
        }
    }catch(err){
        console.error('Não foi possível encontrar o usuário',err)
        res.status(500).json({message: 'Não foi possível encontrar o usuário'})
    }

}

const buscarPorNome = async(req,res)=>{
    const nome = req.params.nome

    try{
        const dados = await Usuario.findOne({where: {nome: nome}})
        if(!dados){
            res.status(404).json({message: 'Nome do usuário não encontrado!!'})
        }else{
            res.status(200).json(dados)
        }
    }catch(err){
        console.error('Não foi possível encontrar o nome do usuário',err)
        res.status(500).json({message: 'Não foi possível encontrar o nome do usuário'})
    }
}

const excluir = async(req,res)=>{
    const id = req.params.id

    try{
        const dados = await Usuario.findByPk(id)
        if(!dados){
            res.status(404).json({message: 'Usuário não encontrado!!'})
        }else{
            await Usuario.destroy({where: {codUsuario: id}})
            res.status(200).json({message: 'Usuário excluido com sucesso!!'})
        }
    }catch(err){
        console.error('Não foi possível excluir o usuário',err)
        res.status(500).json({message: 'Não foi possível excluir o usuário'})
    }
}

const atualizar = async(req,res)=>{
    const id = req.params.id
    const valores = req.body

    try{
        let dados = await Usuario.findByPk(id)
        if(!dados){
            res.status(404).json({message: 'Usuário não encontrado!'})
        }else{
            await Usuario.update(valores, {where: {codUsuario: id}})
            dados = await Usuario.findByPk(id)
            res.status(200).json(dados)
        }
    }catch(err){
        console.error('Não foi possível atualizar o usuário',err)
        res.status(500).json({message: 'Não foi possível atualizar o usuário'})
    }
}

module.exports = { cadastrar, listar, buscarPorCod, buscarPorNome, excluir, atualizar }