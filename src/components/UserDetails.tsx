interface IProps {
    user: {
        username: string,
        email: string,
        address: string,
        password: string 
    }
}
const UserDetails = ({user}: IProps) => {
    return (
        <div style={{marginLeft: 10}}>
            <h1>Username: {user.username}</h1>
            <h1>Email: {user.email}</h1>
            <h1>Password: {user.password}</h1>
        </div>
    )
}

export default UserDetails;