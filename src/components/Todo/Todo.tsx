import './todo.scss'
import Navigation from "../Navigation/Navigation.tsx";
import {useState} from "react";

function Todo() {
    const [tasks, setTasks] = useState([
        {id: '1', description: 'Добавить стейт для задач', isDone: false},
        {id: '2', description: 'Вынести todo__list в отдельный компонент', isDone: false},
    ]);

    const [taskDescription, setTaskDescription] = useState('');

    const addNewTask = (event) => {
        event.preventDefault();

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
            <ul className="todo__list">
                {tasks.map(({id, description}) => {
                    return (
                        <li key={id} className="todo__list-item">{description}</li>
                    )
                })}
            </ul>
        </div>
    )
}

export default Todo;