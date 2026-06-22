import express from "express"
import { engine } from "express-handlebars"
import db from "./configs/db.js"
import mainRoutes from "./routes/mainRoutes.js"
import tasksRoutes from "./routes/tasksRoutes.js"

// configurações do express
const app = express()
const port = 3000      

// configuração do handlebars        
app.engine("handlebars", engine())
app.set("view engine", "handlebars")
app.set("views", "./views")

// arquivos estáticos
app.use(express.static('public'))

// middleware para parsear o corpo das requisições
app.use(express.urlencoded({ extended: true }))
app.use(mainRoutes)
app.use('/tasks', tasksRoutes)
app.use('/task/edit/:taskId', tasksRoutes)


app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`)
  db.sync()
    .then(() => {
      console.log("Banco de dados sincronizado com sucesso.")
    })
    .catch((err) => {
      console.error("Erro ao sincronizar o banco de dados:", err)
    })
})
