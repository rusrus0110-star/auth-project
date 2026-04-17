import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../features/auth/authSlice";

const Profile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login", { replace: true });
  };

  return (
    <div className="page">
      <div className="card">
        <h1>Profile</h1>

        <div className="profileBox">
          <p>
            <strong>Status:</strong> Authorized
          </p>
          <p>
            <strong>Email:</strong> {user?.email || "User email not available"}
          </p>
        </div>

        <button
          className="button logoutButton"
          type="button"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Profile;
