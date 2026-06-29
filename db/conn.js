const {Sequelize} = require('sequelize')
const db = new Sequelize('ecom_tenis', 'root','senai',{
    host: 'localhost',
    dialect: 'mysql',
    port: 3306
})

db.authenticate()

module.exports = db