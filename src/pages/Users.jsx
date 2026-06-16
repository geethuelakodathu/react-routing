import users from "../data/users";
import { Link } from "react-router-dom";

function Users() {
  return (
    <div className="container py-5">
      <h1 className="text-center mb-5">User Lists</h1>

      <div className="row justify-content-center">
        {users.map((user) => (
          <div key={user.id} className="col-md-6 col-lg-4 mb-4">
            <div
              className="card shadow border-0 h-100"
              style={{ borderRadius: "15px" }}
            >
              <div className="card-body text-center">
                <h3
                  className="fw-bold mb-3"
                  style={{ color: "#6f42c1" }}
                >
                  {user.name}
                </h3>

                <p className="text-secondary mb-4">
                  {user.email}
                </p>

                <Link
                  to={`/users/${user.id}`}
                  className="btn btn-primary"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Users;