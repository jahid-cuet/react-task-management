import { Link } from "react-router-dom";
import classes from "../styles/Home.module.css";
import Nav from "../components/Nav";
import TodoList from "../components/TodoList";

export default function Home() {
  return (
     <>
    <div className={classes.container}>
       <Nav />
      {/* Hero Section */}
      <section className={classes.hero}>
        <div className={classes.heroText}>
          <h1>Organize Your Tasks Efficiently</h1>
          <p>Track, assign, and complete tasks with your team seamlessly. Start managing your projects like a pro.</p>
          <Link to="/signup" className={classes.cta}>Get Started</Link>
        </div>
        <div className={classes.heroImage}>
          {/* Placeholder image, you can add an SVG or PNG */}
          <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="Tasks illustration" />
        </div>
      </section>

      {/* Features */}
      <section className={classes.features}>
        <div className={classes.feature}>
          <h3>Assign Tasks</h3>
          <p>Easily assign tasks to team members and monitor progress.</p>
        </div>
        <div className={classes.feature}>
          <h3>Track Progress</h3>
          <p>Visualize task status with dashboards and timelines.</p>
        </div>
        <div className={classes.feature}>
          <h3>Collaborate</h3>
          <p>Communicate and comment on tasks to ensure everyone is aligned.</p>
        </div>
      </section>
    </div>
    </>
  );
}
