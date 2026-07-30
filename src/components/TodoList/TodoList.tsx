function TodoList({ tasks }) {
    return (
        <ul className="todo__list">
            {tasks.map(({id, description}) => {
                return (
                    <li key={id} className="todo__list-item">{description}</li>
                )
            })}
        </ul>
    )
}

export default TodoList;