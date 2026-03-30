document.addEventListener('DOMContentLoaded', () => {
    // Tab Management
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            btn.classList.add('active');
            document.getElementById(btn.dataset.target).classList.add('active');
        });
    });

    // Manual Input Elements
    const minutesInput = document.getElementById('minutes');
    const secondsInput = document.getElementById('seconds');
    const cannotSolveCheckbox = document.getElementById('cannot-solve');
    const recommendBtnManual = document.getElementById('recommend-btn-manual');
    const recommendBtnTimer = document.getElementById('recommend-btn-timer');
    
    // Stopwatch Elements
    const stopwatchDisplay = document.getElementById('stopwatch');
    const startStopBtn = document.getElementById('start-stop-btn');
    const resetTimerBtn = document.getElementById('reset-timer-btn');
    let timerInterval = null;
    let startTime = 0;
    let elapsedTime = 0;
    let isRunning = false;

    // View Elements
    const calculatorCard = document.querySelector('.calculator-card');
    const resultCard = document.getElementById('result-section');
    const resetBtn = document.getElementById('reset-btn');
    
    // Result elements
    const cubeImage = document.getElementById('cube-image');
    const skillBadge = document.getElementById('skill-badge');
    const cubeName = document.getElementById('cube-name');
    const cubeDescription = document.getElementById('cube-description');
    const feature1 = document.getElementById('feature-1');
    const feature2 = document.getElementById('feature-2');
    const userTimeDisplay = document.getElementById('user-time-display');
    const buyLink = document.getElementById('buy-link');

    // Cube Database
    // We use a high quality unpslash rubiks cube image for all for now since image generation was incomplete, 
    // ensuring avoiding broken images.
    const defaultImage = "https://images.unsplash.com/photo-1591991564021-0662a8573199?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
    
    const cubes = {
        beginner: {
            name: "GAN 356 iCarry",
            badgeClass: "badge-beginner",
            badgeText: "Beginner",
            description: "Learn the ropes with a smart cube. It connects to an app on your phone via Bluetooth to guide you step-by-step through the solution.",
            f1: "Bluetooth Smart",
            f2: "Battery App",
            image: defaultImage,
            buyLink: "https://shop.gancube.com/product/gan356-icarry"
        },
        intermediate: {
            name: "MoYu RS3M V5",
            badgeClass: "badge-intermediate",
            badgeText: "Intermediate",
            description: "An incredible budget magnetic cube. It gives you the modern magnetic feel and corner cutting you need to break the 1-minute barrier!",
            f1: "Magnetic",
            f2: "Smooth",
            image: defaultImage,
            buyLink: "https://www.thecubicle.com/products/moyu-rs3-m-v5-3x3-magnetic"
        },
        advanced: {
            name: "X-Man Tornado V3",
            badgeClass: "badge-advanced",
            badgeText: "Advanced",
            description: "A favorite among serious cubers. Buttery smooth, extremely customizable, and used to break world records. Perfect for intermediate to advanced times.",
            f1: "Core Magnets",
            f2: "Adjustable",
            image: defaultImage,
            buyLink: "https://www.thecubicle.com/products/x-man-tornado-v3-m-flagship"
        },
        pro: {
            name: "GAN 14 Maglev",
            badgeClass: "badge-pro",
            badgeText: "Professional",
            description: "You are a pro. You need the absolute best. Maglev technology, corner/core magnetization, and auto-alignment. The pinnacle of speedcubing hardware.",
            f1: "Maglev Tech",
            f2: "Auto-Align",
            image: defaultImage,
            buyLink: "https://shop.gancube.com/product/gan14-maglev"
        }
    };

    // Auto-formatting inputs
    const validateTime = (input, max) => {
        let val = parseInt(input.value);
        if (isNaN(val)) val = 0;
        if (val < 0) val = 0;
        if (val > max) val = max;
        input.value = val;
    };

    minutesInput.addEventListener('change', () => validateTime(minutesInput, 59));
    secondsInput.addEventListener('change', () => validateTime(secondsInput, 59));

    // Handle check box toggle
    cannotSolveCheckbox.addEventListener('change', (e) => {
        const disabled = e.target.checked;
        minutesInput.disabled = disabled;
        secondsInput.disabled = disabled;
        
        if (disabled) {
            minutesInput.parentElement.style.opacity = '0.5';
            secondsInput.parentElement.style.opacity = '0.5';
        } else {
            minutesInput.parentElement.style.opacity = '1';
            secondsInput.parentElement.style.opacity = '1';
        }
    });

    // Stopwatch Logic
    const formatTime = (timeInMs) => {
        const ms = Math.floor((timeInMs % 1000) / 10);
        const s = Math.floor((timeInMs / 1000) % 60);
        const m = Math.floor((timeInMs / (1000 * 60)) % 60);
        
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
    };

    const updateDisplay = () => {
        const currentTime = Date.now();
        elapsedTime = currentTime - startTime;
        stopwatchDisplay.textContent = formatTime(elapsedTime);
    };

    const toggleTimer = () => {
        if (isRunning) {
            // Stop
            clearInterval(timerInterval);
            isRunning = false;
            startStopBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg> Start';
            startStopBtn.classList.remove('stop');
            recommendBtnTimer.classList.remove('hidden');
        } else {
            // Start
            if (elapsedTime === 0) {
                startTime = Date.now();
            } else {
                startTime = Date.now() - elapsedTime;
            }
            timerInterval = setInterval(updateDisplay, 10);
            isRunning = true;
            resetTimerBtn.disabled = false;
            startStopBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg> Stop';
            startStopBtn.classList.add('stop');
            recommendBtnTimer.classList.add('hidden');
        }
    };

    startStopBtn.addEventListener('click', toggleTimer);

    resetTimerBtn.addEventListener('click', () => {
        clearInterval(timerInterval);
        isRunning = false;
        elapsedTime = 0;
        stopwatchDisplay.textContent = "00:00.00";
        startStopBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg> Start';
        startStopBtn.classList.remove('stop');
        resetTimerBtn.disabled = true;
        recommendBtnTimer.classList.add('hidden');
    });

    // Spacebar to start/stop timer when in timer tab
    document.addEventListener('keydown', (e) => {
        const timerTabObj = document.getElementById('timer-tab');
        if (e.code === 'Space' && timerTabObj.classList.contains('active')) {
            e.preventDefault(); // Prevent page scroll
            toggleTimer();
        }
    });

    // Recommend Logic
    const showRecommendation = (totalSeconds, isBeginner, formattedTimeStr) => {
        let recommendation;
        
        if (isBeginner) {
            recommendation = cubes.beginner;
            userTimeDisplay.textContent = "Time: N/A";
        } else {
            userTimeDisplay.textContent = `Time: ${formattedTimeStr}`;
            
            if (totalSeconds === 0) {
                recommendation = cubes.beginner;
            } else if (totalSeconds > 120) {
                recommendation = cubes.beginner;
            } else if (totalSeconds > 45) {
                recommendation = cubes.intermediate;
            } else if (totalSeconds > 15) {
                recommendation = cubes.advanced;
            } else {
                recommendation = cubes.pro;
            }
        }

        // Update UI
        cubeName.textContent = recommendation.name;
        cubeDescription.textContent = recommendation.description;
        skillBadge.className = `badge ${recommendation.badgeClass}`;
        skillBadge.textContent = recommendation.badgeText;
        feature1.textContent = recommendation.f1;
        feature2.textContent = recommendation.f2;
        cubeImage.src = recommendation.image;
        buyLink.href = recommendation.buyLink;

        // Transitions
        calculatorCard.classList.add('hidden');
        resultCard.classList.remove('hidden');
    };

    recommendBtnManual.addEventListener('click', () => {
        const m = parseInt(minutesInput.value) || 0;
        const s = parseInt(secondsInput.value) || 0;
        const totalSeconds = (m * 60) + s;
        const formattedStr = `${m}m ${s}s`;
        
        showRecommendation(totalSeconds, cannotSolveCheckbox.checked, formattedStr);
    });

    recommendBtnTimer.addEventListener('click', () => {
        const totalSeconds = elapsedTime / 1000;
        showRecommendation(totalSeconds, false, formatTime(elapsedTime));
    });

    // Reset Flow
    resetBtn.addEventListener('click', () => {
        resultCard.classList.add('hidden');
        calculatorCard.classList.remove('hidden');
    });
});
