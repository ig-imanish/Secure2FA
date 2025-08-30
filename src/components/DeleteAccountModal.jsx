import React, { useState, useEffect } from "react";
import { userAPI, pinAPI } from "../services/api";
import "../styles/components/DeleteAccountModal.css";

const DeleteAccountModal = ({ isOpen, onClose, onSuccess }) => {
  const [step, setStep] = useState(1); // 1: Warning, 2: Auth, 3: Confirmation
  const [isOAuthUser, setIsOAuthUser] = useState(false);
  const [authValue, setAuthValue] = useState("");
  const [confirmationText, setConfirmationText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen) {
      checkUserType();
      setStep(1);
      setAuthValue("");
      setConfirmationText("");
      setError("");
    }
  }, [isOpen]);

  const checkUserType = async () => {
    try {
      const response = await userAPI.checkIsOAuthUser();
      setIsOAuthUser(response.isOAuth);
    } catch (err) {
      console.error("Failed to check user type:", err);
      setIsOAuthUser(false);
    }
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
      setError("");
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
      setError("");
    }
  };

  const validateAuth = async () => {
    setError("");
    setIsLoading(true);

    if (!authValue.trim()) {
      setError(isOAuthUser ? "PIN is required" : "Password is required");
      setIsLoading(false);
      return false;
    }

    if (isOAuthUser) {
      // Validate PIN format
      if (!/^\d{6}$/.test(authValue)) {
        setError("PIN must be 6 digits");
        setIsLoading(false);
        return false;
      }

      try {
        // Verify PIN with TOTP service first (frontend verification)
        console.log("Verifying PIN with TOTP service...");
        await pinAPI.verifyPin(authValue);
        console.log("PIN verification successful");
        setIsLoading(false);
        return true;
      } catch (err) {
        console.error("PIN verification failed:", err);
        setError("Invalid PIN. Please try again.");
        setIsLoading(false);
        return false;
      }
    } else {
      // For password, validate format and verify with backend
      if (authValue.length < 8) {
        setError("Password must be at least 8 characters long");
        setIsLoading(false);
        return false;
      }

      try {
        // Verify password with backend (frontend verification)
        console.log("Verifying password with backend...");
        const result = await userAPI.verifyPassword(authValue);
        if (result.valid) {
          console.log("Password verification successful");
          setIsLoading(false);
          return true;
        } else {
          setError("Invalid password. Please try again.");
          setIsLoading(false);
          return false;
        }
      } catch (err) {
        console.error("Password verification failed:", err);
        setError("Invalid password. Please try again.");
        setIsLoading(false);
        return false;
      }
    }
  };

  const handleAuthSubmit = async () => {
    const isValid = await validateAuth();
    if (isValid) {
      handleNext();
    }
  };

  const handleDeleteAccount = async () => {
    if (confirmationText !== "SUDO DELETE ACCOUNT") {
      setError("Please type exactly: SUDO DELETE ACCOUNT");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const authData = {
        confirmationText: "SUDO DELETE ACCOUNT",
      };

      let result;
      if (isOAuthUser) {
        authData.pin = authValue;
        console.log("Attempting to delete account with PIN...");
        result = await userAPI.deleteAccountWithPin(authData);
      } else {
        authData.password = authValue;
        console.log("Attempting to delete account with password...");
        result = await userAPI.deleteAccountWithPassword(authData);
      }

      // Show success message
      setError("");
      console.log("Account deletion successful:", result);

      // Call success callback
      if (onSuccess) {
        onSuccess();
      }

      // Clear all authentication data
      localStorage.clear();

      // Redirect to login after a short delay
      setTimeout(() => {
        window.location.href = "/login";
      }, 2000);
    } catch (err) {
      console.error("Account deletion failed:", err);

      // Handle specific error messages
      if (err.message && err.message.includes("Invalid confirmation text")) {
        setError("Please type exactly: SUDO DELETE ACCOUNT");
      } else if (
        err.message &&
        err.message.includes("Either PIN or password is required")
      ) {
        setError("Authentication is required for account deletion");
      } else {
        setError(err.message || "Failed to delete account. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="delete-account-modal">
        <div className="modal-header">
          <h2 className="modal-title">
            <i className="ri-delete-bin-line"></i>
            Delete Account
          </h2>
          <button className="close-button" onClick={onClose}>
            <i className="ri-close-line"></i>
          </button>
        </div>

        <div className="modal-body">
          {step === 1 && (
            <div className="warning-step">
              <div className="warning-icon">
                <i className="ri-error-warning-fill"></i>
              </div>
              <h3>This action cannot be undone!</h3>
              <div className="warning-list">
                <p>
                  <strong>
                    Deleting your account will permanently remove:
                  </strong>
                </p>
                <ul>
                  <li>
                    <i className="ri-close-circle-line"></i> All your TOTP
                    accounts and codes
                  </li>
                  <li>
                    <i className="ri-close-circle-line"></i> Your profile and
                    settings
                  </li>
                  <li>
                    <i className="ri-close-circle-line"></i> Emergency login
                    packages
                  </li>
                  <li>
                    <i className="ri-close-circle-line"></i> Account recovery
                    options
                  </li>
                  <li>
                    <i className="ri-close-circle-line"></i> All associated data
                  </li>
                </ul>
              </div>
              <div className="warning-note">
                <i className="ri-information-line"></i>
                <span>
                  Make sure to backup any important data before proceeding.
                </span>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="auth-step">
              <h3>Verify Your Identity</h3>
              <p>Enter your {isOAuthUser ? "PIN" : "password"} to continue:</p>

              <div className="form-group">
                <input
                  type={isOAuthUser ? "text" : "password"}
                  className="form-input"
                  placeholder={
                    isOAuthUser
                      ? "Enter your 6-digit PIN"
                      : "Enter your password"
                  }
                  value={authValue}
                  onChange={(e) => setAuthValue(e.target.value)}
                  maxLength={isOAuthUser ? 6 : undefined}
                  autoFocus
                />
              </div>

              {isOAuthUser && (
                <div className="pin-note">
                  <i className="ri-information-line"></i>
                  <span>
                    This is the 6-digit PIN you use to access your TOTP codes
                  </span>
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div className="confirmation-step">
              <h3>Final Confirmation</h3>
              <p>
                Type <strong>SUDO DELETE ACCOUNT</strong> to confirm deletion:
              </p>

              <div className="form-group">
                <input
                  type="text"
                  className="form-input confirmation-input"
                  placeholder="Type: SUDO DELETE ACCOUNT"
                  value={confirmationText}
                  onChange={(e) => setConfirmationText(e.target.value)}
                  autoFocus
                />
              </div>

              <div className="final-warning">
                <i className="ri-skull-line"></i>
                <span>
                  This will immediately and permanently delete your account!
                </span>
              </div>
            </div>
          )}

          {error && (
            <div className="error-message">
              <i className="ri-error-warning-line"></i>
              {error}
            </div>
          )}
        </div>

        <div className="modal-footer">
          <div className="step-indicator">
            <span className="step-info">Step {step} of 3</span>
          </div>

          <div className="button-group">
            {step > 1 && (
              <button
                className="btn btn-secondary"
                onClick={handleBack}
                disabled={isLoading}
              >
                <i className="ri-arrow-left-line"></i>
                Back
              </button>
            )}

            <button
              className="btn btn-outline"
              onClick={onClose}
              disabled={isLoading}
            >
              Cancel
            </button>

            {step === 1 && (
              <button className="btn btn-danger" onClick={handleNext}>
                Continue
                <i className="ri-arrow-right-line"></i>
              </button>
            )}

            {step === 2 && (
              <button
                className="btn btn-danger"
                onClick={handleAuthSubmit}
                disabled={!authValue.trim() || isLoading}
              >
                {isLoading ? (
                  <>
                    <i className="ri-loader-4-line rotating"></i>
                    Verifying...
                  </>
                ) : (
                  <>
                    Verify & Continue
                    <i className="ri-arrow-right-line"></i>
                  </>
                )}
              </button>
            )}

            {step === 3 && (
              <button
                className="btn btn-danger"
                onClick={handleDeleteAccount}
                disabled={
                  isLoading || confirmationText !== "SUDO DELETE ACCOUNT"
                }
              >
                {isLoading ? (
                  <>
                    <i className="ri-loader-4-line rotating"></i>
                    Deleting...
                  </>
                ) : (
                  <>
                    <i className="ri-delete-bin-line"></i>
                    Delete Account
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteAccountModal;
