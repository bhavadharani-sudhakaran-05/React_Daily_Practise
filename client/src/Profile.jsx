function Profile(props) {
    return (<>
        <h2>Name: {props.name}</h2>
        <h2>Department: {props.depart}</h2>
        <h2>Age: {props.age}</h2>
    </>);
}
export default Profile;