document.addEventListener('DOMContentLoaded', function() {

  // Your original form submit listener (if you have a form with this ID)
  const contactForm = document.getElementById('contactForm');
  if(contactForm) {
      contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      alert('Thank you for contacting us! We will get back to you shortly.');
      this.reset();
     });
  }
  
  // --- Mobile Navigation Logic ---
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");
  const navItemsWithDropdown = document.querySelectorAll('.nav-item');

  // 1. Toggle the main navigation menu
  hamburger.addEventListener("click", () => {
   hamburger.classList.toggle("active");
   navLinks.classList.toggle("active");

   // Accessibility: Update aria-expanded attribute
    const isExpanded = hamburger.classList.contains("active");
   hamburger.setAttribute("aria-expanded", isExpanded);
  });

  // 2. Handle dropdowns within the mobile menu
  navItemsWithDropdown.forEach(item => {
    // Check if the item actually has a dropdown
    const hasDropdown = item.querySelector('.mega-dropdown');
    
    if (hasDropdown) {
        item.addEventListener('click', (e) => {
          // Only run this logic on mobile screens
      if (window.innerWidth <= 768) {
            // Prevent the parent link from navigating
       e.preventDefault();

            // Close any other open dropdowns first
            navItemsWithDropdown.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('dropdown-active');
                }
            });

            // Toggle the active class on the clicked item
         item.classList.toggle('dropdown-active');
        }
       });
    }
  });

});


// for video
document.addEventListener('DOMContentLoaded', function() {
    const videoWrapper = document.querySelector('.video-wrapper');
    const hero = document.getElementById('hero');
    
    function setupVideo() {
        // Remove existing video if any
        const existingVideo = videoWrapper.querySelector('video');
        if (existingVideo) {
            existingVideo.remove();
        }

        // Create new video element
        const video = document.createElement('video');
        video.autoplay = true;
        video.loop = true;
        video.muted = true;
        video.playsInline = true;
        video.src = 'taekwondo.mp4';

        // Set full width styles
        video.style.width = '100%';
        video.style.maxWidth = '100%';
        video.style.objectFit = 'cover';

        // Mobile-specific styles
        if (window.innerWidth <= 768) {
            video.style.height = 'auto';
            hero.style.height = 'auto';
            videoWrapper.style.height = 'auto';
            videoWrapper.style.position = 'relative';
        } else {
            video.style.height = '100vh';
            hero.style.height = '100vh';
            videoWrapper.style.height = '100%';
            videoWrapper.style.position = 'absolute';
        }

        // Add video to wrapper
        videoWrapper.appendChild(video);

        // Play video
        video.play().catch(function(error) {
            console.log("Video autoplay failed:", error);
        });
    }

    // Set up video initially
    setupVideo();

    // Update video on window resize
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(setupVideo, 250);
    });
});