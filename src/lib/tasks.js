import taskData from '../data/tasks.json';

export const getTasks = async () => {
    return taskData.tasks;
};