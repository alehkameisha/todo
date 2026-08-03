import Todo from "./components/Todo/Todo.tsx";
import {Navigate, Route, Routes} from "react-router-dom";
import MainPage from "./components/MainPage/MainPage.tsx";
import {TaskTimeStatus} from "./components/TodoList/Task.ts";


function App() {
    return (
        <Routes>
            <Route path='/' element={<MainPage/>}>
                <Route index element={<Todo taskTimeStatus={TaskTimeStatus.All} category={"Inbox"}/>}/>
                <Route path='/today' element={<Todo taskTimeStatus={TaskTimeStatus.Today} category={"Today"}/>}/>
                <Route path='/on-the-week'
                       element={<Todo taskTimeStatus={TaskTimeStatus.OnTheWeek} category={"On the Week"}/>}/>
                <Route path='/later' element={<Todo taskTimeStatus={TaskTimeStatus.Later} category={"Later"}/>}/>
            </Route>
            <Route path={'*'} element={<Navigate to={'/'}/>}/>
        </Routes>
    )
}

export default App
