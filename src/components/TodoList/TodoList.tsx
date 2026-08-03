import type {TodoListProps} from "./types.ts";

function TodoList({ tasks, taskTimeStatus }: TodoListProps) {
    console.log(taskTimeStatus)
    console.log(tasks)
    const filteredTasks = tasks.filter(({timeStatus}) => timeStatus === taskTimeStatus);
    console.log(filteredTasks);

    return (
        <ul className="todo__list">
            {filteredTasks.map(({id, description}) => {
                return (
                    <li key={id} className="todo__list-item">{description}</li>
                )
            })}
        </ul>
    )
}

export default TodoList;