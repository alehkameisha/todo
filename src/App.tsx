import Todo from "./components/Todo/Todo.tsx";
import {Navigate, Route, Routes} from "react-router-dom";
import Navigation from "./components/Navigation/Navigation.tsx";

function App() {
    return (
        <Routes>
            <Route path='/' element={<Todo />}/>
            <Route path='/today' element={
                <>
                    <Navigation/>
                    <h1>Today</h1>
                </>
            }/>
            <Route path='/on-the-week' element={<h1>On The Week</h1>}/>
            <Route path='/late' element={<h1>Late</h1>}/>
            <Route path={'*'} element={<Navigate to={'/'}/>}/>
        </Routes>
    )
}

export default App
