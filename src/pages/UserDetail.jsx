import { useParams, Link } from "react-router-dom";
import users from "../data/users";

function UserDetail() {
  const { id } = useParams();

  const user = users.find(
    (user) => user.id === Number(id)
  );

  if (!user) {
    return (
      <div className="text-center mt-5">
        <h2>User Not Found</h2>
      </div>
    );
  }

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "80vh" }}
    >
      <div
        className="card shadow-lg border-0 text-center p-5"
        style={{
          maxWidth: "600px",
          width: "100%",
          borderRadius: "20px",
        }}
      >
        <div className="mb-4">
          <h1 style={{ color: "#6f42c1" }}>
            Welcome, {user.name}! 
          </h1>
        </div>

        <p className="text-muted fs-5">
          Thank you for visiting your profile page.
          Here you can view your details and explore
          more features of our React Router application.
        </p>

        <div className="mt-4">
          <h5>Email Address</h5>
          <p className="text-secondary">
            {user.email}
          </p>
        </div>

        <div className="mt-4">
          <Link
            to="/users"
            className="btn btn-primary px-4"
          >
            ← Back to Users
          </Link>
        </div>
      </div>
    </div>
  );
}

export default UserDetail;