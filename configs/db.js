import { Sequelize } from 'sequelize'

const db = new Sequelize('nodetasks', 'root', 'root', {     
    host: 'localhost',
    port: 3369,
    dialect: 'mysql'
}) 
db.authenticate()
    .then(() => {
        console.log('Conexão com banco de dados estabelecida com sucesso.')    
    })
    .catch(err => {
        console.error('Erro ao conectar ao banco de dados:', err)
    })

export default db

