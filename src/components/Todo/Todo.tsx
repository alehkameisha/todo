import './todo.scss'
import Navigation from "../Navigation/Navigation.tsx";
import {useEffect, useState} from "react";
import TodoList from "../TodoList/TodoList.tsx";

function Todo() {
    const TASKS_KEY = "tasks";

    const [tasks, setTasks] = useState(() => {
        const savedTasks = window.localStorage.getItem(TASKS_KEY);

        if (savedTasks) {
            return JSON.parse(savedTasks);
        }

        return [
            {id: '1', description: 'Добавить стейт для задач', isDone: false},
            {id: '2', description: 'Вынести todo__list в отдельный компонент', isDone: false},
        ]
    });

    const [taskDescription, setTaskDescription] = useState();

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
            <Navigation/>
            <h1>Inbox</h1>
            <form className="todo__new-task-form">
                <label htmlFor="todo__new-task-input" className="todo__new-task-label">New Task</label>
                <input id="todo__new-task-input" type="text" onChange={({target}) => setTaskDescription(target.value)}/>
                <button className="todo__new-task-button" type={"button"} onClick={addNewTask}>Add task</button>
            </form>
            <TodoList tasks={tasks}/>
        </div>
    )
}

export default Todo;