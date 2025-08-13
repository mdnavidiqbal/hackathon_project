
        // Sample event data
        const events = [
            {
                id: 1,
                title: "Tech Conference 2023",
                date: "2023-11-15T09:00:00",
                location: "Convention Center, Main Hall",
                description: "Annual technology conference featuring the latest trends in AI, blockchain, and cloud computing. Join industry leaders for keynotes, workshops, and networking opportunities.",
                category: "conference",
                image: "https://source.unsplash.com/random/600x400/?conference"
            },
            {
                id: 2,
                title: "Web Development Workshop",
                date: "2023-10-20T13:00:00",
                location: "Innovation Hub, Room 302",
                description: "Hands-on workshop covering modern web development techniques including React, Node.js, and responsive design principles. Suitable for beginners and intermediate developers.",
                category: "workshop",
                image: "https://source.unsplash.com/random/600x400/?coding"
            },
            {
                id: 3,
                title: "Leadership Seminar",
                date: "2023-12-05T10:30:00",
                location: "Business School Auditorium",
                description: "Interactive seminar on effective leadership strategies in the modern workplace. Learn from experienced executives and participate in group exercises.",
                category: "seminar",
                image: "https://source.unsplash.com/random/600x400/?leadership"
            },
            {
                id: 4,
                title: "Company Holiday Party",
                date: "2023-12-15T18:00:00",
                location: "Grand Hotel Ballroom",
                description: "Annual company holiday celebration with dinner, dancing, and awards ceremony. Dress code: Festive attire. Plus ones welcome!",
                category: "social",
                image: "https://source.unsplash.com/random/600x400/?party"
            }
        ];

        // DOM Elements
        const eventListingSection = document.getElementById('event-listing');
        const eventDetailSection = document.getElementById('event-detail');
        const eventListContainer = document.querySelector('.event-list');
        const backToListBtn = document.getElementById('back-to-list');
        const adminControls = document.getElementById('admin-controls');
        const detailAdminControls = document.getElementById('detail-admin-controls');
        const detailAdminActions = document.getElementById('detail-admin-actions');
        const createEventBtn = document.getElementById('create-event-btn');
        const editEventBtn = document.getElementById('edit-event-btn');
        const cancelEventBtn = document.getElementById('cancel-event-btn');
        const registerBtn = document.getElementById('register-btn');
        const eventModal = document.getElementById('event-modal');
        const notificationModal = document.getElementById('notification-modal');
        const sendNotificationBtn = document.getElementById('send-notification-btn');
        const closeModalButtons = document.querySelectorAll('.close-modal');
        const cancelFormBtn = document.getElementById('cancel-form');
        const eventForm = document.getElementById('event-form');
        const notificationForm = document.getElementById('notification-form');
        const cancelNotificationBtn = document.getElementById('cancel-notification');

        // State variables
        let isAdmin = true; // Change to false for regular user view
        let currentEventId = null;

        // Initialize the app
        function init() {
            renderEventList();
            setupEventListeners();
            
            // Show admin controls if user is admin
            if (isAdmin) {
                adminControls.style.display = 'block';
                detailAdminControls.style.display = 'block';
                detailAdminActions.style.display = 'block';
            }
        }

        // Render event list
        function renderEventList(filteredEvents = events) {
            eventListContainer.innerHTML = '';
            
            filteredEvents.forEach(event => {
                const eventDate = new Date(event.date);
                const formattedDate = eventDate.toLocaleDateString('en-US', {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                });
                
                const eventCard = document.createElement('div');
                eventCard.className = 'event-card';
                eventCard.innerHTML = `
                    <div class="event-image" style="background-image: url('${event.image}')"></div>
                    <div class="event-content">
                        <h3 class="event-title">${event.title}</h3>
                        <div class="event-meta">
                            <div class="event-date">
                                <i class="fas fa-calendar-alt"></i> ${formattedDate}
                            </div>
                            <div class="event-location">
                                <i class="fas fa-map-marker-alt"></i> ${event.location}
                            </div>
                        </div>
                        <p class="event-description">${event.description.substring(0, 100)}...</p>
                        <div class="event-actions">
                            <span class="event-category">${event.category}</span>
                            <button class="btn btn-primary btn-sm view-detail" data-id="${event.id}">View Details</button>
                        </div>
                    </div>
                `;
                
                eventListContainer.appendChild(eventCard);
            });
            
            // Add event listeners to view detail buttons
            document.querySelectorAll('.view-detail').forEach(button => {
                button.addEventListener('click', (e) => {
                    const eventId = parseInt(e.target.getAttribute('data-id'));
                    showEventDetail(eventId);
                });
            });
        }

        // Show event detail
        function showEventDetail(eventId) {
            const event = events.find(e => e.id === eventId);
            if (!event) return;
            
            currentEventId = eventId;
            
            const eventDate = new Date(event.date);
            const formattedDate = eventDate.toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'long',
                day: 'numeric',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
            
            document.getElementById('detail-title').textContent = event.title;
            document.getElementById('detail-date').textContent = formattedDate;
            document.getElementById('detail-location').textContent = event.location;
            document.getElementById('detail-description').textContent = event.description;
            document.getElementById('detail-category').textContent = event.category.charAt(0).toUpperCase() + event.category.slice(1);
            document.getElementById('detail-image').style.backgroundImage = `url('${event.image}')`;
            
            eventListingSection.style.display = 'none';
            eventDetailSection.style.display = 'block';
        }

        // Show event list
        function showEventList() {
            eventDetailSection.style.display = 'none';
            eventListingSection.style.display = 'block';
            currentEventId = null;
        }

        // Open event modal for creating new event
        function openCreateEventModal() {
            document.getElementById('modal-title').textContent = 'Create New Event';
            document.getElementById('event-id').value = '';
            document.getElementById('event-name').value = '';
            document.getElementById('event-date').value = '';
            document.getElementById('event-location').value = '';
            document.getElementById('event-category').value = 'conference';
            document.getElementById('event-image').value = '';
            document.getElementById('event-description').value = '';
            
            eventModal.style.display = 'flex';
        }

        // Open event modal for editing existing event
        function openEditEventModal() {
            if (!currentEventId) return;
            
            const event = events.find(e => e.id === currentEventId);
            if (!event) return;
            
            document.getElementById('modal-title').textContent = 'Edit Event';
            document.getElementById('event-id').value = event.id;
            document.getElementById('event-name').value = event.title;
            
            // Format date for datetime-local input
            const eventDate = new Date(event.date);
            const formattedDate = eventDate.toISOString().slice(0, 16);
            document.getElementById('event-date').value = formattedDate;
            
            document.getElementById('event-location').value = event.location;
            document.getElementById('event-category').value = event.category;
            document.getElementById('event-image').value = event.image;
            document.getElementById('event-description').value = event.description;
            
            eventModal.style.display = 'flex';
        }

        // Save event (create or update)
        function saveEvent(eventData) {
            if (eventData.id) {
                // Update existing event
                const index = events.findIndex(e => e.id === eventData.id);
                if (index !== -1) {
                    events[index] = {
                        ...events[index],
                        title: eventData.title,
                        date: eventData.date,
                        location: eventData.location,
                        category: eventData.category,
                        image: eventData.image,
                        description: eventData.description
                    };
                }
            } else {
                // Create new event
                const newId = events.length > 0 ? Math.max(...events.map(e => e.id)) + 1 : 1;
                const newEvent = {
                    id: newId,
                    title: eventData.title,
                    date: eventData.date,
                    location: eventData.location,
                    description: eventData.description,
                    category: eventData.category,
                    image: eventData.image || 'https://source.unsplash.com/random/600x400/?event'
                };
                events.push(newEvent);
            }
            
            renderEventList();
            if (currentEventId) {
                showEventDetail(eventData.id || currentEventId);
            }
        }

        // Cancel event
        function cancelEvent() {
            if (!currentEventId) return;
            
            if (confirm('Are you sure you want to cancel this event?')) {
                const index = events.findIndex(e => e.id === currentEventId);
                if (index !== -1) {
                    events.splice(index, 1);
                    showEventList();
                }
            }
        }

        // Register for event
        function registerForEvent() {
            alert('Thank you for registering for this event! You will receive confirmation details shortly.');
        }

        // Open notification modal
        function openNotificationModal() {
            if (!currentEventId) return;
            
            const event = events.find(e => e.id === currentEventId);
            if (!event) return;
            
            document.getElementById('notification-subject').value = `Update: ${event.title}`;
            document.getElementById('notification-message').value = `This is a notification regarding the event "${event.title}" scheduled for ${new Date(event.date).toLocaleDateString()}.`;
            
            notificationModal.style.display = 'flex';
        }

        // Send notification
        function sendNotification(notificationData) {
            alert(`Notification sent successfully to all attendees!\n\nSubject: ${notificationData.subject}\n\nMessage: ${notificationData.message}\n\nDelivery: ${notificationData.type}`);
        }

        // Setup event listeners
        function setupEventListeners() {
            // Navigation
            backToListBtn.addEventListener('click', showEventList);
            
            // Admin actions
            createEventBtn.addEventListener('click', openCreateEventModal);
            editEventBtn.addEventListener('click', openEditEventModal);
            cancelEventBtn.addEventListener('click', cancelEvent);
            document.getElementById('detail-edit-btn').addEventListener('click', openEditEventModal);
            document.getElementById('detail-cancel-btn').addEventListener('click', cancelEvent);
            
            // User actions
            registerBtn.addEventListener('click', registerForEvent);
            
            // Modals
            closeModalButtons.forEach(button => {
                button.addEventListener('click', () => {
                    eventModal.style.display = 'none';
                    notificationModal.style.display = 'none';
                });
            });
            
            cancelFormBtn.addEventListener('click', () => {
                eventModal.style.display = 'none';
            });
            
            cancelNotificationBtn.addEventListener('click', () => {
                notificationModal.style.display = 'none';
            });
            
            // Forms
            eventForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                const eventData = {
                    id: document.getElementById('event-id').value ? parseInt(document.getElementById('event-id').value) : null,
                    title: document.getElementById('event-name').value,
                    date: document.getElementById('event-date').value,
                    location: document.getElementById('event-location').value,
                    category: document.getElementById('event-category').value,
                    image: document.getElementById('event-image').value,
                    description: document.getElementById('event-description').value
                };
                
                saveEvent(eventData);
                eventModal.style.display = 'none';
            });
            
            notificationForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                const notificationData = {
                    subject: document.getElementById('notification-subject').value,
                    message: document.getElementById('notification-message').value,
                    type: document.getElementById('notification-type').value
                };
                
                sendNotification(notificationData);
                notificationModal.style.display = 'none';
            });
            
            sendNotificationBtn.addEventListener('click', openNotificationModal);
            
            // Filter events
            document.getElementById('category-filter').addEventListener('change', (e) => {
                const category = e.target.value;
                if (category === 'all') {
                    renderEventList(events);
                } else {
                    const filteredEvents = events.filter(event => event.category === category);
                    renderEventList(filteredEvents);
                }
            });
            
            document.getElementById('date-filter').addEventListener('change', (e) => {
                const selectedDate = new Date(e.target.value);
                if (isNaN(selectedDate.getTime())) {
                    renderEventList(events);
                } else {
                    const filteredEvents = events.filter(event => {
                        const eventDate = new Date(event.date);
                        return eventDate.toDateString() === selectedDate.toDateString();
                    });
                    renderEventList(filteredEvents);
                }
            });
            
            // Close modals when clicking outside
            window.addEventListener('click', (e) => {
                if (e.target === eventModal) {
                    eventModal.style.display = 'none';
                }
                if (e.target === notificationModal) {
                    notificationModal.style.display = 'none';
                }
            });
        }

        // Initialize the app
        document.addEventListener('DOMContentLoaded', init);