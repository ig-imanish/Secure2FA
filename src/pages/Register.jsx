import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { authAPI, getAuthToken } from "../services/api";
import Skeleton from "../components/Skeleton";
import "../styles/components/Register.css";

const Register = () => {
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  const navigate = useNavigate();

  // Check if user is already authenticated
  useEffect(() => {
    const token = getAuthToken();
    if (token) {
      try {
        // Check if token is valid and not expired
        const payload = JSON.parse(atob(token.split(".")[1]));
        const currentTime = Date.now() / 1000;

        if (payload.exp > currentTime) {
          // Token is valid, redirect to dashboard
          navigate("/dashboard");
        }
      } catch {
        // Invalid token, continue with registration
        localStorage.removeItem("authToken");
      }
    }
  }, [navigate]);

  // Enhanced password strength calculation with uppercase requirement
  const getPasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    if (strength <= 2) return "weak";
    if (strength === 3) return "fair";
    if (strength === 4) return "good";
    return "strong";
  };

  // Validation functions
  const validateFullName = (name) => {
    const errors = [];
    if (!name.trim()) {
      errors.push("Full name is required");
    } else if (name.trim().length < 2) {
      errors.push("Full name must be at least 2 characters");
    } else if (name.trim().length > 12) {
      errors.push("Full name must not exceed 12 characters");
    } else if (!/^[a-zA-Z\s'-]+$/.test(name.trim())) {
      errors.push(
        "Full name can only contain letters, spaces, hyphens, and apostrophes"
      );
    }
    return errors;
  };

  const validateUsername = (username) => {
    const errors = [];
    if (!username.trim()) {
      errors.push("Username is required");
    } else if (username.length < 3) {
      errors.push("Username must be at least 3 characters");
    } else if (username.length > 20) {
      errors.push("Username must not exceed 20 characters");
    } else if (!/^[a-zA-Z0-9_]+$/.test(username)) {
      errors.push(
        "Username can only contain letters, numbers, and underscores"
      );
    }
    return errors;
  };

  const validateEmail = (email) => {
    const errors = [];
    if (!email.trim()) {
      errors.push("Email is required");
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.push("Please enter a valid email address");
    }
    return errors;
  };

  const validatePassword = (password) => {
    const errors = [];
    if (!password) {
      errors.push("Password is required");
    } else {
      if (password.length < 8) {
        errors.push("Password must be at least 8 characters long");
      }
      if (password.length > 20) {
        errors.push("Password must not exceed 20 characters");
      }
      if (!/[a-z]/.test(password)) {
        errors.push("Password must contain at least one lowercase letter");
      }
      if (!/[A-Z]/.test(password)) {
        errors.push("Password must contain at least one uppercase letter");
      }
      if (!/[0-9]/.test(password)) {
        errors.push("Password must contain at least one number");
      }
    }
    return errors;
  };

  // Real-time validation handlers
  const handleFullNameChange = (e) => {
    const value = e.target.value;
    setFullName(value);

    const errors = validateFullName(value);
    setFieldErrors((prev) => ({
      ...prev,
      fullName: errors.length > 0 ? errors[0] : null,
    }));
  };

  const handleUsernameChange = (e) => {
    const value = e.target.value;
    setUsername(value);

    const errors = validateUsername(value);
    setFieldErrors((prev) => ({
      ...prev,
      username: errors.length > 0 ? errors[0] : null,
    }));
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);

    const errors = validateEmail(value);
    setFieldErrors((prev) => ({
      ...prev,
      email: errors.length > 0 ? errors[0] : null,
    }));
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);

    const errors = validatePassword(value);
    setFieldErrors((prev) => ({
      ...prev,
      password: errors.length > 0 ? errors[0] : null,
    }));
  };

  const passwordStrength = getPasswordStrength(password);
  const strengthText = {
    weak: "Weak password",
    fair: "Fair password",
    good: "Good password",
    strong: "Strong password",
  };

  // Enhanced form validation
  const validateForm = () => {
    const fullNameErrors = validateFullName(fullName);
    const usernameErrors = validateUsername(username);
    const emailErrors = validateEmail(email);
    const passwordErrors = validatePassword(password);

    const allErrors = {
      fullName: fullNameErrors.length > 0 ? fullNameErrors[0] : null,
      username: usernameErrors.length > 0 ? usernameErrors[0] : null,
      email: emailErrors.length > 0 ? emailErrors[0] : null,
      password: passwordErrors.length > 0 ? passwordErrors[0] : null,
    };

    setFieldErrors(allErrors);

    // Check if any field has errors
    const hasErrors = Object.values(allErrors).some((error) => error !== null);

    if (!acceptTerms) {
      setError("Please accept the terms and conditions");
      return false;
    }

    if (hasErrors) {
      setError("Please fix the errors above before submitting");
      return false;
    }

    return true;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      await authAPI.register(fullName.trim(), username, email, password);

      // Store email for OTP verification
      localStorage.setItem("registrationEmail", email);

      // Navigate to email verification
      navigate("/verify-email");
    } catch (err) {
      setError(err.message || "Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleRegister = () => {
    // Redirect URL should point to our token handler
    const redirectUrl = encodeURIComponent(
      `${window.location.origin}/auth/token-handler`
    );
    const googleOAuthUrl = `https://api-auth-secure2fa.bristohq.me/oauth2/authorization/google?redirect_uri=${redirectUrl}`;
    window.location.href = googleOAuthUrl;
  };

  return (
    <div className="register-outer-container">
      <div className="register-card register-card-split">
        <div className="register-card-left">
          <div className="register-header">
            <div className="register-icon">
              <i className="ri-user-add-fill"></i>
            </div>
            <h1 className="register-title">Create Account</h1>
            {/* <p className="register-subtitle">
              Join SecureTOTP for enhanced 2FA security
            </p> */}
          </div>

          <form className="register-form" onSubmit={handleRegister}>
            {error && (
              <div className="error-message">
                <i className="ri-error-warning-line"></i>
                {error}
              </div>
            )}

            <div className="form-group name-group">
              <input
                type="text"
                className={`form-input with-icon ${
                  fieldErrors.fullName ? "error" : ""
                }`}
                placeholder="Full name (max 12 characters)"
                value={fullName}
                onChange={handleFullNameChange}
                required
                autoComplete="name"
                maxLength={15}
              />
              {fieldErrors.fullName && (
                <div className="field-error">
                  <i className="ri-error-warning-line"></i>
                  {fieldErrors.fullName}
                </div>
              )}
              <div className="character-count">
                {fullName.length}/12 characters
              </div>
            </div>

            <div className="form-group username-group">
              <input
                type="text"
                className={`form-input with-icon ${
                  fieldErrors.username ? "error" : ""
                }`}
                placeholder="Username (3-20 characters)"
                value={username}
                onChange={handleUsernameChange}
                required
                autoComplete="username"
                maxLength={25}
              />
              {fieldErrors.username && (
                <div className="field-error">
                  <i className="ri-error-warning-line"></i>
                  {fieldErrors.username}
                </div>
              )}
            </div>

            <div className="form-group email-group">
              <input
                type="email"
                className={`form-input with-icon ${
                  fieldErrors.email ? "error" : ""
                }`}
                placeholder="Email address"
                value={email}
                onChange={handleEmailChange}
                required
                autoComplete="email"
              />
              {fieldErrors.email && (
                <div className="field-error">
                  <i className="ri-error-warning-line"></i>
                  {fieldErrors.email}
                </div>
              )}
            </div>

            <div className="form-group password-group">
              <div className="password-input-container">
                <input
                  type={showPassword ? "text" : "password"}
                  className={`form-input with-icon ${
                    fieldErrors.password ? "error" : ""
                  }`}
                  placeholder="Create password (8-20 characters)"
                  value={password}
                  onChange={handlePasswordChange}
                  required
                  autoComplete="new-password"
                  maxLength={25}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <i
                    className={showPassword ? "ri-eye-off-line" : "ri-eye-line"}
                  ></i>
                </button>
              </div>

              {fieldErrors.password && (
                <div className="field-error">
                  <i className="ri-error-warning-line"></i>
                  {fieldErrors.password}
                </div>
              )}

              {password && !fieldErrors.password && (
                <div className="password-strength">
                  <div className={`strength-bar strength-${passwordStrength}`}>
                    <div className="strength-fill"></div>
                  </div>
                  <div className="strength-text">
                    {strengthText[passwordStrength]}
                  </div>
                </div>
              )}

              {password && (
                <div className="password-requirements">
                  <div className="requirements-list">
                    <div
                      className={`requirement ${
                        password.length >= 8 ? "valid" : ""
                      }`}
                    >
                      <i
                        className={
                          password.length >= 8
                            ? "ri-check-line"
                            : "ri-close-line"
                        }
                      ></i>
                      <span>At least 8 characters</span>
                    </div>
                    <div
                      className={`requirement ${
                        /[A-Z]/.test(password) ? "valid" : ""
                      }`}
                    >
                      <i
                        className={
                          /[A-Z]/.test(password)
                            ? "ri-check-line"
                            : "ri-close-line"
                        }
                      ></i>
                      <span>One uppercase letter</span>
                    </div>
                    <div
                      className={`requirement ${
                        /[a-z]/.test(password) ? "valid" : ""
                      }`}
                    >
                      <i
                        className={
                          /[a-z]/.test(password)
                            ? "ri-check-line"
                            : "ri-close-line"
                        }
                      ></i>
                      <span>One lowercase letter</span>
                    </div>
                    <div
                      className={`requirement ${
                        /[0-9]/.test(password) ? "valid" : ""
                      }`}
                    >
                      <i
                        className={
                          /[0-9]/.test(password)
                            ? "ri-check-line"
                            : "ri-close-line"
                        }
                      ></i>
                      <span>One number</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              type="submit"
              className="register-button"
              disabled={
                isLoading ||
                !acceptTerms ||
                Object.values(fieldErrors).some((error) => error !== null)
              }
            >
              {isLoading ? (
                <>
                  <i className="ri-user-add-line"></i>
                  Creating...
                </>
              ) : (
                <>
                  <i className="ri-user-add-line"></i>
                  Create Account
                </>
              )}
            </button>
          </form>
        </div>

        <div className="register-card-right">
          <div className="register-side-actions">
            <button
              className="google-login-button"
              onClick={handleGoogleRegister}
            >
              <svg
                className="google-icon"
                viewBox="0 0 24 24"
                width="20"
                height="20"
              >
                <path
                  fill="#4285f4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34a853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#fbbc05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#ea4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Sign up with Google
            </button>
            <div className="side-action-links">
              <Link to="/login" className="side-action-link">
                <i className="ri-login-box-line"></i>
                Already have an account? Sign in
              </Link>
            </div>
          </div>
          <div className="security-info">
            <i className="ri-shield-check-line"></i>
            <span>Your data is encrypted and secure • Zero-Knowledge</span>
          </div>

          <div className="terms-checkbox">
            <input
              type="checkbox"
              id="acceptTerms"
              checked={acceptTerms}
              onChange={(e) => setAcceptTerms(e.target.checked)}
              required
            />
            <label htmlFor="acceptTerms">
              I agree to the{" "}
              <a href="/terms" target="_blank" rel="noopener noreferrer">
                Terms of Service
              </a>{" "}
              and{" "}
              <a href="/privacy" target="_blank" rel="noopener noreferrer">
                Privacy Policy
              </a>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
