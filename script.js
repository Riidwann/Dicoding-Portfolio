document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Typing Effect
    const nameElement = document.querySelector('.hero-text .highlight');
    if (nameElement) {
        let nameText = nameElement.getAttribute('data-text'); 
        if(!nameText) {
            nameText = nameElement.innerText;
            nameElement.setAttribute('data-text', nameText);
        }

        let i = 0;
        let isDeleting = false;
        
        function typeEffect() {
            let currentText = nameText.substring(0, i);
            nameElement.innerText = currentText;
            
            let typingSpeed = 100;
            
            if (isDeleting) {
                typingSpeed = 50;
                i--;
            } else {
                i++;
            }
            
            if (!isDeleting && i === nameText.length + 1) {
                typingSpeed = 2500;
                isDeleting = true;
            } else if (isDeleting && i === 0) {
                isDeleting = false;
                typingSpeed = 500;
            }
            
            setTimeout(typeEffect, typingSpeed);
        }

        setTimeout(typeEffect, 500);
    }

    // Fade Up Animation
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // Certificate Modal
    const viewCertBtns = document.querySelectorAll('.view-cert-btn');
    const modal = document.getElementById('certModal');
    const modalImg = document.getElementById('modalImg');
    const modalTitle = document.getElementById('modalTitle');
    const closeModal = document.querySelector('.close-modal');

    // Show Modal
    viewCertBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const certTitleText = this.getAttribute('data-cert');
            const certImgSrc = this.getAttribute('data-cert-img');

            modalTitle.innerText = certTitleText;
            modalImg.src = certImgSrc;
            modal.classList.add('show');
            document.body.style.overflow = 'hidden';
        });
    });

    // Close Modal
    closeModal.addEventListener('click', function() {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    });

    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.classList.remove('show');
            document.body.style.overflow = 'auto';
        }
    });

    // Pagination
    const cards = document.querySelectorAll('.card-grid .card');
    const pageNums = document.querySelectorAll('.page-num');
    const backBtn = document.querySelector('.back-btn');
    const nextBtn = document.querySelector('.next-btn');
    const modulesSection = document.getElementById('modules');

    let currentPage = 1;
    const itemsPerPage = 3;
    const totalPages = Math.ceil(cards.length / itemsPerPage);

    function showPage(page) {
        
        const start = (page - 1) * itemsPerPage;
        const end = start + itemsPerPage;

        cards.forEach((card, index) => {
            if (index >= start && index < end) {
                card.style.display = 'flex';
                card.style.animation = 'none';
                card.offsetHeight;
                card.style.animation = null; 
            } else {
                card.style.display = 'none';
            }
        });

        // Active pagination
        pageNums.forEach(num => num.classList.remove('active'));
        pageNums[page - 1].classList.add('active');

        backBtn.disabled = page === 1;
        nextBtn.disabled = page === totalPages;
        modulesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    showPage(currentPage);

    pageNums.forEach((numBtn, index) => {
        numBtn.addEventListener('click', () => {
            currentPage = index + 1;
            showPage(currentPage);
        });
    });

    backBtn.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            showPage(currentPage);
        }
    });

    nextBtn.addEventListener('click', () => {
        if (currentPage < totalPages) {
            currentPage++;
            showPage(currentPage);
        }
    });

});
