import type { IUserData } from "../../interfaces";

interface IProps {
  user: IUserData;
}

function userDetails({ user }: IProps) {
  return (
    <div style={{margin: 10}}>
      <h3>Username: {user.username}</h3>
      <h3>Email: {user.email}</h3>
      <h3>Phone: {user.phone}</h3>

    </div>
  );
}

export default userDetails;
