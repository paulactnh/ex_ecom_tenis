const VwHistoricoSaidas = require('../models/VwHistoricoSaidas')
const VwTotalCategoria = require('../models/VwTotalCategoria')

const listarPorCategorias = async(req,res)=>{
    try{
        const dados = await VwTotalCategoria.findAll()
        res.status(200).json(dados)
    }catch(err){
        console.error('Não foi possível listar categorias',err)
        res.status(500).json({message: 'Não foi possível listar categorias!'})
    }
}

const listarHistoricoSaidas = async(req,res)=>{
    try{
        const dados = await VwHistoricoSaidas.findAll()
        res.status(200).json(dados)
    }catch(err){
        console.error('Não foi possível listar histórico de saídas',err)
        res.status(500).json({message: 'Não foi possível listar histórico de saídas'})
    }
}

module.exports = { listarHistoricoSaidas, listarPorCategorias }