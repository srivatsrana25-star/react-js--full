import { useAuth } from '../context/AuthContext.jsx';

export default function Profile() {
  const { firstName, lastName, username, email, image } = useAuth().user;
  return (
    <section className="box">
      <h1>Profile</h1>
      <img src={image} alt="" width="96" height="96" />
      <p>{firstName} {lastName}</p>
      <p>Username: {username}</p>
      <p>Email: {email}</p>
    </section>
  );
}
