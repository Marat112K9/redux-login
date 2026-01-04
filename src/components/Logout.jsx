import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/userSlice";
import "./Logout.css";

const Logout = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.user);

  if (!user) return null; // защита

  return (
    <div className="logout">
      <h1>
        Welcome, <span className="user__name">{user.name}</span>
      </h1>

      <button className="logout__button" onClick={() => dispatch(logout())}>
        Logout
      </button>
    </div>
  );
};

export default Logout;
