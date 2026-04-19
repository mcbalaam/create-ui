import "./index.css";
import Tooltip from "./components/Tooltip";
import DoorControl from "./components/DoorControl";

export function App() {
  return (
    <div className="app">
      <DoorControl />
      <Tooltip
        title="Описание этажа"
        content="Необязательно"
        info="ПКМ для редактирования"
      >
        <p>hello</p>
      </Tooltip>
      <div className="smth"></div>
    </div>
  );
}

export default App;
