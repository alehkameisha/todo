
import {type Task, TaskTimeStatus} from "./Task.ts";

export interface TodoListProps {
    tasks: Task[];
    taskTimeStatus: TaskTimeStatus;
}

function TodoList({ tasks, taskTimeStatus }: TodoListProps) {
    let filteredTasks = [...tasks];

    if (TaskTimeStatus.All !== taskTimeStatus) {
        filteredTasks = tasks.filter(({timeStatus}) => timeStatus === taskTimeStatus);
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