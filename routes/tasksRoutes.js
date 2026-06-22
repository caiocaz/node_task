import express from 'express'
import TaskController from '../controllers/TaskController.js'

const router = express.Router()

// since this router is mounted at '/tasks' in index.js, use relative paths
router.get('/', TaskController.listTasks)
router.get('/create', TaskController.createTask)
router.post('/create', TaskController.saveTask)
router.get('/edit/:id', TaskController.editTask)
router.post('/edit', TaskController.updateTask)
router.post('/toggle', TaskController.toggleTask)
router.post('/delete', TaskController.deleteTask)

export default router