export const TaskTimeStatus = {
    Today:'today',
    OnTheWeek: 'on_the_week',
    Later: 'later',
    All: 'all'
} as const;

export type TaskTimeStatus = typeof TaskTimeStatus[keyof typeof TaskTimeStatus]

export interface Task {
    id: string,
    description: string,
    status: boolean,
    taskTimeStatus: TaskTimeStatus
}