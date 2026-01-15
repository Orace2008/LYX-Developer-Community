document.addEventListener('DOMContentLoaded', function() {
    
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('nav');
    
    menuBtn.addEventListener('click', function() {
        if (nav.style.display === 'block') {
            nav.style.display = 'none';
        } else {
            nav.style.display = 'block';
            nav.style.position = 'absolute';
            nav.style.top = '70px';
            nav.style.left = '0';
            nav.style.width = '100%';
            nav.style.backgroundColor = 'white';
            nav.style.padding = '20px';
            nav.style.boxShadow = '0 5px 10px rgba(0,0,0,0.1)';
            
            const navUl = nav.querySelector('ul');
            navUl.style.flexDirection = 'column';
            navUl.style.gap = '15px';
        }
    });
    
    
    const form = document.getElementById('register-form');
    const countElement = document.getElementById('count');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        
        if (name && email) {
            
            const currentCount = parseInt(countElement.textContent);
            countElement.textContent = currentCount + 1;
            
            
            alert(`Merci ${name} ! Ta pré-inscription est confirmée. Un email de confirmation a été envoyé à ${email}.`);
            
            
            form.reset();
            
            
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    });
    
   
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        observer.observe(section);
    });
    
    
    let count = 0000;
    const targetCount = 0000;
    const increment = Math.ceil((targetCount - count) / 100);
    
    const updateCounter = () => {
        if (count < targetCount) {
            count += increment;
            if (count > targetCount) count = targetCount;
            countElement.textContent = count;
            setTimeout(updateCounter, 50);
        }
    };
    
    
    setTimeout(updateCounter, 1000);
});