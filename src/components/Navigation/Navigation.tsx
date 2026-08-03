import {NavLink} from "react-router-dom";
import "./Navigation.scss"

function Navigation() {
    return (
        <nav className={"navigation"}>
            <ul className={"navigation__list"}>
                <li className={"navigation__list-item"}>
                    <NavLink className={"navigation__link"} to="/">Inbox</NavLink>
                </li>
                <li className={"navigation__list-item"}>
                    <NavLink className={"navigation__link"} to="/today">Today</NavLink>
                </li>
                <li className={"navigation__list-item"}>
                    <NavLink className={"navigation__link"} to="/on-the-week">On the week</NavLink>
                </li>
                <li className={"navigation__list-item"}>
                    <NavLink className={"navigation__link"} to="/later">Later</NavLink>
                </li>
            </ul>
        </nav>
    )
}

export default Navigation