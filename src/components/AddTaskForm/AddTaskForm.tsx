import "./AddTaskForm.scss";
import Button from "../Button/Button.tsx";

function AddTaskForm({ setTaskDescription, addNewTask }) {
    return (
        <div className="add-task-form">
            <label htmlFor="add-task-form__input" className="add-task-form__label">New Task</label>
            <input className={"add-task-form__input"} id="add-task-form__input" type="text" onChange={({target}) => setTaskDescription(target.value)}/>
            <Button text={"Add task"} callback={addNewTask}/>
        </div>
    )
}

export default AddTaskForm;