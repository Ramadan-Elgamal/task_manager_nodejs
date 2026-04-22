const {
  findTask,
  findAllTasks,
  addTask,
  patchTaskInfo,
  deleteTaskById,
  resotreTask,
} = require("../services/task-services");
const APIError = require("../utils/cutom-error");

const getAllTasks = async (req, res) => {
  try {
    const tasks = await findAllTasks(req.query);
    return res.status(200).json({ tasks });
  } catch (err) {
    next(err);
  }
};

const createTask = async (req, res) => {
  try {
    const task = await addTask(req.body);
    return res.status(201).json({ task });
  } catch (err) {
    next(err);
  }
};

const getTaskById = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await findTask(id);

    if (!task) {
     throw new APIError(404, `No task with id ${id}`);
    }

    return res.status(200).json({ task });
  } catch (err) {
    next(err);
  }
};

const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await patchTaskInfo(id, req.body);

    if (!task) {
      throw new APIError(404, `No task with id ${id}`);
    }

    return res.status(200).json({ task });
  } catch (err) {
    next(err);
  }
};

const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await deleteTaskById(id);

    if (!task) {
      throw new APIError(404, `No task with id ${id}`);
    }

    return res.status(200).json({ task });
  } catch (err) {
    next(err);
  }
};

const restoreTaskById = async (req, res) => {
  const { id } = req.params;

  try {
    const task = await resotreTask(id);

    if (!task) {
      throw new APIError(404, `No deleted task with id ${id}`);
    }
    return res.status(200).json({ task });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getAllTasks,
  createTask,
  getTaskById,
  updateTask,
  deleteTask,
  restoreTaskById
};
