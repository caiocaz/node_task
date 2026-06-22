import Task from "../models/Task.js"

export default class TaskController {
  static async createTask(req, res) {
    res.render("tasks/create");
  }

  static async listTasks(req, res) {
    const tasks = await Task.findAll({ raw: true });

    // helper to convert JS date to DD/MM/YYYY string
    const formatDate = (value) => {
      if (!value) return "";
      const d = new Date(value);
      const day = String(d.getDate()).padStart(2, "0");
      const month = String(d.getMonth() + 1).padStart(2, "0");
      const year = d.getFullYear();
      return `${day}/${month}/${year}`;
    };

    const formatted = tasks.map((t) => ({
      ...t,
      createdAt: formatDate(t.createdAt),
      updatedAt: formatDate(t.updatedAt),
    }));

    const emptyTasks = formatted.length === 0;
    res.render("tasks/list", { tasks: formatted, emptyTasks });
  }

  static async saveTask(req, res) {
    const { title, description } = req.body;
    try {
      await Task.create({ title, description, done: false });
      res.redirect("/tasks");
    } catch (error) {
      console.error(error);
      res.status(500).send("Erro ao criar tarefa");
    }
  }

  static async editTask(req, res) {
    const { id } = req.params;
    if (!id) return res.status(400).send("ID da tarefa é obrigatório");
    const task = await Task.findByPk(id, { raw: true });
    if (!task) return res.status(404).send("Tarefa não encontrada");

    res.render("tasks/edit", { task });
  }

  static async updateTask(req, res) {
    // this method is used when editing a task's title/description (via /tasks/edit form)
    const id = req.params.id || req.body.id;
    const { title, description, done } = req.body;
    if (!id) return res.status(400).send("ID da tarefa é obrigatório");
    try {
      // build an object with only the fields that were actually provided
      const fields = {};
      if (typeof title !== 'undefined') fields.title = title;
      if (typeof description !== 'undefined') fields.description = description;
      if (typeof done !== 'undefined') {
        // normalize boolean-like form values ("on", "true", "1", true)
        fields.done = (done === true || done === 'true' || done === 'on' || done === '1');
      }

      // if no fields were passed, nothing to do
      if (Object.keys(fields).length === 0) {
        return res.redirect("/tasks");
      }

      await Task.update(fields, { where: { id } });
      res.redirect("/tasks");
    } catch (error) {
      console.error(error);
      res.status(500).send("Erro ao atualizar tarefa");
    }
  }

  static async deleteTask(req, res) {
    const id = req.params.id || req.body.id;
    if (!id) return res.status(400).send("ID da tarefa é obrigatório");
    try {
      await Task.destroy({ where: { id } });
      res.redirect("/tasks");
    } catch (error) {
      console.error(error);
      res.status(500).send("Erro ao deletar tarefa");
    }
  }

  // toggle the done status of a task (used by the list view checkbox)
  static async toggleTask(req, res) {
    const id = req.params.id || req.body.id;
    if (!id) return res.status(400).send("ID da tarefa é obrigatório");
    try {
      const task = await Task.findByPk(id);
      if (!task) return res.status(404).send("Tarefa não encontrada");

      task.done = !task.done;
      await task.save();

      res.redirect("/tasks");
    } catch (error) {
      console.error(error);
      res.status(500).send("Erro ao alternar status da tarefa");
    }
  }
}
