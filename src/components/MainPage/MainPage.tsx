import Navigation from "../Navigation/Navigation.tsx";
import {Outlet} from "react-router-dom";
import './MainPage.scss';

function MainPage() {
    return <main className={'main-page'}>
        <Navigation/>
        <Outlet/>
    </main>
}

export default MainPage