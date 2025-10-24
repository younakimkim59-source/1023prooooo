// ===================================
// flipTURN Portfolio - Main JavaScript
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ===================================
    // Navigation Menu Toggle (Mobile)
    // ===================================
    
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger icon
            const spans = navToggle.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                const spans = navToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    });
    
    // ===================================
    // Smooth Scrolling for Navigation
    // ===================================
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ===================================
    // Active Navigation Link on Scroll
    // ===================================
    
    const sections = document.querySelectorAll('.section');
    const navbarHeight = document.querySelector('.navbar').offsetHeight;
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - navbarHeight - 100;
            const sectionHeight = section.offsetHeight;
            
            if (window.pageYOffset >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
        
        // Add shadow to navbar on scroll
        const navbar = document.querySelector('.navbar');
        if (window.pageYOffset > 50) {
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
        }
    });
    
    // ===================================
    // Scroll Reveal Animation
    // ===================================
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Elements to animate on scroll
    const animateElements = document.querySelectorAll(`
        .project-card,
        .skill-card,
        .timeline-item,
        .philosophy-card,
        .blog-card,
        .contact-card
    `);
    
    animateElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
    
    // ===================================
    // Firebase Comments System
    // ===================================
    
    const commentForm = document.querySelector('.comment-form');
    const commentsList = document.getElementById('commentsList');
    const submitCommentBtn = document.getElementById('submitComment');
    
    if (submitCommentBtn) {
        submitCommentBtn.addEventListener('click', submitComment);
    }
    
    // Load comments from Firebase
    function loadComments() {
        if (typeof db !== 'undefined') {
            db.collection('comments')
                .orderBy('timestamp', 'desc')
                .limit(10)
                .onSnapshot(snapshot => {
                    commentsList.innerHTML = '';
                    
                    if (snapshot.empty) {
                        commentsList.innerHTML = '<p style="text-align: center; color: var(--color-text-light);">아직 댓글이 없습니다. 첫 번째 댓글을 남겨보세요!</p>';
                        return;
                    }
                    
                    snapshot.forEach(doc => {
                        const comment = doc.data();
                        const commentElement = createCommentElement(comment);
                        commentsList.appendChild(commentElement);
                    });
                });
        }
    }
    
    // Create comment element
    function createCommentElement(comment) {
        const div = document.createElement('div');
        div.className = 'comment-item';
        
        const date = comment.timestamp ? new Date(comment.timestamp.toDate()).toLocaleString('ko-KR') : '방금 전';
        
        div.innerHTML = `
            <div class="comment-author">${escapeHtml(comment.name)}</div>
            <div class="comment-date">${date}</div>
            <div class="comment-text">${escapeHtml(comment.text)}</div>
        `;
        
        return div;
    }
    
    // Submit comment
    function submitComment() {
        const nameInput = document.getElementById('commentName');
        const textInput = document.getElementById('commentText');
        
        const name = nameInput.value.trim();
        const text = textInput.value.trim();
        
        if (!name || !text) {
            alert('이름과 댓글 내용을 모두 입력해주세요.');
            return;
        }
        
        if (typeof db !== 'undefined') {
            db.collection('comments').add({
                name: name,
                text: text,
                timestamp: firebase.firestore.FieldValue.serverTimestamp()
            })
            .then(() => {
                nameInput.value = '';
                textInput.value = '';
                showNotification('댓글이 등록되었습니다!');
            })
            .catch(error => {
                console.error('Error adding comment:', error);
                alert('댓글 등록에 실패했습니다. 다시 시도해주세요.');
            });
        } else {
            // Firebase not configured
            console.log('Firebase is not configured. Comment:', { name, text });
            showNotification('댓글 기능은 Firebase 설정 후 사용 가능합니다.');
        }
    }
    
    // Escape HTML to prevent XSS
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    // Show notification
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background-color: var(--color-mint);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
            z-index: 10000;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }
    
    // Load comments on page load
    if (commentsList) {
        loadComments();
    }
    
    // ===================================
    // Lazy Loading Images
    // ===================================
    
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    // Image will load automatically due to loading="lazy" attribute
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
    
    // ===================================
    // Back to Top Button (Optional)
    // ===================================
    
    const backToTopBtn = document.querySelector('.footer-links a[href="#intro"]');
    
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // ===================================
    // Form Validation (Contact Form if added)
    // ===================================
    
    const contactForms = document.querySelectorAll('form');
    
    contactForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const inputs = form.querySelectorAll('input[required], textarea[required]');
            let isValid = true;
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = 'var(--color-deep-coral)';
                } else {
                    input.style.borderColor = 'var(--bg-cream)';
                }
            });
            
            if (!isValid) {
                e.preventDefault();
                showNotification('모든 필수 항목을 입력해주세요.');
            }
        });
    });
    
    // ===================================
    // Console Easter Egg
    // ===================================
    
    console.log('%c👋 안녕하세요! flipTURN입니다.', 'color: #A8E6CF; font-size: 20px; font-weight: bold;');
    console.log('%c이 포트폴리오가 마음에 드셨나요? 함께 일하고 싶으시다면 연락주세요!', 'color: #FFA6A6; font-size: 14px;');
    console.log('%c📧 danny229@naver.com', 'color: #666; font-size: 12px;');
    
    // ===================================
    // Page Load Complete
    // ===================================
    
    console.log('✅ flipTURN Portfolio loaded successfully!');
    
});

// ===================================
// Animations CSS (Dynamic)
// ===================================

const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .nav-menu a.active {
        background-color: var(--color-mint);
        color: white;
    }
`;
document.head.appendChild(style);

