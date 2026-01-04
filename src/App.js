import { useSelector } from "react-redux";
import Login from "./components/Login";
import Logout from "./components/Logout";

function App() {
  const user = useSelector((state) => state.user.user);
  return <div>{user ? <Logout /> : <Login />}</div>;
}

export default App;
