import React from 'react';
import { getTasks } from '../../lib/tasks';
import TaskCard from '@/component/taskCard';
import AddTask from '@/component/AddTask';

const TaskPage = async() => {

    const tasks = await getTasks();

    return (
        <div>
            <h2>Task Page: {tasks.length} </h2>
            <AddTask></AddTask>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-5  max-w-7xl mx-auto'>
                {
                    tasks.map(task => <TaskCard key={task.id} task={task} />)
                }
            </div>
        </div>
    );
};

export default TaskPage;