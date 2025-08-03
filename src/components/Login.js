import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { loginUser, logout } from "../redux/authSlice";
import { loginValidationSchema } from "../validations/authValidation";
import "./Login.css";

function Login() {
  const dispatch = useDispatch();
  const { user, loading, error } = useSelector((state) => state.auth);

  const handleSubmit = (values, { setSubmitting }) => {
    dispatch(loginUser(values))
      .unwrap()
      .finally(() => setSubmitting(false));
  };

  if (user) {
    return (
      <div className="container">
        <div className="paper">
          <h2 className="welcome-text">Welcome, {user.email}</h2>
          <button
            className="button"
            onClick={() => dispatch(logout())}
          >
            Logout
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="paper">
        <h1 className="title">Login</h1>
        
        <Formik
          initialValues={{ email: '', password: '' }}
          validationSchema={loginValidationSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting, errors, touched, handleChange, handleBlur, values }) => (
            <Form className="form">
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.email}
                  className={`input ${touched.email && errors.email ? 'input-error' : ''}`}
                />
                {touched.email && errors.email && (
                  <div className="error-text">{errors.email}</div>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.password}
                  className={`input ${touched.password && errors.password ? 'input-error' : ''}`}
                />
                {touched.password && errors.password && (
                  <div className="error-text">{errors.password}</div>
                )}
              </div>

              {error && (
                <div className="api-error">{error}</div>
              )}

              <div className="button-container">
                <button
                  type="submit"
                  className="button primary-button"
                  disabled={isSubmitting || loading}
                >
                  {loading ? 'Logging in...' : 'Login'}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}

export default Login;
