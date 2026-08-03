import Navigation from "../Navigation/Navigation.tsx";
import {Outlet} from "react-router-dom";

function MainPage() {
    return <>
        <Navigation/>
        <Outlet/>
    </>
}

export default MainPage