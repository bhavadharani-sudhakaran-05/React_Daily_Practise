import { Link } from "react-router-dom";
function Student() {
    const stud = [{ id: 1, name: "Bhava", depart: "IT" },
    { id: 2, name: "Prem", depart: "IT" },
    { id: 3, name: "Krishna", depart: "IT" }];
    return (<>
        <h1>Student Details</h1>
        {stud.map((s) => (<div key={s.id}>
            <h2>{s.name}</h2>
            <Link to={`/student/${s.id}`}>View details...</Link>
        </div>))}
    </>);

}
export default Student;