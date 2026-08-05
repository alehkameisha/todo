
import {type Task, TaskTimeStatus} from "./Task.ts";

export interface TodoListProps {
    tasks: Task[];
    categoryFilter: TaskTimeStatus;
}

function TodoList({ tasks, categoryFilter }: TodoListProps) {
    let filteredTasks = [...tasks];

    if (TaskTimeStatus.All !== categoryFilter) {
        filteredTasks = tasks.filter(({taskTimeStatus}) => taskTimeStatus === categoryFilter);
    }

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