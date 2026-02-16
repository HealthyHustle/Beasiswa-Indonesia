// Script for Scholarship Status Website

document.addEventListener('DOMContentLoaded', function() {
    // Add animation when page loads
    const statusCard = document.querySelector('.status-card');
    statusCard.style.opacity = '0';
    statusCard.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        statusCard.style.transition = 'all 0.6s ease-out';
        statusCard.style.opacity = '1';
        statusCard.style.transform = 'translateY(0)';
    }, 100);

    // Add hover effect to info rows
    const infoRows = document.querySelectorAll('.info-row');
    infoRows.forEach(row => {
        row.addEventListener('mouseenter', function() {
            this.style.background = '#e9ecef';
            this.style.padding = '12px 15px';
            this.style.margin = '0 -15px';
            this.style.border-radius = '5px';
            this.style.transition = 'all 0.3s';
        });
        
        row.addEventListener('mouseleave', function() {
            this.style.background = 'transparent';
            this.style.padding = '12px 0';
            this.style.margin = '0';
            this.style.border-radius = '0';
        });
    });

    // Add click sound effect simulation (visual feedback)
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'translateY(-2px)';
            }, 150);
        });
    });

    // Date display
    const currentDate = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    console.log('Portal Beasiswa - Status Checked on:', currentDate.toLocaleDateString('id-ID', options));
});

// Function to print status
function printStatus() {
    window.print();
}

// Smooth scroll (if needed)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
