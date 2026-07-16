document.addEventListener('DOMContentLoaded', () => {
    // Initialize date
    const dateElement = document.getElementById('currentDate');
    
    const today = new Date();
    dateElement.textContent = today.toLocaleDateString('en-US', {
        year: 'numeric', month: 'short', day: 'numeric'
    });

    // Initialize Animations and Effects
    initMatrixRain();
    init3DTilt();

    // Elements
    const generateBtn = document.getElementById('generateBtn');
    const numberInput = document.getElementById('numberInput');
    const tableBody = document.getElementById('tableBody');

    // Matrix Rain canvas effect
    function initMatrixRain() {
        const canvas = document.getElementById('matrixRain');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;
        
        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });
        
        const fontSize = 16;
        const columns = Math.floor(width / fontSize) + 1;
        const yPositions = Array(columns).fill(0);
        
        function draw() {
            ctx.fillStyle = 'rgba(3, 7, 18, 0.06)';
            ctx.fillRect(0, 0, width, height);
            
            ctx.fillStyle = '#10B981';
            ctx.font = `${fontSize}px monospace`;
            
            yPositions.forEach((y, index) => {
                // Random characters (matrix style)
                const text = String.fromCharCode(0x30A0 + Math.random() * 96);
                const x = index * fontSize;
                
                // Color fading/brightening variation
                if (Math.random() > 0.98) {
                    ctx.fillStyle = '#fff'; // Bright leading character
                } else {
                    ctx.fillStyle = '#10B981';
                }
                
                ctx.fillText(text, x, y);
                
                if (y > 100 + Math.random() * 10000) {
                    yPositions[index] = 0;
                } else {
                    yPositions[index] = y + fontSize;
                }
            });
        }
        
        setInterval(draw, 33);
    }

    // 3D Card Interactive Tilt
    function init3DTilt() {
        const cards = document.querySelectorAll('.card-3d');
        
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = ((y - centerY) / centerY) * -12; // degrees
                const rotateY = ((x - centerX) / centerX) * 12;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)';
            });
        });
    }

    // Number Fly Animation
    function animateNumberFly(startEl, targetEl, val, onComplete) {
        const startRect = startEl.getBoundingClientRect();
        const targetRect = targetEl.getBoundingClientRect();

        const particle = document.createElement('div');
        particle.className = 'flying-particle';
        particle.textContent = val;

        // Position particle at start element
        particle.style.left = `${startRect.left + startRect.width / 2}px`;
        particle.style.top = `${startRect.top + startRect.height / 2}px`;
        
        document.body.appendChild(particle);

        // Force reflow
        particle.offsetHeight;

        // Calculate delta paths
        const destX = (targetRect.left + targetRect.width / 2) - (startRect.left + startRect.width / 2);
        const destY = (targetRect.top + targetRect.height / 2) - (startRect.top + startRect.height / 2);

        // Animate with translation and rotation
        particle.style.transform = `translate3d(${destX}px, ${destY}px, 150px) rotate(720deg) scale(0.5)`;
        particle.style.opacity = '0';
        particle.style.fontSize = '2.5rem';

        // Clean up and trigger callback
        setTimeout(() => {
            particle.remove();
            if (onComplete) onComplete();
        }, 800);
    }

    // Counter animation for numbers
    function animateCounter(element, targetValue, duration = 600) {
        const start = 0;
        const end = parseInt(targetValue);
        if (start === end) {
            element.textContent = end;
            return;
        }
        
        const startTime = performance.now();
        
        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Ease out quad
            const easeProgress = progress * (2 - progress);
            const currentValue = Math.floor(start + (end - start) * easeProgress);
            
            element.innerHTML = element.tagName === 'STRONG' || element.querySelector('strong') 
                ? `<strong>${currentValue}</strong>` 
                : currentValue;
            
            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                element.innerHTML = element.tagName === 'STRONG' || element.querySelector('strong')
                    ? `<strong>${end}</strong>`
                    : end;
            }
        }
        
        requestAnimationFrame(update);
    }

    // Matrix Generation Logic
    function generateMatrix() {
        const n = parseInt(numberInput.value);
        
        if (isNaN(n) || n < 1) {
            alert('Please enter a valid positive number.');
            return;
        }

        // Clear existing table body
        tableBody.innerHTML = '';

        // Add class to temporarily tilt invoice paper as if absorbing impact
        const invoicePaper = document.getElementById('invoicePaper');
        invoicePaper.style.transform = 'perspective(1000px) rotateX(15deg) translateZ(-20px)';
        setTimeout(() => {
            invoicePaper.style.transform = 'perspective(1000px) rotateX(0deg) translateZ(0)';
        }, 600);

        // Generate rows from 1 to 10
        for (let i = 1; i <= 10; i++) {
            const tr = document.createElement('tr');
            
            // Create cells
            const tdMultiplier = document.createElement('td');
            tdMultiplier.textContent = ''; // Will count up
            
            const tdOperator = document.createElement('td');
            tdOperator.innerHTML = '&times;';
            tdOperator.style.textAlign = 'center';
            tdOperator.style.color = '#10B981';
            tdOperator.style.fontWeight = '700';
            
            const tdBase = document.createElement('td');
            tdBase.textContent = ''; // Will fill after fly
            
            const tdEquals = document.createElement('td');
            tdEquals.innerHTML = '=';
            tdEquals.style.textAlign = 'center';
            tdEquals.style.color = '#10B981';
            tdEquals.style.fontWeight = '700';
            
            const tdResult = document.createElement('td');
            tdResult.innerHTML = '<strong>0</strong>'; // Will count up
            
            tr.appendChild(tdMultiplier);
            tr.appendChild(tdOperator);
            tr.appendChild(tdBase);
            tr.appendChild(tdEquals);
            tr.appendChild(tdResult);
            
            // Hide row initially
            tr.style.opacity = '0';
            tableBody.appendChild(tr);

            // Stagger fly animation
            setTimeout(() => {
                animateNumberFly(numberInput, tdBase, n, () => {
                    // Show row and trigger 3D entry animation
                    tr.className = 'animate-row';
                    tr.style.opacity = '1';
                    
                    // Trigger counters
                    tdBase.textContent = n;
                    animateCounter(tdMultiplier, i, 400);
                    animateCounter(tdResult, i * n, 500);
                });
            }, (i - 1) * 150);
        }
    }

    // Event Listeners for Matrix
    generateBtn.addEventListener('click', generateMatrix);
    
    numberInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            generateMatrix();
        }
    });
});
