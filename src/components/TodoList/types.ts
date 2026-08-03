export enum TaskTimeStatus {
    Today = 'today',
    OnTheWeek = 'on_the_week',
    Later = 'later'
}

export interface Task {
    id: string,
    description: string,
    status: boolean,
    timeStatus: TaskTimeStatus
}

export interface TodoListProps {
    tasks: Task[],
    taskTimeStatus: TaskTimeStatus
}