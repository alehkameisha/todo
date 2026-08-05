
import {type Task, TaskTimeStatus} from "./Task.ts";
import TodoItem from "../TodoItem/TodoItem.tsx";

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
                    <TodoItem id={id} description={description}/>

                )
            })}
        </ul>
    )
}

export default TodoList;