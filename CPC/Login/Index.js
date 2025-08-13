
    // Navbar functionality
    const toggleButton = document.getElementById('toggle-btn');
    const sidebar = document.getElementById('sidebar');

    function toggleSidebar() {
      sidebar.classList.toggle('close');
      toggleButton.classList.toggle('rotate');
      closeAllSubMenus();
    }

    function toggleSubMenu(button) {
      if(!button.nextElementSibling.classList.contains('show')) {
        closeAllSubMenus();
      }
      button.nextElementSibling.classList.toggle('show');
      button.classList.toggle('rotate');

      if(sidebar.classList.contains('close')) {
        sidebar.classList.toggle('close');
        toggleButton.classList.toggle('rotate');
      }
    }

    function closeAllSubMenus() {
      Array.from(sidebar.getElementsByClassName('show')).forEach(ul => {
        ul.classList.remove('show');
        ul.previousElementSibling.classList.remove('rotate');
      });
    }

    // Login functionality
    document.addEventListener('DOMContentLoaded', function() {
      // Session management
      if (localStorage.getItem('userToken')) {
        window.location.href = 'dashboard.html';
      }
      
      // Login attempts tracking
      let loginAttempts = localStorage.getItem('loginAttempts') || 0;
      const maxAttempts = 5;
      const lockoutTime = 5 * 60 * 1000; // 5 minutes in milliseconds
      
      // Check if account is locked
      const lastAttemptTime = localStorage.getItem('lastAttemptTime');
      if (lastAttemptTime && (Date.now() - lastAttemptTime < lockoutTime) && loginAttempts >= maxAttempts) {
        displayAccountLocked();
        return;
      }
      
      // Form elements
      const form = document.getElementById('form');
      const emailInput = document.getElementById('email-input');
      const passwordInput = document.getElementById('password-input');
      const errorMessage = document.getElementById('error-message');
      const successMessage = document.getElementById('success-message');
      const accountLocked = document.getElementById('account-locked');
      const forgotPassword = document.getElementById('forgot-password');
      const securityQuestion = document.getElementById('security-question');
      const resetOptions = document.getElementById('reset-options');
      const emailReset = document.getElementById('email-reset');
      const securityReset = document.getElementById('security-reset');
      const loginBtn = document.getElementById('login-btn');
      
      // Social login buttons
      const googleLogin = document.getElementById('google-login');
      const facebookLogin = document.getElementById('facebook-login');
      const twitterLogin = document.getElementById('twitter-login');
      
      // Mock user data (in a real app, this would come from a server)
      const users = [
        {
          email: 'user@example.com',
          password: 'Password123',
          securityQuestion: 'What is your pet\'s name?',
          securityAnswer: 'Fluffy',
          token: 'mock-user-token-123'
        }
      ];
      
      // Form submission
      form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = emailInput.value.trim();
        const password = passwordInput.value;
        
        // Validate inputs
        if (!email || !password) {
          showError('Please fill in all fields');
          return;
        }
        
        // Check if account is locked
        if (loginAttempts >= maxAttempts) {
          const lastAttemptTime = localStorage.getItem('lastAttemptTime');
          if (Date.now() - lastAttemptTime < lockoutTime) {
            displayAccountLocked();
            return;
          } else {
            // Lockout period has expired
            loginAttempts = 0;
            localStorage.setItem('loginAttempts', loginAttempts);
            accountLocked.textContent = '';
          }
        }
        
        // Find user
        const user = users.find(u => u.email === email);
        
        if (!user) {
          incrementAttempts();
          showError('Invalid email or password');
          return;
        }
        
        // Check password
        if (user.password !== password) {
          incrementAttempts();
          showError('Invalid email or password');
          return;
        }
        
        // Successful login
        loginAttempts = 0;
        localStorage.setItem('loginAttempts', loginAttempts);
        localStorage.setItem('userToken', user.token);
        
        // Redirect to dashboard
        window.location.href = 'dashboard.html';
      });
      
      // Forgot password flow
      forgotPassword.addEventListener('click', function(e) {
        e.preventDefault();
        const email = emailInput.value.trim();
        
        if (!email) {
          showError('Please enter your email first');
          return;
        }
        
        const user = users.find(u => u.email === email);
        
        if (!user) {
          showError('No account found with that email');
          return;
        }
        
        resetOptions.style.display = 'block';
      });
      
      // Email reset option
      emailReset.addEventListener('click', function(e) {
        e.preventDefault();
        showSuccess('Password reset link sent to your email');
        resetOptions.style.display = 'none';
      });
      
      // Security question option
      securityReset.addEventListener('click', function(e) {
        e.preventDefault();
        const user = users.find(u => u.email === emailInput.value.trim());
        
        if (user) {
          securityQuestion.style.display = 'block';
          securityQuestion.querySelector('input').placeholder = user.securityQuestion;
          resetOptions.style.display = 'none';
        }
      });
      
      // Security question submission
      securityQuestion.addEventListener('submit', function(e) {
        e.preventDefault();
        const answer = document.getElementById('security-answer').value.trim();
        const user = users.find(u => u.email === emailInput.value.trim());
        
        if (user && answer.toLowerCase() === user.securityAnswer.toLowerCase()) {
          showSuccess('Your password has been reset to "TempPassword123"');
          securityQuestion.style.display = 'none';
        } else {
          showError('Incorrect answer');
        }
      });
      
      // Social login handlers
      googleLogin.addEventListener('click', function(e) {
        e.preventDefault();
        initiateSocialLogin('google');
      });
      
      facebookLogin.addEventListener('click', function(e) {
        e.preventDefault();
        initiateSocialLogin('facebook');
      });
      
      twitterLogin.addEventListener('click', function(e) {
        e.preventDefault();
        initiateSocialLogin('twitter');
      });
      
      // Helper functions
      function showError(message) {
        errorMessage.textContent = message;
        successMessage.textContent = '';
      }
      
      function showSuccess(message) {
        successMessage.textContent = message;
        errorMessage.textContent = '';
      }
      
      function incrementAttempts() {
        loginAttempts++;
        localStorage.setItem('loginAttempts', loginAttempts);
        localStorage.setItem('lastAttemptTime', Date.now());
        
        if (loginAttempts >= maxAttempts) {
          displayAccountLocked();
        } else {
          showError(`Invalid credentials. ${maxAttempts - loginAttempts} attempts remaining.`);
        }
      }
      
      function displayAccountLocked() {
        const lastAttemptTime = localStorage.getItem('lastAttemptTime');
        const timeLeft = Math.ceil((lockoutTime - (Date.now() - lastAttemptTime)) / 60000);
        
        accountLocked.textContent = `Account locked. Try again in ${timeLeft} minutes.`;
        loginBtn.disabled = true;
      }
      
      function initiateSocialLogin(provider) {
        // In a real app, this would redirect to the provider's OAuth endpoint
        showSuccess(`Redirecting to ${provider} login...`);
        
        // Mock successful social login after delay
        setTimeout(() => {
          localStorage.setItem('userToken', `mock-${provider}-token-456`);
          window.location.href = 'dashboard.html';
        }, 1500);
      }
    });