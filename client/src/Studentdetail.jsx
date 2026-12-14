// function Studentdetail() {
//     const name = "Bhava SM";
//     const depart = "IT";
//     const rollnum = "23it123";
//     return (
//         <>
//             <h1>Student Details</h1>
//             <h2>Name:{name}</h2>
//             <h2>Department:{depart}</h2>
//             <h2>Roll Number:{rollnum}</h2>
//         </>
//     );
// }
// export default Studentdetail;


//Date : 13-12-2026

import { useParams } from "react-router-dom";
function Studentdetail() {
    const { id } = useParams();
    const stud = [{ id: 1, name: "Bhava", depart: "IT" },
    { id: 2, name: "Prem", depart: "IT" },
    { id: 3, name: "Krishna", depart: "IT" }];
    const student = stud.find(
        (s) => s.id === Number(id)
    );
    if (!student) {
        return <h1>Not found</h1>;
    }
    return (
        <>
            {<div >
                <h2>
                    Name:{student.name}
                </h2>
                <h2>
                    Depart:{student.depart}
                </h2>
            </div>}
        </>
    );
}
export default Studentdetail;
//date 13.12.2026