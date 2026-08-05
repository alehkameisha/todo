export interface AddTaskFormProps {

}

function AddTaskForm({setTaskDescription, addNewTask}) {
    return (
        <form className="todo__new-task-form">
            <label htmlFor="todo__new-task-input" className="todo__new-task-label">New Task</label>
            <input id="todo__new-task-input" type="text" onChange={({target}) => setTaskDescription(target.value)}/>
            <button className="todo__new-task-button" type={"button"} onClick={addNewTask}>Add task</button>
        </form>
    )
}

export default AddTaskForm;