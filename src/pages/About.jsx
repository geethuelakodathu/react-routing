import { Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css'
function About() {
  return (
    <>
    <div
      className="d-flex flex-column justify-content-center align-items-center"
      style={{ minHeight: "80vh" }}
    > 
      <h1>About -What We Do</h1>

      <p className="text-center">Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, 
      </p>

      <Link to="/"  className="btn btn-primary">Go Home</Link>
      </div>
    </>
  );
}

export default About;