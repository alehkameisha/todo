import './TodoItem.scss';

export interface TodoItemProps {
    id: string,
    description: string,
}

function TodoItem({id, description}: TodoItemProps) {
    function deleteTask(id: string) {
        console.log(id);
    }

    return (
        <li key={id} className="todo-item">
            <input id={id} type="checkbox" className="todo-item__checkbox"/>
            <label htmlFor={id} className="todo-item__description">{description}</label>
            <button
                className="todo-item__delete-button"
                aria-label="Delete"
                title="Delete"
                onClick={() => deleteTask(id)}
            >
                <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M15 5L5 15M5 5L15 15"
                        stroke="#757575"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </button>
        </li>
    )
}

export default TodoItem;