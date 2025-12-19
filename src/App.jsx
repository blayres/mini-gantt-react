import Gantt from "./components/Gantt/Gantt";
import styles from "./App.module.css";

function App() {
  return (
    <div className={styles.container}>
      <h1>Planning du projet</h1>
      <Gantt />
    </div>
  );
}

export default App;

