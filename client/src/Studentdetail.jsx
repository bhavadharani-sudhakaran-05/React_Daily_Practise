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

import { useParams } from "react-router-dom";
function StudentDetails() {
    const { id } = useParams();
    return (
        <>
            <h1>Student Details</h1>
            <p>Student ID: {id}</p>

        </>
    );
}
export default StudentDetails;