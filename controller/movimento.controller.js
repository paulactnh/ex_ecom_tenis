const Usuario = require('../models/Usuario')
const Produto = require('../models/Produto')
const Movimento = require('../models/Movimento')
const { cadastrar } = require('./produto.controller')

const atualizar = async(req,res)=>{
    const valores = req.body

    if(!valores.idUsuario || !valores.idProduto || !valores.tipo || !valores.qtdeMov || valores.data){
        return res.status(400).json({message: 'Todos os campos são obrigatórios!!'})
    }

    try{
        const produto = await Produto.findByPk(valores.idProduto)
        if(!produto){
            return res.status(404).json({message: 'Produto inexistente'})
        }

        const usuario = await Usuario.findByPk(valores.idUsuario)
        if(!usuario){
            return res.status(404).json({message: 'Usuário inexistente!!'})
        }

        let novaQtde = produto.quantidade
        if(valores.tipo === 'ENTRADA'){
            novaQtde += valores.qtdeMov
        }else if(valores.tipo === 'SAIDA'){
            if(produto.quantidade < valores.qtdeMov){
                return res.status(400).json({message: 'Quantidade insuficiente no estoque!!'})
            }
            novaQtde -= valores.qtdeMov
        }else{
            res.status(400).json({message: 'Tipo de movimentação inválida!'})
        }

        await Produto.update({quantidade: novaQtde})

        const movimento = await Movimento.create(valores)
        res.status(201).json(movimento)
    }catch(err){
        console.error('Não foi possível cadastrar Movimento',err)
        res.status(500).json({message: 'Não foi possível cadastrar movimento!!'})
    }
}

const listar = async(req,res)=>{
        try{
            const dados = Movimento.findAll()
            res.status(200).json(dados)
        }catch(err){
            console.error('Não foi possível listar os movimentos',err)
            res.status(500).json({message: 'Não foi possível listar os movimentos!!'})
        }
}

module.exports = { cadastrar, listar }