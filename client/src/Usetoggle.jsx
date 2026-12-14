//date 14.12.2026 (11.56)
import { useState } from "react";
function Usetoggle() {
    const [toggle, setToggle] = useState(true);
    function change() {
        setToggle(prev => !prev);
    }
    return { toggle, change };
}
export default Usetoggle;