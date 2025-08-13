document.addEventListener('DOMContentLoaded', function() {
    // Tab switching functionality
    const tabLinks = document.querySelectorAll('.profile-nav li');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabLinks.forEach(link => {
        link.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Remove active class from all tabs and contents
            tabLinks.forEach(item => item.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            this.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        });
    });
    
    // Edit profile modal functionality
    const editProfileBtn = document.getElementById('edit-profile');
    const modal = document.getElementById('edit-modal');
    const closeBtn = document.querySelector('.close');
    
    editProfileBtn.addEventListener('click', function() {
        modal.style.display = 'flex';
    });
    
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    // Profile form submission
    const profileForm = document.getElementById('profile-form');
    
    profileForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Update profile information with form values
        document.getElementById('profile-name').textContent = document.getElementById('edit-name').value;
        document.getElementById('profile-title').textContent = document.getElementById('edit-title').value;
        document.getElementById('profile-location').textContent = document.getElementById('edit-location').value;
        document.getElementById('about-text').textContent = document.getElementById('edit-about').value;
        document.getElementById('work-info').textContent = document.getElementById('edit-work').value;
        document.getElementById('education-info').textContent = document.getElementById('edit-education').value;
        
        // Close the modal
        modal.style.display = 'none';
        
        // Show success message
        alert('Profile updated successfully!');
    });
    
    // Change cover photo button
    const changeCoverBtn = document.getElementById('change-cover');
    changeCoverBtn.addEventListener('click', function(e) {
        e.preventDefault();
        alert('Feature coming soon! This would open a file picker to change the cover photo.');
    });
    
    // Change profile photo button
    const changePhotoBtn = document.getElementById('change-photo');
    changePhotoBtn.addEventListener('click', function(e) {
        e.preventDefault();
        alert('Feature coming soon! This would open a file picker to change the profile photo.');
    });
    
    // Settings form submission
    const settingsForm = document.querySelector('.settings-form');
    if (settingsForm) {
        settingsForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Settings saved successfully!');
        });
    }
    
    // Randomize profile data on page load for demo purposes
    const randomizeBtn = document.createElement('button');
    randomizeBtn.textContent = 'Randomize Profile (Demo)';
    randomizeBtn.style.position = 'fixed';
    randomizeBtn.style.bottom = '20px';
    randomizeBtn.style.right = '20px';
    randomizeBtn.style.padding = '10px 15px';
    randomizeBtn.style.backgroundColor = '#4CAF50';
    randomizeBtn.style.color = 'white';
    randomizeBtn.style.border = 'none';
    randomizeBtn.style.borderRadius = '4px';
    randomizeBtn.style.cursor = 'pointer';
    randomizeBtn.style.zIndex = '1000';
    document.body.appendChild(randomizeBtn);
    
    const names = ['Alex Johnson', 'Sarah Williams', 'Michael Brown', 'Emily Davis', 'David Wilson'];
    const titles = ['Web Developer', 'UX Designer', 'Software Engineer', 'Data Scientist', 'Product Manager'];
    const locations = ['New York, NY', 'San Francisco, CA', 'Chicago, IL', 'Austin, TX', 'Seattle, WA'];
    const companies = ['Google', 'Facebook', 'Amazon', 'Microsoft', 'Apple'];
    const universities = ['Harvard University', 'MIT', 'Stanford University', 'UC Berkeley', 'Princeton University'];
    
    randomizeBtn.addEventListener('click', function() {
        const randomName = names[Math.floor(Math.random() * names.length)];
        const randomTitle = titles[Math.floor(Math.random() * titles.length)];
        const randomLocation = locations[Math.floor(Math.random() * locations.length)];
        const randomCompany = companies[Math.floor(Math.random() * companies.length)];
        const randomUniversity = universities[Math.floor(Math.random() * universities.length)];
        
        // Update displayed profile
        document.getElementById('profile-name').textContent = randomName;
        document.getElementById('profile-title').textContent = randomTitle;
        document.getElementById('profile-location').textContent = randomLocation;
        document.getElementById('work-info').textContent = `Senior Developer at ${randomCompany}`;
        document.getElementById('education-info').textContent = `Computer Science, ${randomUniversity}`;
        document.getElementById('lives-in').textContent = randomLocation.split(',')[0];
        
        // Update form fields in case modal is opened
        document.getElementById('edit-name').value = randomName;
        document.getElementById('edit-title').value = randomTitle;
        document.getElementById('edit-location').value = randomLocation;
        document.getElementById('edit-work').value = `Senior Developer at ${randomCompany}`;
        document.getElementById('edit-education').value = `Computer Science, ${randomUniversity}`;
        
        // Change profile image randomly
        const gender = Math.random() > 0.5 ? 'men' : 'women';
        const randomId = Math.floor(Math.random() * 100);
        document.getElementById('profile-img').src = `https://randomuser.me/api/portraits/${gender}/${randomId}.jpg`;
    });
});