import "./styles.css";

console.log("Webpack is working!");

// Page modules
const pageModules = {
    home: function() {
        const div = document.createElement('div');
        div.className = 'page-content';
        div.innerHTML = `
            <div class="hero">
                <h1>Welcome to Bella Vista</h1>
                <p>Experience authentic Italian cuisine in the heart of the city. Our family recipes have been passed down through generations, bringing you the true taste of Italy with every bite.</p>
            </div>
            <div class="restaurant-image">🏛️</div>
            <div style="text-align: center; max-width: 800px; margin: 0 auto;">
                <h2 class="section-title">Our Story</h2>
                <p style="font-size: 1.1rem; color: #666; line-height: 1.8;">
                    Founded in 1952 by the Rossi family, Bella Vista has been serving exceptional Italian cuisine for over 70 years. 
                    Our commitment to using only the finest ingredients and traditional cooking methods ensures every dish tells a story 
                    of passion, heritage, and culinary excellence.
                </p>
            </div>
        `;
        return div;
    },

    menu: function() {
        const div = document.createElement('div');
        div.className = 'page-content';
        div.innerHTML = `
            <h2 class="section-title">Our Menu</h2>
            <div class="menu-grid">
                <div class="menu-item">
                    <h3>Spaghetti Carbonara <span class="price">$18</span></h3>
                    <p>Classic Roman pasta with eggs, pecorino cheese, pancetta, and black pepper. Made with fresh house-made pasta.</p>
                </div>
                <div class="menu-item">
                    <h3>Margherita Pizza <span class="price">$16</span></h3>
                    <p>Traditional Neapolitan pizza with San Marzano tomatoes, fresh mozzarella, basil, and extra virgin olive oil.</p>
                </div>
                <div class="menu-item">
                    <h3>Osso Buco <span class="price">$28</span></h3>
                    <p>Braised veal shanks with vegetables, white wine, and broth. Served with creamy risotto alla milanese.</p>
                </div>
                <div class="menu-item">
                    <h3>Tiramisu <span class="price">$9</span></h3>
                    <p>Classic Italian dessert with ladyfingers, espresso, mascarpone, and cocoa powder. Made fresh daily.</p>
                </div>
                <div class="menu-item">
                    <h3>Seafood Risotto <span class="price">$24</span></h3>
                    <p>Creamy Arborio rice with fresh mussels, clams, shrimp, and calamari in a white wine reduction.</p>
                </div>
                <div class="menu-item">
                    <h3>Bruschetta Trio <span class="price">$12</span></h3>
                    <p>Three varieties: classic tomato basil, ricotta with honey, and mushroom with truffle oil on toasted bread.</p>
                </div>
            </div>
        `;
        return div;
    },

    contact: function() {
        const div = document.createElement('div');
        div.className = 'page-content';
        div.innerHTML = `
            <h2 class="section-title">Contact Us</h2>
            <div class="contact-info">
                <div class="contact-card">
                    <h3>📞 Phone</h3>
                    <p>(555) 123-4567</p>
                    <p>Call us for reservations or takeout orders</p>
                </div>
                <div class="contact-card">
                    <h3>📍 Address</h3>
                    <p>123 Italian Way<br>
                    Little Italy District<br>
                    New York, NY 10013</p>
                </div>
                <div class="contact-card">
                    <h3>🕒 Hours</h3>
                    <p><strong>Monday - Thursday:</strong><br>5:00 PM - 10:00 PM</p>
                    <p><strong>Friday - Saturday:</strong><br>5:00 PM - 11:00 PM</p>
                    <p><strong>Sunday:</strong><br>4:00 PM - 9:00 PM</p>
                </div>
                <div class="contact-card">
                    <h3>✉️ Email</h3>
                    <p>info@bellavista.com</p>
                    <p>We'll respond within 24 hours</p>
                </div>
            </div>
        `;
        return div;
    }
};

// Tab switching logic
function initializeApp() {
    const contentDiv = document.getElementById('content');
    const navButtons = document.querySelectorAll('.nav-btn');

    // Load home page by default
    loadPage('home');

    // Add event listeners to navigation buttons
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            
            // Update active button
            navButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Load the corresponding page
            loadPage(tabName);
        });
    });

    function loadPage(pageName) {
        // Clear current content
        contentDiv.innerHTML = '';
        
        // Load new content
        if (pageModules[pageName]) {
            const pageContent = pageModules[pageName]();
            contentDiv.appendChild(pageContent);
        }
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeApp);