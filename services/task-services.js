const Task = require("../models/tasks-model");

const findTask = async (id) => {
  const task = await Task.findOne({ _id: id, deleteAt: null });
  return task;
};

const findAllTasks = async (queryParams) => {
    const { completed, search, sort, page, limit } = queryParams;
    const queryObject = { deleteAt: null };

    if (completed) {
        queryObject.completed = completed === "true";
    }

    if(search) {
        queryObject.name = { $regex: search, $options: "i"};
    }

  let result = Task.find(queryObject);

  if(sort) {
    const sortList = sort.split(",").join(" ");
    result = result.sort(sortList);
  }

    const pageNum = Number(page) || 1;
    const limitNum = Number(limit)  || 10;
    const skip = (pageNum -1) * limitNum;

    result = result.skip(skip).limit(limitNum);

    const tasks = await result;
    const totalTasks = await Task.countDocuments(queryObject);

  return {
    tasks,
    "meta": {
        totalTasks,
        totalPages: Math.ceil(totalTasks / limitNum),
        currentPage: pageNum,
        limit: limitNum
    }
  };
};

const addTask = async (taskData) => {
  const task = await Task.create(taskData);
  return task;
};

const patchTaskInfo = async (id, taskData) => {
  const task = await Task.findOneAndUpdate({ _id: id, deleteAt: null }, taskData, {
    new: true,
    runValidators: true,
  });
  return task;
};

const deleteTaskById = async (id) => {
  const task = await Task.findOneAndUpdate({ _id: id, deleteAt: null }, { deleteAt: new Date() }, { new: true });
  return task;
};

const resotreTask = async (id) => {
    const task = await Task.findOneAndUpdate({ _id: id, deleteAt: { $ne: null } }, { deleteAt: null }, { new: true,runValidators: true } )

    return task;
}

module.exports = {
  findTask,
  findAllTasks,
  addTask,
  patchTaskInfo,
  deleteTaskById,
  resotreTask
};
