import { Link, useLocation } from "react-router-dom";
import classes from "../styles/Nav.module.css";

export default function Nav() {
  const { pathname } = useLocation();

  return (
    <nav className={classes.navbar}>
      <div className={classes.brand}>
<Link to="/" className={classes.homeLink}>
          <h2>Task Management</h2>
        </Link>
      </div>

      <ul className={classes.navLinks}>

        {/* Show Login only if NOT on /login */}
        {pathname !== "/login" && (
          <li>
            <Link to="/login">Login</Link>
          </li>
        )}

        {/* Show Signup only if NOT on /signup */}
        {pathname !== "/signup" && (
          <li>
            <Link to="/signup" className={classes.signupBtn}>
              Sign Up
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
}
