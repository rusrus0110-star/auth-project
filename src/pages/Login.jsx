import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, Navigate } from "react-router-dom";
import { clearError, loginUser } from "../features/auth/authSlice";

const initialFormState = {
  email: "",
  password: "",
};

const Login = () => {
  const dispatch = useDispatch();
  const { isAuthenticated, isLoading, error } = useSelector(
    (state) => state.auth,
  );

  const [formData, setFormData] = useState(initialFormState);

  useEffect(() => {
    return () => {
      dispatch(clearError());
    };
  }, [dispatch]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    dispatch(loginUser(formData));
  };

  if (isAuthenticated) {
    return <Navigate to="/profile" replace />;
  }

  return (
    <div className="page">
      <div className="card">
        <h1>Login</h1>

        <form className="form" onSubmit={handleSubmit}>
          <label className="label" htmlFor="login-email">
            Email
          </label>
          <input
            className="input"
            id="login-email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />

          <label className="label" htmlFor="login-password">
            Password
          </label>
          <input
            className="input"
            id="login-password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            required
          />

          <button className="button" type="submit" disabled={isLoading}>
            {isLoading ? "Loading..." : "Login"}
          </button>
        </form>

        {error && <p className="error">{error}</p>}

        <p className="helperText">
          No account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
