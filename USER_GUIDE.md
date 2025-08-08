# Secure2FA Frontend Application - User Guide

## Overview

Secure2FA is a modern React-based web application that provides an intuitive interface for managing two-factor authentication (2FA) with TOTP (Time-based One-Time Password) support. Built with modern web technologies for a seamless user experience.

## Features

### 🔐 Authentication & Security

- **Secure Login**: JWT-based authentication with 2FA support
- **User Registration**: Easy account creation with email verification
- **Password Management**: Secure password reset and change functionality
- **Session Management**: Automatic token refresh and secure logout
- **Remember Me**: Optional persistent login sessions

### 📱 TOTP Management

- **QR Code Display**: Visual QR codes for authenticator app setup
- **Real-time Codes**: Live TOTP code generation with countdown timers
- **Multiple Accounts**: Manage multiple 2FA accounts in one place
- **Backup Codes**: Generate and manage recovery codes
- **Code Verification**: Test and verify TOTP codes

### 🎨 User Interface

- **Modern Design**: Clean, intuitive Material-UI based interface
- **Responsive Layout**: Optimized for desktop, tablet, and mobile
- **Dark/Light Theme**: Theme switching with system preference detection
- **Accessibility**: WCAG 2.1 compliant with screen reader support
- **Progressive Web App**: Installable with offline capabilities

### 👤 Profile Management

- **Profile Updates**: Manage personal information and preferences
- **Avatar Upload**: Custom profile pictures with Cloudinary integration
- **Security Settings**: Configure security preferences and 2FA options
- **Activity History**: View login history and security events

## Getting Started

### System Requirements

- **Modern Browser**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **JavaScript**: Must be enabled for full functionality
- **Internet Connection**: Required for initial setup and synchronization
- **Camera**: Optional (for QR code scanning features)

### Creating Your Account

#### 1. Registration Process

1. Visit the Secure2FA website
2. Click "Sign Up" or "Create Account"
3. Fill in the registration form:
   ```
   Full Name: [Your full name]
   Username: [Choose a unique username]
   Email: [Your email address]
   Password: [Strong password - see requirements below]
   Confirm Password: [Re-enter your password]
   ```
4. Click "Create Account"
5. Check your email for verification code
6. Enter the 6-digit verification code
7. Complete profile setup

#### Password Requirements

- Minimum 8 characters
- At least one uppercase letter (A-Z)
- At least one lowercase letter (a-z)
- At least one number (0-9)
- At least one special character (!@#$%^&\*)

#### 2. Email Verification

- Check your inbox for verification email
- Click the verification link or enter the 6-digit code
- If you don't receive the email, check spam folder
- Use "Resend Email" if needed

### First Login

#### 1. Login Process

1. Navigate to the login page
2. Enter your username/email and password
3. Click "Sign In"
4. Complete 2FA verification if enabled
5. Access your dashboard

#### 2. Dashboard Overview

Your dashboard provides:

- **Quick Stats**: Overview of your 2FA accounts
- **Recent Activity**: Latest login and security events
- **TOTP Accounts**: List of configured authenticator accounts
- **Security Status**: Current security settings and recommendations

## Managing TOTP Accounts

### Adding Your First TOTP Account

#### Method 1: QR Code Setup

1. Click "Add Account" or the "+" button
2. Select "Scan QR Code"
3. Point your phone's camera at the QR code displayed
4. The account will be automatically configured
5. Enter a friendly name for the account
6. Save the account

#### Method 2: Manual Entry

1. Click "Add Account"
2. Select "Manual Entry"
3. Fill in the account details:
   ```
   Account Name: [e.g., "Gmail", "GitHub", "Work VPN"]
   Secret Key: [Provided by the service]
   Issuer: [Service provider name - optional]
   ```
4. Configure advanced settings if needed:
   ```
   Algorithm: SHA-1 (default), SHA-256, or SHA-512
   Digits: 6 (default) or 8
   Period: 30 seconds (default), 15, or 60
   ```
5. Click "Add Account"

### Managing Existing Accounts

#### Viewing TOTP Codes

- **Current Code**: Displayed prominently with large, easy-to-read font
- **Countdown Timer**: Visual progress bar showing time remaining
- **Next Code Preview**: See what the next code will be (optional setting)
- **Copy to Clipboard**: One-click copy functionality

#### Account Actions

Each account card provides quick actions:

- **Copy Code**: Copy current TOTP code to clipboard
- **Edit**: Modify account name and settings
- **Test**: Verify the code works with the service
- **Export**: Export account data (encrypted)
- **Delete**: Remove account (with confirmation)

#### Organizing Accounts

- **Custom Names**: Give accounts memorable names
- **Favorites**: Mark frequently used accounts as favorites
- **Search**: Quickly find accounts by name or issuer
- **Sort Options**: Sort by name, date added, or usage frequency

## Security Features

### Two-Factor Authentication Setup

#### Enabling 2FA for Your Account

1. Go to Settings > Security
2. Click "Enable Two-Factor Authentication"
3. Choose your authentication method:
   - **Authenticator App**: Use Google Authenticator, Authy, etc.
   - **SMS**: Receive codes via text message
   - **Email**: Receive codes via email
4. Follow the setup instructions
5. Save backup codes in a secure location

#### Backup Codes

- **Generation**: Automatically generated during 2FA setup
- **Usage**: Each code can only be used once
- **Storage**: Store in a secure location (password manager, safe)
- **Regeneration**: Generate new codes when running low

### Password Security

#### Changing Your Password

1. Navigate to Settings > Security
2. Click "Change Password"
3. Enter your current password
4. Enter your new password (must meet requirements)
5. Confirm your new password
6. Click "Update Password"

#### Password Reset

If you forget your password:

1. Click "Forgot Password" on login page
2. Enter your email address
3. Check your email for reset instructions
4. Click the reset link in the email
5. Enter your new password
6. Confirm the password change

### Account Security

#### Session Management

- **Active Sessions**: View all logged-in devices and locations
- **Remote Logout**: Sign out from other devices
- **Session Timeout**: Automatic logout after inactivity
- **Concurrent Sessions**: Limit number of simultaneous logins

#### Security Monitoring

- **Login Alerts**: Email notifications for new device logins
- **Suspicious Activity**: Alerts for unusual access patterns
- **Failed Login Attempts**: Monitor and alert on failed login attempts
- **IP Restrictions**: Optional IP address whitelisting

## User Interface Guide

### Navigation

#### Main Menu

- **Dashboard**: Home page with overview and quick access
- **Accounts**: Manage your TOTP accounts
- **Settings**: User preferences and security settings
- **Profile**: Personal information and avatar
- **Help**: Documentation, tutorials, and support

#### Quick Actions

- **Add Account**: Quick access to add new 2FA accounts
- **Search**: Find accounts quickly
- **Refresh**: Update TOTP codes
- **Settings**: Access user preferences

### Customization

#### Theme Settings

1. Go to Settings > Appearance
2. Choose your preferred theme:
   - **Light Theme**: Traditional light interface
   - **Dark Theme**: Dark mode for low-light environments
   - **System**: Follow your device's theme setting
   - **Auto**: Switch automatically based on time of day

#### Display Options

- **Code Size**: Adjust TOTP code text size
- **Countdown Style**: Choose progress bar or numerical countdown
- **Layout Density**: Compact or comfortable spacing
- **Animation Speed**: Control interface animation speed

#### Accessibility Features

- **High Contrast**: Enhanced contrast for better visibility
- **Large Text**: Increased font sizes for better readability
- **Screen Reader**: Full screen reader compatibility
- **Keyboard Navigation**: Complete keyboard-only navigation
- **Reduced Motion**: Minimize animations for motion sensitivity

### Mobile Experience

#### Responsive Design

- **Touch-Friendly**: Large touch targets and intuitive gestures
- **Swipe Actions**: Swipe to copy codes or access actions
- **Pull to Refresh**: Refresh codes with pull gesture
- **Mobile Navigation**: Optimized menu and navigation for mobile

#### Progressive Web App (PWA)

- **Install to Home Screen**: Add app icon to your phone's home screen
- **Offline Access**: View saved codes even without internet
- **Push Notifications**: Receive security alerts and updates
- **Background Sync**: Automatic synchronization when online

## Data Management

### Backup and Sync

#### Local Backup

1. Go to Settings > Data Management
2. Click "Export Data"
3. Choose export format:
   - **JSON**: Complete data export
   - **CSV**: Spreadsheet-compatible format
   - **Encrypted**: Password-protected backup
4. Save the backup file securely

#### Data Import

1. Go to Settings > Data Management
2. Click "Import Data"
3. Select your backup file
4. Enter decryption password (if encrypted)
5. Review accounts to import
6. Confirm import

#### Cloud Synchronization (Premium Feature)

- **Automatic Backup**: Regular encrypted backups to secure cloud storage
- **Cross-Device Sync**: Access your accounts on multiple devices
- **Version History**: Restore from previous backup versions
- **End-to-End Encryption**: Your data is encrypted before uploading

### Privacy and Data Protection

#### Data Storage

- **Local Storage**: TOTP secrets stored locally on your device
- **Encryption**: All sensitive data encrypted with AES-256
- **No Cloud Storage**: Secrets never stored on external servers (unless premium sync enabled)
- **Data Portability**: Export your data at any time

#### Privacy Controls

- **Analytics**: Opt-out of usage analytics
- **Crash Reports**: Choose whether to send crash reports
- **Feature Usage**: Control data sharing for feature improvement
- **Marketing**: Opt-out of marketing communications

## Troubleshooting

### Common Issues

#### Login Problems

**Issue**: Cannot log in to account
**Solutions**:

1. Verify username/email and password
2. Check if account is verified (check email)
3. Try password reset if needed
4. Clear browser cache and cookies
5. Try different browser or incognito mode

#### TOTP Code Issues

**Issue**: Generated codes are not working
**Solutions**:

1. Check device time synchronization
2. Verify secret key was entered correctly
3. Ensure algorithm and settings match
4. Try manual time correction in authenticator app
5. Use backup codes if available

#### Sync Problems

**Issue**: Data not syncing across devices
**Solutions**:

1. Check internet connection
2. Verify you're logged into same account
3. Manually trigger sync in settings
4. Clear app cache and re-login
5. Check if sync is enabled in settings

#### Browser Compatibility

**Issue**: App not working properly in browser
**Solutions**:

1. Update to latest browser version
2. Enable JavaScript
3. Clear browser cache and data
4. Disable browser extensions temporarily
5. Try different browser

### Performance Optimization

#### App Performance

- **Clear Cache**: Regularly clear app cache for optimal performance
- **Update Browser**: Keep browser updated for best compatibility
- **Close Tabs**: Limit open tabs if experiencing slowdowns
- **Memory Usage**: Monitor and manage browser memory usage

#### Network Issues

- **Slow Loading**: Check internet connection speed
- **Timeout Errors**: Verify network stability
- **Offline Mode**: Use PWA offline features when available
- **Retry Logic**: App automatically retries failed requests

## Support and Resources

### Getting Help

#### Built-in Help

- **Help Center**: Comprehensive guides and FAQs
- **Interactive Tutorials**: Step-by-step guided tours
- **Tooltips**: Contextual help throughout the interface
- **Keyboard Shortcuts**: Quick access to common actions

#### Community Support

- **User Forum**: Community-driven support and discussions
- **Knowledge Base**: Searchable documentation and guides
- **Video Tutorials**: Visual guides for common tasks
- **Best Practices**: Security recommendations and tips

### Contact Support

#### Support Channels

- **Email Support**: support@secure2fa.com
- **Live Chat**: Available for premium users
- **GitHub Issues**: Technical issues and feature requests
- **Twitter**: @Secure2FA for updates and quick questions

#### When Contacting Support

Please provide:

- Your username (not password)
- Browser and version
- Description of the issue
- Steps to reproduce the problem
- Any error messages received

### Updates and Changelog

#### Automatic Updates

- **Background Updates**: App updates automatically
- **Update Notifications**: Alerts for major new features
- **Version History**: View changelog in app settings
- **Beta Program**: Join beta testing for early access

#### Release Schedule

- **Security Updates**: Immediate deployment for security fixes
- **Bug Fixes**: Weekly releases for non-critical fixes
- **Feature Updates**: Monthly releases for new features
- **Major Versions**: Quarterly major releases

## Tips and Best Practices

### Security Best Practices

1. **Use Strong Passwords**: Follow password requirements strictly
2. **Enable 2FA**: Always enable two-factor authentication
3. **Regular Backups**: Export your data regularly
4. **Keep Updated**: Always use the latest version
5. **Secure Device**: Keep your device secure and updated

### Usage Tips

1. **Organize Accounts**: Use clear, descriptive names
2. **Test Codes**: Verify codes work before relying on them
3. **Backup Codes**: Keep backup codes in multiple secure locations
4. **Regular Review**: Periodically review and clean up old accounts
5. **Security Monitoring**: Monitor login activity regularly

For the latest updates and documentation, visit: https://docs.secure2fa.com
