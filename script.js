document.addEventListener('DOMContentLoaded', () => {
    const dotsContainer = document.getElementById('dots-container');
    const dots = document.querySelectorAll('.dot');
    const logoSpans = document.querySelectorAll('.logo span');
    const body = document.body;
    const bg = document.getElementById('interactive-bg');

    // Make dots interactive on hover
    dots.forEach(dot => {
        dot.addEventListener('mouseenter', () => {
            // Pause animation and scale up
            dot.style.animation = 'none';
            dot.style.transform = 'scale(1.5)';
        });
        
        dot.addEventListener('mouseleave', () => {
            // Restore animation empty string fallbacks to css definition
            dot.style.animation = '';
            dot.style.transform = '';
        });
    });

    // Make logo letters bounce on hover
    logoSpans.forEach(span => {
        span.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        span.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Handle Form Submission
    const form = document.getElementById('notify-form');
    const successMsg = document.getElementById('success-message');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.textContent;
        btn.textContent = 'Sending...';
        btn.disabled = true;

        const formData = new FormData(form);

        try {
            const response = await fetch(form.action, {
                method: form.method,
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                // Hide form and show success message
                form.style.display = 'none';
                successMsg.classList.remove('hidden');
                
                // Trigger confetti effect
                createConfetti();
            } else {
                alert("Oops! There was a problem submitting your email.");
                btn.textContent = originalText;
                btn.disabled = false;
            }
        } catch (error) {
            alert("Oops! There was a problem connecting. Please try again.");
            btn.textContent = originalText;
            btn.disabled = false;
        }
    });

    // "I'm Feeling Epical" button interaction
    const feelingLuckyBtn = document.getElementById('feeling-lucky');
    const colors = ['#4285F4', '#EA4335', '#FBBC05', '#34A853'];
    
    feelingLuckyBtn.addEventListener('click', () => {
        // Randomly change the background gradient color
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        bg.style.background = `radial-gradient(circle at center, ${randomColor}33 0%, var(--bg-color) 100%)`;
        
        // Spin the logo
        const logo = document.querySelector('.logo');
        logo.style.transform = 'rotate(360deg) scale(1.1)';
        setTimeout(() => {
            logo.style.transform = 'rotate(0deg) scale(1)';
        }, 500);

        // Populate a random marketing idea
        const input = document.getElementById('email');
        const ideas = [
            "Viral TikTok Campaigns", 
            "Meme Accounting", 
            "GenZ Subculture Marketing", 
            "Ephemeral Content Strategy",
            "Discord Community Building"
        ];
        input.value = ideas[Math.floor(Math.random() * ideas.length)] + " | Requesting demo...";
        setTimeout(() => {
            input.value = "";
        }, 2500);
    });

    // Mouse movement parallax effect
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        bg.style.transform = `translate(${x * 30 - 15}px, ${y * 30 - 15}px)`;
        
        // Move the dots container slightly based on cursor
        dotsContainer.style.transform = `translate(${x * 15 - 7.5}px, ${y * 15 - 7.5}px)`;
    });

    // Confetti creation function
    function createConfetti() {
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            
            // Random styling
            const size = Math.random() * 8 + 4;
            const color = colors[Math.floor(Math.random() * colors.length)];
            const left = Math.random() * 100;
            const top = Math.random() * 100;
            const delay = Math.random() * 2;
            const duration = Math.random() * 3 + 2;
            
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.backgroundColor = color;
            particle.style.left = `${left}vw`;
            particle.style.top = `${top}vh`;
            particle.style.animationDelay = `${delay}s`;
            particle.style.animationDuration = `${duration}s`;
            
            body.appendChild(particle);
        }
    }
});
