// function Profile(props) {
//     return (<>
//         <h2>Name: {props.name}</h2>
//         <h2>Department: {props.depart}</h2>
//         <h2>Age: {props.age}</h2>
//     </>);
// }
// export default Profile;


//date 14.12.2026
import { useContext } from "react";
import UserContext from "./UserContext";
function Profile() {
    const { name, depart } = useContext(UserContext);
    return (<>
        <h1>Welcome, {name}</h1>
        <h1>From {depart}</h1>
    </>);
}
export default Profile;