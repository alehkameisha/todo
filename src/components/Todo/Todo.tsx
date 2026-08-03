import './todo.scss'
import {useEffect, useState} from "react";
import TodoList from "../TodoList/TodoList.tsx";
import { TaskTimeStatus } from "../TodoList/Task.ts";


export interface TodoProps {
    taskTimeStatus: TaskTimeStatus,
    category: string,
}

function Todo( {taskTimeStatus}: TodoProps ) {
    const TASKS_KEY = "tasks";

    const [tasks, setTasks] = useState(() => {
        const savedTasks = localStorage.getItem(TASKS_KEY);

        if (savedTasks) {
            return JSON.parse(savedTasks);
        }

        return [
            {id: '1', description: 'Добавить стейт для задач', isDone: false, timeStatus: TaskTimeStatus.Today},
            {id: '2', description: 'Вынести todo__list в отдельный компонент', isDone: false, timeStatus: TaskTimeStatus.OnTheWeek},
            {id: '3', description: 'Добавить статусы по времени', isDone: false, timeStatus: TaskTimeStatus.Later},
        ]
    });

    const [taskDescription, setTaskDescription] = useState<string>();

    useEffect(() => {
        localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
    }, [tasks])

    const addNewTask = () => {
        const newTask = {
            id: crypto?.randomUUID() ?? Date.now().toString,
            description: taskDescription,
            isDone: false
        }

        setTasks([...tasks, newTask]);
    }

    return (
        <div className='todo'>
            <h1>{taskTimeStatus.toString()}</h1>
            <form className="todo__new-task-form">
                <label htmlFor="todo__new-task-input" className="todo__new-task-label">New Task</label>
                <input id="todo__new-task-input" type="text" onChange={({target}) => setTaskDescription(target.value)}/>
                <button className="todo__new-task-button" type={"button"} onClick={addNewTask}>Add task</button>
            </form>
            <TodoList tasks={tasks} taskTimeStatus={taskTimeStatus}/>
        </div>
    )
}

export default Todo;