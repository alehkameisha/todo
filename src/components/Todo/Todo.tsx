import './todo.scss'
import Navigation from "../Navigation/Navigation.tsx";

function Todo() {
    return (
        <div className='todo'>
            <Navigation/>
            <h1>Inbox</h1>
            <form className="todo__new-task-form">
                <label htmlFor="todo__new-task-input" className="todo__new-task-label">New Task</label>
                <input id="todo__new-task-input" type="text"/>
            </form>
            <ul className="todo__list">
                <li className="todo__list-item">Task 1</li>
                <li className="todo__list-item">Task 2</li>
            </ul>
        </div>
    )
}

export default Todo;