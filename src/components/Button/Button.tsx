import type {MouseEventHandler} from "react";
import './Button.scss';

interface ButtonProps {
    text: string,
    callback: MouseEventHandler<HTMLButtonElement>,
}

function Button({ text, callback } : ButtonProps) {
    return <button className="button" type={"button"} onClick={callback}>{text}</button>
}

export default Button;
