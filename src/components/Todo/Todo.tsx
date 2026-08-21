import {useEffect, useState} from "react";
import TodoList from "../TodoList/TodoList.tsx";
import { TaskTimeStatus } from "../TodoList/Task.ts";
import AddTaskForm from "../AddTaskForm/AddTaskForm.tsx";
import './todo.scss';


export interface TodoProps {
    listCategory: TaskTimeStatus
}

function Todo( {listCategory}: TodoProps ) {
    const TASKS_KEY = "tasks";

    const TASK_TITLE_MAP: Record<TaskTimeStatus, string> = {
        [TaskTimeStatus.Today]: 'Задачи на сегодня',
        [TaskTimeStatus.OnTheWeek]: 'Задачи на эту неделю',
        [TaskTimeStatus.Later]: 'Планы на будущее',
        [TaskTimeStatus.All]: 'Все текущие задачи',
    };

    const [tasks, setTasks] = useState(() => {
        const savedTasks = localStorage.getItem(TASKS_KEY);

        if (savedTasks) {
            return JSON.parse(savedTasks);
        }

        return [
            {id: '1', description: 'Добавить стейт для задач', isDone: false, taskTimeStatus: TaskTimeStatus.Today},
            {id: '2', description: 'Вынести todo__list в отдельный компонент', isDone: false, taskTimeStatus: TaskTimeStatus.OnTheWeek},
            {id: '3', description: 'Добавить статусы по времени', isDone: false, taskTimeStatus: TaskTimeStatus.Later},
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
            isDone: false,
            taskTimeStatus: listCategory
        }

        setTasks([...tasks, newTask]);
    }

    return (
        <div className='todo'>
            <div className="todo__container">
                <h1 className={'todo__title'}>{TASK_TITLE_MAP[listCategory]}</h1>
                <AddTaskForm addNewTask={addNewTask} setTaskDescription={setTaskDescription}/>
                <TodoList tasks={tasks} categoryFilter={listCategory}/>
            </div>
        </div>
    )
}

export default Todo;