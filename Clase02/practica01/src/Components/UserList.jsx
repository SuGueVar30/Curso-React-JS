
const UserList = () => {
    const users = ['Sunny', 'Aman', 'Prashant', 'Ankit', 'Sumit', 'carlos', 'Suresh', 'Ramesh', 'John', 'Doe'];
    return (
        <div>
            <h2>User List</h2>
            <div>
                <ol>
                    {users.map((user, index) => (
                        <li key={index}>{user}</li>
                    ))}
                </ol>
            </div>
        </div>
    );
}

export default UserList;
