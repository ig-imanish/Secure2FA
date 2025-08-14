import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { totpAPI, pinAPI } from "../services/api";
import Skeleton from "../components/Skeleton";
import PinSetupModal from "../components/PinSetupModal";
import "../styles/components/AddToken.css";

const AddToken = () => {
  const [activeTab, setActiveTab] = useState("manual");
  const [formData, setFormData] = useState({
    totpSecret: "",
    issuer: "",
    nickname: "",
    customIssuer: "",
    customLogo: null,
    useCustomLogo: false, // Add flag for custom logo preference
  });
  const [selectedLogo, setSelectedLogo] = useState(null);
  const [customLogoFile, setCustomLogoFile] = useState(null);
  const [qrImage, setQrImage] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [showPinSetupModal, setShowPinSetupModal] = useState(false);
  const [pinExists, setPinExists] = useState(false);

  const navigate = useNavigate();
  const logoInputRef = useRef(null);
  const qrInputRef = useRef(null);

  // Function to check PIN status
  const checkPinStatus = async () => {
    try {
      const result = await pinAPI.checkPinExists();
      setPinExists(result.exists);
      return result.exists;
    } catch (error) {
      console.error("Error checking PIN status:", error);
      setPinExists(false);
      return false;
    }
  };

  // Check if PIN exists when component mounts
  useEffect(() => {
    const initPinCheck = async () => {
      const exists = await checkPinStatus();
      if (!exists) {
        setShowPinSetupModal(true);
      }
    };

    initPinCheck();
  }, []);

  // Auto-navigate to dashboard after successful token addition
  useEffect(() => {
    if (showSuccess) {
      const timer = setTimeout(() => {
        navigate("/dashboard");
      }, 3000); // Navigate after 3 seconds

      return () => clearTimeout(timer);
    }
  }, [showSuccess, navigate]);

  // Function to compress image file
  const compressImage = (file, maxWidth = 800, quality = 0.8) => {
    return new Promise((resolve) => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      const img = new Image();

      img.onload = () => {
        // Calculate new dimensions
        let { width, height } = img;

        if (width > maxWidth) {
          height = (height * maxWidth) / width;
          width = maxWidth;
        }

        canvas.width = width;
        canvas.height = height;

        // Draw and compress
        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(resolve, "image/jpeg", quality);
      };

      img.src = URL.createObjectURL(file);
    });
  };

  // Helper function to handle image loading errors
  const handleImageError = (e, fallbackText, fontSize = "16px") => {
    if (e.target && e.target.parentElement) {
      e.target.style.display = "none";
      const parent = e.target.parentElement;
      parent.innerHTML = fallbackText;
      parent.style.color = "#fff";
      parent.style.display = "flex";
      parent.style.alignItems = "center";
      parent.style.justifyContent = "center";
      parent.style.fontSize = fontSize;
      parent.style.fontWeight = "bold";
    }
  };

  const defaultIssuers = [
    {
      name: "GitHub",
      logo: "https://raw.githubusercontent.com/BristoHQ/secure2fa-frontend/refs/heads/main/public/assets/addTokenIssuerIcons/github_icon.png",
      color: "white",
    },
    {
      name: "Google",
      logo: "https://raw.githubusercontent.com/BristoHQ/secure2fa-frontend/refs/heads/main/public/assets/addTokenIssuerIcons/google_icon.png",
      color: "white",
    },
    {
      name: "Microsoft",
      logo: "https://raw.githubusercontent.com/BristoHQ/secure2fa-frontend/refs/heads/main/public/assets/addTokenIssuerIcons/microsoft_icon.png",
      color: "white",
    },
    {
      name: "Twitter",
      logo: "https://raw.githubusercontent.com/BristoHQ/secure2fa-frontend/refs/heads/main/public/assets/addTokenIssuerIcons/twitter_icon.png",
      color: "white",
    },
    {
      name: "Facebook",
      logo: "https://raw.githubusercontent.com/BristoHQ/secure2fa-frontend/refs/heads/main/public/assets/addTokenIssuerIcons/facebook_icon.png",
      color: "white",
    },
    {
      name: "LinkedIn",
      logo: "https://raw.githubusercontent.com/BristoHQ/secure2fa-frontend/refs/heads/main/public/assets/addTokenIssuerIcons/linkedin_icon.png",
      color: "white",
    },
    {
      name: "Discord",
      logo: "https://raw.githubusercontent.com/BristoHQ/secure2fa-frontend/refs/heads/main/public/assets/addTokenIssuerIcons/discord_icon.png",
      color: "white",
    },
    {
      name: "Steam",
      logo: "https://raw.githubusercontent.com/BristoHQ/secure2fa-frontend/refs/heads/main/public/assets/addTokenIssuerIcons/steam_icon.png",
      color: "white",
    },
    {
      name: "Dropbox",
      logo: "https://raw.githubusercontent.com/BristoHQ/secure2fa-frontend/refs/heads/main/public/assets/addTokenIssuerIcons/dropbox_icon.png",
      color: "white",
    },
    {
      name: "Amazon",
      logo: "https://raw.githubusercontent.com/BristoHQ/secure2fa-frontend/refs/heads/main/public/assets/addTokenIssuerIcons/amazon_icon.png",
      color: "white",
    },
    {
      name: "Cloudflare",
      logo: "https://raw.githubusercontent.com/BristoHQ/secure2fa-frontend/refs/heads/main/public/assets/addTokenIssuerIcons/cloudflare_icon.png",
      color: "white",
    },
    {
      name: "Binance",
      logo: "https://raw.githubusercontent.com/BristoHQ/secure2fa-frontend/refs/heads/main/public/assets/addTokenIssuerIcons/bnb_icon.png",
      color: "white",
    },
    {
      name: "Custom",
      logo: "https://raw.githubusercontent.com/BristoHQ/secure2fa-frontend/refs/heads/main/public/assets/addTokenIssuerIcons/custom_icon.png",
      color: "#666",
    },
  ];

  const handleInputChange = (field, value) => {
    // Special handling for TOTP secret
    if (field === "totpSecret") {
      const cleanedValue = cleanTotpSecret(value);
      setFormData((prev) => ({ ...prev, [field]: cleanedValue }));
    } else {
      setFormData((prev) => ({ ...prev, [field]: value }));
    }

    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }

    // Auto-select logo when issuer is chosen
    if (field === "issuer" && value !== "Custom") {
      const issuer = defaultIssuers.find((i) => i.name === value);
      setSelectedLogo(issuer);
      setFormData((prev) => ({ ...prev, useCustomLogo: false }));
    } else if (field === "issuer" && value === "Custom") {
      setSelectedLogo(null);
      setFormData((prev) => ({ ...prev, useCustomLogo: false }));
    }
  };

  const handleQrUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = (e) => {
          setQrImage(e.target.result);
          // Simulate QR code processing
          setIsProcessing(true);
          setTimeout(() => {
            setFormData((prev) => ({
              ...prev,
              totpSecret: "JBSWY3DPEHPK3PXP",
              issuer: "GitHub",
              nickname: "My GitHub Account",
            }));
            setSelectedLogo(defaultIssuers.find((i) => i.name === "GitHub"));
            setIsProcessing(false);
          }, 2000);
        };
        reader.readAsDataURL(file);
      } else {
        setErrors((prev) => ({
          ...prev,
          qr: "Please upload a valid image file",
        }));
      }
    }
  };

  const handleCustomLogoUpload = async (event) => {
    const file = event.target.files[0];
    if (file) {
      if (file.type.startsWith("image/")) {
        // Check file size (limit to 10MB for original, will compress if needed)
        const maxSize = 10 * 1024 * 1024; // 10MB in bytes
        if (file.size > maxSize) {
          setErrors((prev) => ({
            ...prev,
            logo: `File too large. Please select an image smaller than 10MB. Current size: ${(
              file.size /
              1024 /
              1024
            ).toFixed(2)}MB`,
          }));
          return;
        }

        try {
          // Compress image if it's larger than 2MB
          let processedFile = file;
          if (file.size > 2 * 1024 * 1024) {
            setIsProcessing(true);
            processedFile = await compressImage(file, 800, 0.8);
            setIsProcessing(false);
          }

          // Store the processed file object for upload
          setCustomLogoFile(processedFile);

          // Create preview using FileReader
          const reader = new FileReader();
          reader.onload = (e) => {
            setFormData((prev) => ({ ...prev, customLogo: e.target.result }));
            setSelectedLogo({
              name: "Custom",
              logo: e.target.result,
              color: "#666",
              isCustom: true,
            });
          };
          reader.readAsDataURL(processedFile);
        } catch (error) {
          console.error("Image processing failed:", error);
          setErrors((prev) => ({
            ...prev,
            logo: "Failed to process image. Please try a different file.",
          }));
        }
      } else {
        setErrors((prev) => ({
          ...prev,
          logo: "Please upload a valid image file (JPG, PNG, GIF, WebP)",
        }));
      }
    }
  };

  // Function to validate Base32 string
  const isValidBase32 = (str) => {
    // Remove spaces and convert to uppercase
    const cleanStr = str.replace(/[\s-]/g, "").toUpperCase();

    // Base32 alphabet (RFC 4648) - must be non-empty
    if (!cleanStr || cleanStr.length === 0) {
      return false;
    }

    // Check if string contains only valid Base32 characters
    const base32Regex = /^[A-Z2-7=]*$/;
    if (!base32Regex.test(cleanStr)) {
      return false;
    }

    // Remove padding for length check
    const withoutPadding = cleanStr.replace(/=/g, "");

    // Must have at least some content after removing padding
    if (withoutPadding.length === 0) {
      return false;
    }

    return true;
  };

  // Function to clean and format TOTP secret
  const cleanTotpSecret = (secret) => {
    // Remove spaces, hyphens, and convert to uppercase
    return secret.replace(/[\s-]/g, "").toUpperCase();
  };

  const validateForm = () => {
    const newErrors = {};

    // TOTP Secret validation
    if (!formData.totpSecret.trim()) {
      newErrors.totpSecret = "TOTP secret is required";
    } else {
      const cleanedSecret = cleanTotpSecret(formData.totpSecret);

      if (cleanedSecret.length < 8) {
        newErrors.totpSecret = "TOTP secret must be at least 8 characters";
      } else if (cleanedSecret.length > 128) {
        newErrors.totpSecret = "TOTP secret is too long (max 128 characters)";
      } else if (!isValidBase32(cleanedSecret)) {
        newErrors.totpSecret =
          "Invalid TOTP secret. Must contain only letters A-Z and numbers 2-7";
      }
    }

    // Issuer validation - either select from dropdown or enter custom
    if (!formData.issuer) {
      newErrors.issuer = "Please select an issuer";
    } else if (formData.issuer === "Custom" && !formData.customIssuer.trim()) {
      newErrors.customIssuer = "Custom issuer name is required";
    } else if (
      formData.issuer === "Custom" &&
      formData.customIssuer.trim().length < 2
    ) {
      newErrors.customIssuer = "Issuer must be at least 2 characters";
    } else if (
      formData.issuer === "Custom" &&
      formData.customIssuer.trim().length > 20
    ) {
      newErrors.customIssuer = "Issuer must be at most 20 characters";
    }

    // Nickname validation
    if (!formData.nickname.trim()) {
      newErrors.nickname = "Nickname is required";
    } else if (formData.nickname.trim().length < 2) {
      newErrors.nickname = "Nickname must be at least 2 characters";
    } else if (formData.nickname.trim().length > 20) {
      newErrors.nickname = "Nickname must be at most 20 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("Form submission started...");
    console.log("Form data:", formData);
    console.log("PIN exists:", pinExists);

    // Check PIN first
    if (!pinExists) {
      setApiError("Please setup a PIN before adding tokens");
      setShowPinSetupModal(true);
      return;
    }

    if (!validateForm()) {
      console.log("Form validation failed:", errors);
      return;
    }

    setIsProcessing(true);
    setApiError("");

    try {
      // Determine the issuer name and logo URL
      const issuerName =
        formData.issuer === "Custom"
          ? formData.customIssuer.trim()
          : formData.issuer;

      const nickname = formData.nickname.trim();
      const secret = cleanTotpSecret(formData.totpSecret);

      console.log("Processed values:", { issuerName, nickname, secret });

      let logoUrl = null;

      // Handle logo upload for custom logos
      if (
        formData.issuer === "Custom" &&
        formData.useCustomLogo &&
        customLogoFile
      ) {
        try {
          console.log("Uploading custom logo...");
          const uploadResponse = await totpAPI.uploadLogo(customLogoFile);
          console.log("Logo upload response:", uploadResponse);

          if (uploadResponse && uploadResponse.url) {
            logoUrl = uploadResponse.url;
            console.log("Logo uploaded successfully:", logoUrl);
          }
        } catch (uploadError) {
          console.error("Logo upload failed:", uploadError);
          // Continue without logo but show warning
          setApiError(
            `Warning: Logo upload failed. Token will be created without custom logo.`
          );
        }
      } else if (
        formData.issuer !== "Custom" &&
        selectedLogo &&
        selectedLogo.logo
      ) {
        // For default issuers, use the predefined logo URL
        logoUrl = selectedLogo.logo;
        console.log("Using default logo:", logoUrl);
      }

      console.log("Calling totpAPI.addAccount with:", {
        nickname,
        issuerName,
        secret: secret.substring(0, 10) + "...", // Log partial secret for security
        logoUrl,
      });

      // Call the TOTP API to add the account
      const result = await totpAPI.addAccount(
        nickname,
        issuerName,
        secret,
        logoUrl
      );
      console.log("Add account result:", result);

      setIsProcessing(false);
      setShowSuccess(true);
    } catch (error) {
      console.error("Token addition failed:", error);
      setIsProcessing(false);

      // Provide more specific error messages
      let errorMessage = "Failed to add token";

      if (error.message.includes("401")) {
        errorMessage = "Authentication failed. Please login again.";
      } else if (error.message.includes("403")) {
        errorMessage = "Access denied. Please check your permissions.";
      } else if (
        error.message.includes("network") ||
        error.message.includes("fetch")
      ) {
        errorMessage =
          "Network error. Please check your connection and ensure the backend service is running.";
      } else if (
        error.message.includes("duplicate") ||
        error.message.includes("already exists")
      ) {
        errorMessage = "A token with this nickname and issuer already exists.";
      } else if (error.message) {
        errorMessage = error.message;
      }

      setApiError(errorMessage);
    }
  };

  const resetForm = () => {
    setFormData({
      totpSecret: "",
      issuer: "",
      nickname: "",
      customIssuer: "",
      customLogo: null,
    });
    setSelectedLogo(null);
    setCustomLogoFile(null);
    setQrImage(null);
    setActiveTab("manual");
    setShowSuccess(false);
    setErrors({});
  };

  if (showSuccess) {
    return (
      <div className="add-token-container">
        <div className="add-token-card">
          <div className="success-section">
            <i className="fas fa-check-circle success-icon"></i>
            <h1>Token Added Successfully!</h1>
            <p>Your new TOTP token has been added to your account</p>

            <div className="token-preview">
              <div className="token-logo">
                {selectedLogo?.isCustom ? (
                  <img src={selectedLogo.logo} alt="Custom logo" />
                ) : selectedLogo ? (
                  <div
                    className="success-logo-container"
                    style={{ backgroundColor: selectedLogo.color }}
                  >
                    <img
                      src={selectedLogo.logo}
                      alt={`${selectedLogo.name} logo`}
                      className="success-logo-img"
                      onError={(e) =>
                        handleImageError(e, selectedLogo.name.charAt(0), "24px")
                      }
                    />
                  </div>
                ) : (
                  <span>🔐</span>
                )}
              </div>
              <div className="token-info">
                <h3>{formData.nickname}</h3>
                <p>{formData.issuer || formData.customIssuer}</p>
              </div>
            </div>

            <div className="success-actions">
              <Link to="/dashboard" className="dashboard-button">
                <i className="fas fa-home"></i>
                Go to Dashboard
              </Link>
              <button onClick={resetForm} className="add-another-button">
                <i className="fas fa-plus"></i>
                Add Another Token
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="add-token-container">
      <div className="add-token-card">
        <div className="add-token-header">
          <i className="fas fa-plus-circle add-icon"></i>
          <h1>Add New Token</h1>
          <p>Add a new TOTP token to your account</p>
        </div>

        <div className="method-tabs">
          <button
            className={`tab-button ${activeTab === "manual" ? "active" : ""}`}
            onClick={() => setActiveTab("manual")}
          >
            <i className="fas fa-keyboard"></i>
            Manual Entry
          </button>
          <button
            className={`tab-button ${activeTab === "qr" ? "active" : ""}`}
            onClick={() => setActiveTab("qr")}
          >
            <i className="fas fa-qrcode"></i>
            QR Code
          </button>
        </div>

        <form onSubmit={handleSubmit} className="add-token-form">
          {activeTab === "qr" && (
            <div className="qr-section">
              <div className="qr-upload-area">
                {qrImage ? (
                  <div className="qr-preview">
                    <img src={qrImage} alt="QR Code" />
                    <div className="qr-overlay">
                      {isProcessing ? (
                        <div className="processing">
                          <Skeleton width="24px" height="24px" />
                          <Skeleton variant="text" width="120px" />
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setQrImage(null)}
                          className="remove-qr"
                        >
                          <i className="fas fa-times"></i>
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  <div
                    className="qr-drop-zone"
                    onClick={() => qrInputRef.current?.click()}
                  >
                    <i className="fas fa-qrcode"></i>
                    <h3>Upload QR Code</h3>
                    <p>Click to upload or drag and drop a QR code image</p>
                    <span className="file-hint">Supports JPG, PNG, WebP</span>
                  </div>
                )}
                <input
                  ref={qrInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleQrUpload}
                  className="hidden-input"
                />
              </div>
              {errors.qr && <div className="error-message">{errors.qr}</div>}
            </div>
          )}

          <div className="form-section">
            <div className="form-group">
              <label htmlFor="totpSecret">
                <i className="fas fa-key"></i>
                TOTP Secret Key
              </label>
              <input
                type="text"
                id="totpSecret"
                value={formData.totpSecret}
                onChange={(e) =>
                  handleInputChange("totpSecret", e.target.value)
                }
                placeholder="Enter your TOTP secret key (A-Z, 2-7 only)"
                className={`form-input ${errors.totpSecret ? "error" : ""}`}
                disabled={isProcessing}
              />
              <div className="input-hint">
                <i className="fas fa-info-circle"></i>
                Secret must contain only letters A-Z and numbers 2-7. Spaces and
                hyphens will be removed automatically.
              </div>
              {errors.totpSecret && (
                <div className="error-message">{errors.totpSecret}</div>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="nickname">
                <i className="fas fa-tag"></i>
                Nickname
              </label>
              <input
                type="text"
                id="nickname"
                value={formData.nickname}
                onChange={(e) => handleInputChange("nickname", e.target.value)}
                placeholder="Enter a nickname for this token"
                className={`form-input ${errors.nickname ? "error" : ""}`}
                disabled={isProcessing}
                maxLength={25}
              />
              <div className="input-hint">
                <i className="fas fa-info-circle"></i>
                Choose a unique name to identify this token (2-20 characters)
              </div>
              {errors.nickname && (
                <div className="error-message">{errors.nickname}</div>
              )}
            </div>

            <div className="form-group">
              <label>
                <i className="fas fa-building"></i>
                Issuer
              </label>

              <div className="issuer-selection">
                <div className="issuer-grid">
                  {defaultIssuers.map((issuer) => (
                    <button
                      key={issuer.name}
                      type="button"
                      className={`issuer-card ${
                        formData.issuer === issuer.name ? "selected" : ""
                      }`}
                      onClick={() => handleInputChange("issuer", issuer.name)}
                      disabled={isProcessing}
                    >
                      <div
                        className="issuer-logo"
                        style={{ backgroundColor: issuer.color }}
                      >
                        <img
                          src={issuer.logo}
                          alt={`${issuer.name} logo`}
                          className="issuer-logo-img"
                          onError={(e) =>
                            handleImageError(e, issuer.name.charAt(0), "16px")
                          }
                        />
                      </div>
                      <span>{issuer.name}</span>
                    </button>
                  ))}
                </div>

                {formData.issuer === "Custom" && (
                  <div className="custom-issuer-section">
                    <input
                      type="text"
                      value={formData.customIssuer}
                      onChange={(e) =>
                        handleInputChange("customIssuer", e.target.value)
                      }
                      placeholder="Enter custom issuer name"
                      className={`form-input custom-issuer-input ${
                        errors.customIssuer ? "error" : ""
                      }`}
                      disabled={isProcessing}
                      maxLength={14}
                    />

                    <div className="custom-logo-option">
                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          checked={formData.useCustomLogo}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              useCustomLogo: e.target.checked,
                            }))
                          }
                          disabled={isProcessing}
                        />
                        <span className="checkmark"></span>
                        <span className="label-text">Upload custom logo</span>
                      </label>
                      <small className="help-text">
                        Leave unchecked to use a default icon
                      </small>
                    </div>
                  </div>
                )}
              </div>
              {errors.issuer && (
                <div className="error-message">{errors.issuer}</div>
              )}
              {errors.customIssuer && (
                <div className="error-message">{errors.customIssuer}</div>
              )}
            </div>

            {(formData.issuer !== "Custom" || formData.useCustomLogo) && (
              <div className="form-group">
                <label>
                  <i className="fas fa-image"></i>
                  Logo
                </label>
                <div className="logo-section">
                  <div className="current-logo">
                    <div className="logo-preview">
                      {selectedLogo ? (
                        selectedLogo.isCustom ? (
                          <img src={selectedLogo.logo} alt="Custom logo" />
                        ) : (
                          <div
                            className="preview-logo-container"
                            style={{ backgroundColor: selectedLogo.color }}
                          >
                            <img
                              src={selectedLogo.logo}
                              alt={`${selectedLogo.name} logo`}
                              className="preview-logo-img"
                              onError={(e) =>
                                handleImageError(
                                  e,
                                  selectedLogo.name.charAt(0),
                                  "20px"
                                )
                              }
                            />
                          </div>
                        )
                      ) : (
                        <span>🔐</span>
                      )}
                    </div>
                    <div className="logo-info">
                      <span>
                        {selectedLogo ? selectedLogo.name : "Default"}
                      </span>
                      <small>Current logo</small>
                    </div>
                  </div>

                  {formData.issuer === "Custom" && formData.useCustomLogo && (
                    <button
                      type="button"
                      onClick={() => logoInputRef.current?.click()}
                      className={`upload-logo-button ${
                        isProcessing ? "btn-loading" : ""
                      }`}
                      disabled={isProcessing}
                    >
                      {isProcessing ? (
                        <>
                          <div className="loading-spinner">
                            <i className="ri-loader-4-line rotating"></i>
                          </div>
                          <span className="btn-text">Processing Image</span>
                          <div className="loading-dots">
                            <span></span>
                            <span></span>
                            <span></span>
                          </div>
                        </>
                      ) : (
                        <>
                          <i className="fas fa-upload"></i>
                          Upload Custom Logo
                        </>
                      )}
                    </button>
                  )}

                  <input
                    ref={logoInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleCustomLogoUpload}
                    className="hidden-input"
                  />
                </div>
                {errors.logo && (
                  <div className="error-message">{errors.logo}</div>
                )}
              </div>
            )}
          </div>

          {apiError && (
            <div className="api-error">
              <i className="fas fa-exclamation-triangle"></i>
              {apiError}
            </div>
          )}

          {!pinExists && (
            <div className="pin-required-message">
              <i className="fas fa-lock"></i>
              <span>Please setup a PIN before adding TOTP tokens</span>
              <button
                type="button"
                onClick={() => setShowPinSetupModal(true)}
                className="setup-pin-link"
              >
                Setup PIN
              </button>
            </div>
          )}

          <div className="form-actions">
            <Link to="/dashboard" className="cancel-button">
              <i className="fas fa-times"></i>
              Cancel
            </Link>
            <button
              type="submit"
              disabled={isProcessing || !pinExists}
              className={`submit-button ${isProcessing ? "btn-loading" : ""} ${
                !pinExists ? "btn-disabled" : ""
              }`}
            >
              {isProcessing ? (
                <>
                  <div className="loading-spinner">
                    <i className="ri-loader-4-line rotating"></i>
                  </div>
                  <span className="btn-text">Adding Token</span>
                  <div className="loading-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </>
              ) : !pinExists ? (
                <>
                  <i className="fas fa-lock"></i>
                  Setup PIN Required
                </>
              ) : (
                <>
                  <i className="fas fa-plus"></i>
                  Add Token
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* PIN Setup Modal */}
      <PinSetupModal
        isOpen={showPinSetupModal}
        onClose={async () => {
          setShowPinSetupModal(false);
          // Recheck PIN status after modal closes
          await checkPinStatus();
        }}
        actionType="addToken"
        message="To ensure your TOTP tokens remain secure, you must setup a PIN before adding them."
      />
    </div>
  );
};

export default AddToken;
