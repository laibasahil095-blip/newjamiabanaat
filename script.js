/**
 * Jamia Anwar-ul-Uloom Qasmiya for Girls
 * Main Interactivity Script
 */

function openPage(pageId, element) {
    // 1. Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // 2. Show the selected page
    const activePage = document.getElementById(pageId);
    if (activePage) {
        activePage.classList.add('active');
        // Re-trigger animations
        activePage.classList.remove('fade-in');
        void activePage.offsetWidth; // Trigger reflow
        activePage.classList.add('fade-in');
    }

    // 3. Update sidebar active state
    if (element) {
        const menuItems = document.querySelectorAll('.sidebar-menu li');
        menuItems.forEach(item => {
            item.classList.remove('active');
        });
        element.classList.add('active');
    } else {
        // Find element by data or matching id if called from button
        const sidebarLink = document.querySelector(`.sidebar-menu li[onclick*="'${pageId}'"]`);
        if (sidebarLink) {
            const menuItems = document.querySelectorAll('.sidebar-menu li');
            menuItems.forEach(item => {
                item.classList.remove('active');
            });
            sidebarLink.classList.add('active');
        }
    }

    // 4. Scroll to top of main content
    document.querySelector('.main-content').scrollTo({
        top: 0,
        behavior: 'smooth'
    });

    // 5. Close sidebar on mobile
    if (window.innerWidth <= 768) {
        document.getElementById('sidebar').classList.remove('active');
    }
}

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('active');
}

/**
 * WhatsApp Form Submission
 */
function sendToWhatsApp(event) {
    event.preventDefault();

    const studentName = document.getElementById('student_name').value;
    const guardianName = document.getElementById('guardian_name').value;
    const phone = document.getElementById('phone').value;
    const course = document.getElementById('course').value;
    const address = document.getElementById('address').value;

    const whatsappMessage =
        `السلام علیکم!\n` +
        `مدرسہ *جامعہ انوار العلوم قاسمیہ للبنات* میں داخلے کی نئی درخواست:\n\n` +
        `👤 *طالبہ کا نام:* ${studentName}\n` +
        `👨‍👩‍👧 *والد/سرپرست:* ${guardianName}\n` +
        `📞 *رابطہ نمبر:* ${phone}\n` +
        `📚 *کورس:* ${course}\n` +
        `🏠 *پتہ:* ${address}\n\n` +
        `شکریہ!`;

    const encodedMessage = encodeURIComponent(whatsappMessage);
    const targetNumber = "923333599706";
    const whatsappURL = `https://wa.me/${targetNumber}?text=${encodedMessage}`;

    window.open(whatsappURL, '_blank');
}

// Carousel functionality
function initCarousel() {
    const slides = document.querySelectorAll('.hero-slide');
    if (slides.length === 0) return;

    let currentSlide = 0;

    setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }, 5000); // Change image every 5 seconds
}

// Ensure first page animation triggers on load
document.addEventListener('DOMContentLoaded', () => {
    const activePage = document.querySelector('.page.active');
    if (activePage) {
        activePage.classList.add('fade-in');
    }

    // Initialize carousel
    initCarousel();
});
