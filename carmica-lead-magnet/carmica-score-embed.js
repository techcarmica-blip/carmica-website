/**
 * Carmica Paint Health Score — Embeddable Widget
 *
 * Usage:
 * <div id="carmica-score-widget"></div>
 * <script src="carmica-score-embed.js"></script>
 *
 * Configuration (optional, before script tag):
 * <script>
 *   window.carmicaScoreConfig = {
 *     WHATSAPP: '91XXXXXXXXXX',
 *     LEAD_ENDPOINT: '/api/leads/score'
 *   };
 * </script>
 */

(function () {
    // Default CONFIG — override via window.carmicaScoreConfig before script load
    const DEFAULT_CONFIG = {
        WHATSAPP: '91XXXXXXXXXX',
        LEAD_ENDPOINT: '/api/leads/score',
        STUDIO_NAME: 'Carmica Auto Detail',
        CITY: 'Pune'
    };

    const CONFIG = Object.assign({}, DEFAULT_CONFIG, window.carmicaScoreConfig || {});

    // Inject styles
    const styleSheet = document.createElement('style');
    styleSheet.textContent = `
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        #carmica-score-widget {
            font-family: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            background: #f9f8f6;
            color: #2d2d2d;
            line-height: 1.6;
            padding: 20px;
            border-radius: 8px;
        }

        #carmica-score-widget * {
            font-family: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }

        .quiz-header {
            text-align: center;
            margin-bottom: 40px;
        }

        .quiz-header h2 {
            font-size: 28px;
            font-weight: 500;
            margin-bottom: 8px;
            color: #2d2d2d;
        }

        .quiz-header p {
            font-size: 14px;
            color: #666;
        }

        .progress-container {
            margin-bottom: 40px;
            height: 3px;
            background: #e8e3dc;
            border-radius: 3px;
            overflow: hidden;
        }

        .progress-bar {
            height: 100%;
            background: #B85C00;
            width: 20%;
            transition: width 0.4s ease;
        }

        .quiz-step {
            opacity: 0;
            transform: translateY(20px);
            pointer-events: none;
            transition: opacity 0.3s ease, transform 0.3s ease;
        }

        .quiz-step.active {
            opacity: 1;
            transform: translateY(0);
            pointer-events: auto;
        }

        .step-question {
            font-size: 20px;
            font-weight: 500;
            margin-bottom: 28px;
            color: #2d2d2d;
        }

        .step-options {
            display: flex;
            flex-direction: column;
            gap: 12px;
            margin-bottom: 32px;
        }

        .option {
            padding: 16px;
            border: 1px solid #e8e3dc;
            border-radius: 8px;
            background: white;
            cursor: pointer;
            transition: all 0.2s ease;
            font-size: 14px;
            font-weight: 400;
            color: #2d2d2d;
        }

        .option:hover {
            border-color: #B85C00;
            background: #fff8f3;
        }

        .option.selected {
            border-color: #B85C00;
            background: #fff8f3;
            font-weight: 500;
        }

        .step-nav {
            display: flex;
            gap: 12px;
            justify-content: space-between;
        }

        .btn {
            flex: 1;
            padding: 14px 24px;
            border: none;
            border-radius: 8px;
            font-size: 14px;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.2s ease;
            font-family: 'Poppins', sans-serif;
        }

        .btn-primary {
            background: #B85C00;
            color: white;
        }

        .btn-primary:hover {
            background: #a04f00;
        }

        .btn-primary:disabled {
            background: #d4b5a0;
            cursor: not-allowed;
        }

        .btn-secondary {
            background: #f0f0f0;
            color: #2d2d2d;
            border: 1px solid #e8e3dc;
        }

        .btn-secondary:hover {
            background: #e8e3dc;
        }

        .result-screen {
            display: none;
            animation: fadeIn 0.4s ease;
        }

        .result-screen.active {
            display: block;
        }

        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        .score-ring-wrapper {
            text-align: center;
            margin-bottom: 32px;
        }

        .score-ring {
            width: 200px;
            height: 200px;
            margin: 0 auto;
        }

        .score-text {
            font-size: 48px;
            font-weight: 500;
            color: #B85C00;
            margin-top: -160px;
            position: relative;
            z-index: 10;
            text-align: center;
        }

        .score-label {
            font-size: 12px;
            color: #999;
            text-align: center;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-top: 8px;
        }

        .result-headline {
            font-size: 22px;
            font-weight: 500;
            color: #2d2d2d;
            margin-bottom: 12px;
            text-align: center;
        }

        .result-summary {
            font-size: 14px;
            color: #666;
            text-align: center;
            margin-bottom: 32px;
            line-height: 1.8;
        }

        .recommendations {
            margin-bottom: 32px;
        }

        .recommendation-card {
            border: 1px solid #e8e3dc;
            border-radius: 8px;
            padding: 18px;
            margin-bottom: 12px;
            background: white;
        }

        .rec-priority {
            display: inline-block;
            font-size: 11px;
            font-weight: 500;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            padding: 4px 8px;
            border-radius: 4px;
            margin-bottom: 8px;
        }

        .rec-priority.critical {
            background: #fee8e3;
            color: #B85C00;
        }

        .rec-priority.high {
            background: #fff3e0;
            color: #d97706;
        }

        .rec-priority.maintain {
            background: #f0f9ff;
            color: #0369a1;
        }

        .rec-title {
            font-size: 15px;
            font-weight: 500;
            color: #2d2d2d;
            margin-bottom: 6px;
        }

        .rec-body {
            font-size: 13px;
            color: #666;
            line-height: 1.6;
        }

        .cta-section {
            margin-bottom: 28px;
            text-align: center;
        }

        .whatsapp-cta {
            display: inline-block;
            background: #25d366;
            color: white;
            padding: 14px 32px;
            border-radius: 8px;
            text-decoration: none;
            font-weight: 500;
            font-size: 14px;
            transition: background 0.2s ease;
            border: none;
            cursor: pointer;
            font-family: 'Poppins', sans-serif;
        }

        .whatsapp-cta:hover {
            background: #20ba5a;
        }

        .cta-subtext {
            font-size: 12px;
            color: #999;
            margin-top: 12px;
        }

        .trust-signals {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 24px;
            padding: 24px;
            background: #f9f8f6;
            border-radius: 8px;
            margin-bottom: 28px;
            flex-wrap: wrap;
        }

        .trust-item {
            text-align: center;
            font-size: 12px;
            color: #666;
        }

        .trust-icon {
            font-size: 18px;
            margin-bottom: 6px;
        }

        .retake-btn {
            width: 100%;
            background: white;
            color: #2d2d2d;
            padding: 14px 24px;
            border: 1px solid #e8e3dc;
            border-radius: 8px;
            font-weight: 500;
            font-size: 14px;
            cursor: pointer;
            transition: all 0.2s ease;
            font-family: 'Poppins', sans-serif;
        }

        .retake-btn:hover {
            background: #f9f8f6;
            border-color: #B85C00;
        }

        @media (max-width: 640px) {
            .quiz-header h2 {
                font-size: 24px;
            }

            .step-question {
                font-size: 18px;
            }

            .result-headline {
                font-size: 20px;
            }

            .score-text {
                font-size: 40px;
            }

            .score-ring {
                width: 160px;
                height: 160px;
            }

            .score-text {
                margin-top: -130px;
            }

            .trust-signals {
                gap: 16px;
            }

            .trust-item {
                font-size: 11px;
            }
        }
    `;
    document.head.appendChild(styleSheet);

    // Load Google Fonts
    const fontLink = document.createElement('link');
    fontLink.rel = 'stylesheet';
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Poppins:wght@400;500&display=swap';
    document.head.appendChild(fontLink);

    // ============== DATA & HELPERS ==============
    const SCORING = {
        age: { new: 0, '1to3': -5, '3to6': -15, '6plus': -25 },
        park: { garage: 0, shade: -5, open: -15, road: -12 },
        paint: { perfect: 0, minor: -10, chips: -20, dull: -18 },
        wash: { pro: 0, self: -8, hand: -12, auto: -15 },
        goal: { resale: 0, looks: 0, lowmaint: 0, protect: 0 }
    };

    const GRADES = {
        '80-100': {
            headline: 'Your car is in excellent shape',
            summary: 'You\'re already doing most things right. A strategic protection layer is the only thing standing between your paint and Pune\'s sun, monsoon, and traffic.'
        },
        '60-79': {
            headline: 'Good condition, real risk ahead',
            summary: 'Your car looks presentable but has clear vulnerabilities — particularly around parking exposure and wash habits. One bad monsoon season can accelerate years of damage in weeks.'
        },
        '40-59': {
            headline: 'Your paint needs attention now',
            summary: 'The current state of your paint is eating into your car\'s resale value every day. Most of this is fully reversible with the right correction and protection sequence.'
        },
        '0-39': {
            headline: 'Significant damage — act before it compounds',
            summary: 'Your paint has accumulated meaningful damage that will cost more to fix the longer you wait. The correct sequence of correction + protection now will stop the decline and restore real value.'
        }
    };

    const RECOMMENDATIONS = [
        {
            condition: (a) => a.paint === 'chips' || a.paint === 'dull',
            priority: 'CRITICAL',
            title: 'Paint correction first',
            body: 'Before any coating, a machine polish is essential to remove oxidation and deep scratches. Skipping this seals the damage under the coating permanently.'
        },
        {
            condition: (a) => a.wash === 'auto',
            priority: 'CRITICAL',
            title: 'Stop automated brush washes immediately',
            body: 'Automated rollovers introduce thousands of micro-scratches per visit — often more damage than 3 months of normal driving. Switch to hand wash or waterless.'
        },
        {
            condition: (a) => a.park === 'open' || a.park === 'road',
            priority: 'HIGH',
            title: 'Ceramic coating is non-negotiable for your situation',
            body: 'Open parking means daily UV bombardment and acid rain exposure. A professional ceramic coat cuts cleaning time by 60% and shields against UV oxidation for 3-5 years.'
        },
        {
            condition: (a) => a.age === 'new' || a.age === '1to3',
            priority: 'HIGH',
            title: 'PPF on high-impact zones now',
            body: 'Front bumper, hood leading edge, and door edges take 80% of all road debris damage. Applying PPF early preserves the original paint — your highest-value asset at resale.'
        },
        {
            condition: (a) => a.goal === 'resale',
            priority: 'HIGH',
            title: 'Document your protection investment',
            body: 'Cars with a visible service and protection history sell 8-12% higher in India\'s used car market. Request a Carmica condition report after your service — it\'s a tangible asset at sale time.'
        },
        {
            condition: (a) => a.paint === 'minor' && a.wash !== 'auto',
            priority: 'HIGH',
            title: 'Single-stage paint decontamination',
            body: 'Swirl marks from hand washing are fixable with a light compound and finishing polish. No full correction needed — a targeted session will restore the depth and gloss.'
        },
        {
            condition: (a) => a.goal === 'lowmaint',
            priority: 'MAINTAIN',
            title: 'Graphene coating for your lifestyle',
            body: 'A graphene-based coating repels dust and water so aggressively that a weekly wipe-down replaces full washes. Best long-term choice for minimal-effort owners.'
        }
    ];

    function calculateScore(answers) {
        let score = 100;
        for (const [key, value] of Object.entries(answers)) {
            if (value && SCORING[key][value] !== undefined) {
                score += SCORING[key][value];
            }
        }
        return Math.max(10, Math.min(100, score));
    }

    function getGrade(score) {
        if (score >= 80) return GRADES['80-100'];
        if (score >= 60) return GRADES['60-79'];
        if (score >= 40) return GRADES['40-59'];
        return GRADES['0-39'];
    }

    function getRecommendations(answers) {
        const recs = RECOMMENDATIONS.filter(r => r.condition(answers)).slice(0, 3);
        return recs.length > 0 ? recs : [
            {
                priority: 'MAINTAIN',
                title: 'You\'re in great shape — protect the lead',
                body: 'Your car scores high. Annual maintenance detailing and a fresh ceramic topcoat every 18 months will hold this standard indefinitely.'
            }
        ];
    }

    function buildWhatsAppURL(score) {
        const message = `Hi ${CONFIG.STUDIO_NAME}! I just completed the Car Paint Health Score quiz. I scored ${score}/100. I'd like to book my free paint inspection.`;
        const encoded = encodeURIComponent(message);
        return `https://wa.me/${CONFIG.WHATSAPP}?text=${encoded}`;
    }

    // ============== INIT ==============
    window.addEventListener('DOMContentLoaded', () => {
        const container = document.getElementById('carmica-score-widget');
        if (!container) return;

        let currentStep = 1;
        const answers = {
            age: null,
            park: null,
            paint: null,
            wash: null,
            goal: null
        };

        // Build HTML
        container.innerHTML = `
            <div class="quiz-header">
                <h2>Car Paint Health Score</h2>
                <p>Find out how well your car's paint is protected in 2 minutes</p>
            </div>

            <div class="progress-container">
                <div class="progress-bar"></div>
            </div>

            <div id="quiz-steps">
                <div class="quiz-step active" data-step="1">
                    <div class="step-question">How old is your car?</div>
                    <div class="step-options">
                        <div class="option" data-value="new">Under 1 year</div>
                        <div class="option" data-value="1to3">1–3 years</div>
                        <div class="option" data-value="3to6">3–6 years</div>
                        <div class="option" data-value="6plus">6+ years</div>
                    </div>
                </div>

                <div class="quiz-step" data-step="2">
                    <div class="step-question">Where do you primarily park?</div>
                    <div class="step-options">
                        <div class="option" data-value="garage">Covered garage</div>
                        <div class="option" data-value="shade">Under shade/cover</div>
                        <div class="option" data-value="open">Open parking</div>
                        <div class="option" data-value="road">Roadside/basement</div>
                    </div>
                </div>

                <div class="quiz-step" data-step="3">
                    <div class="step-question">What does your car's paint look like right now?</div>
                    <div class="step-options">
                        <div class="option" data-value="perfect">Showroom perfect</div>
                        <div class="option" data-value="minor">Minor swirl marks</div>
                        <div class="option" data-value="chips">Stone chips and scratches</div>
                        <div class="option" data-value="dull">Dull/faded</div>
                    </div>
                </div>

                <div class="quiz-step" data-step="4">
                    <div class="step-question">How do you currently wash your car?</div>
                    <div class="step-options">
                        <div class="option" data-value="pro">Professional detailing</div>
                        <div class="option" data-value="auto">Automated car wash</div>
                        <div class="option" data-value="hand">Street hand wash</div>
                        <div class="option" data-value="self">DIY at home</div>
                    </div>
                </div>

                <div class="quiz-step" data-step="5">
                    <div class="step-question">What matters most to you about your car?</div>
                    <div class="step-options">
                        <div class="option" data-value="resale">Resale value</div>
                        <div class="option" data-value="looks">Always looks sharp</div>
                        <div class="option" data-value="lowmaint">Low maintenance</div>
                        <div class="option" data-value="protect">Maximum protection</div>
                    </div>
                </div>
            </div>

            <div class="step-nav">
                <button class="btn btn-secondary" id="back-btn" style="display: none;">← Back</button>
                <button class="btn btn-primary" id="next-btn">Next</button>
            </div>

            <div class="result-screen" id="result-screen">
                <div class="score-ring-wrapper">
                    <svg class="score-ring" viewBox="0 0 200 200">
                        <circle cx="100" cy="100" r="90" fill="none" stroke="#e8e3dc" stroke-width="3" />
                        <circle
                            id="score-circle"
                            cx="100"
                            cy="100"
                            r="90"
                            fill="none"
                            stroke="#B85C00"
                            stroke-width="3"
                            stroke-dasharray="565"
                            stroke-dashoffset="565"
                            stroke-linecap="round"
                            style="transition: stroke-dashoffset 0.8s ease; transform: rotate(-90deg); transform-origin: 100px 100px;"
                        />
                    </svg>
                    <div class="score-text" id="score-number">0</div>
                    <div class="score-label">Score</div>
                </div>

                <div class="result-headline" id="grade-headline"></div>
                <div class="result-summary" id="grade-summary"></div>

                <div class="recommendations" id="recommendations"></div>

                <div class="cta-section">
                    <a href="#" id="whatsapp-cta" class="whatsapp-cta" target="_blank">Book free inspection</a>
                    <div class="cta-subtext">Reply via WhatsApp in seconds</div>
                </div>

                <div class="trust-signals">
                    <div class="trust-item">
                        <div class="trust-icon">📍</div>
                        <div>Pune-based studio</div>
                    </div>
                    <div class="trust-item">
                        <div class="trust-icon">🏆</div>
                        <div>3M & Meguiar's products</div>
                    </div>
                    <div class="trust-item">
                        <div class="trust-icon">✨</div>
                        <div>Premium detailing only</div>
                    </div>
                </div>

                <button class="btn retake-btn" id="retake-btn">Retake quiz</button>
            </div>
        `;

        // Functions
        function updateUI() {
            const progress = (currentStep / 5) * 100;
            container.querySelector('.progress-bar').style.width = progress + '%';

            container.querySelectorAll('.quiz-step').forEach((el, idx) => {
                el.classList.toggle('active', idx + 1 === currentStep);
            });

            const backBtn = container.querySelector('#back-btn');
            const nextBtn = container.querySelector('#next-btn');

            backBtn.style.display = currentStep > 1 ? 'block' : 'none';
            nextBtn.innerText = currentStep === 5 ? 'See Results' : 'Next';

            const stepKey = ['age', 'park', 'paint', 'wash', 'goal'][currentStep - 1];
            nextBtn.disabled = !answers[stepKey];

            container.querySelectorAll('.option').forEach(opt => {
                const isSelected = opt.dataset.value === answers[stepKey];
                opt.classList.toggle('selected', isSelected);
            });
        }

        function showResults() {
            const score = calculateScore(answers);
            const grade = getGrade(score);
            const recs = getRecommendations(answers);

            container.querySelector('#quiz-steps').style.display = 'none';
            container.querySelector('.step-nav').style.display = 'none';
            container.querySelector('#result-screen').classList.add('active');

            setTimeout(() => {
                const dashOffset = 565 * (1 - score / 100);
                container.querySelector('#score-circle').style.strokeDashoffset = dashOffset;
            }, 100);

            container.querySelector('#score-number').innerText = score;
            container.querySelector('#grade-headline').innerText = grade.headline;
            container.querySelector('#grade-summary').innerText = grade.summary;

            const recHTML = recs.map(rec => `
                <div class="recommendation-card">
                    <div class="rec-priority ${rec.priority.toLowerCase()}">${rec.priority}</div>
                    <div class="rec-title">${rec.title}</div>
                    <div class="rec-body">${rec.body}</div>
                </div>
            `).join('');
            container.querySelector('#recommendations').innerHTML = recHTML;

            const waLink = buildWhatsAppURL(score);
            container.querySelector('#whatsapp-cta').href = waLink;

            sendLead(score);
        }

        function sendLead(score) {
            const payload = {
                age: answers.age,
                park: answers.park,
                paint: answers.paint,
                wash: answers.wash,
                goal: answers.goal,
                score: score,
                timestamp: new Date().toISOString()
            };

            fetch(CONFIG.LEAD_ENDPOINT, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            }).catch(() => {});
        }

        function resetQuiz() {
            currentStep = 1;
            answers.age = null;
            answers.park = null;
            answers.paint = null;
            answers.wash = null;
            answers.goal = null;

            container.querySelector('#quiz-steps').style.display = 'block';
            container.querySelector('.step-nav').style.display = 'flex';
            container.querySelector('#result-screen').classList.remove('active');

            updateUI();
        }

        // Event listeners
        container.addEventListener('click', (e) => {
            if (e.target.classList.contains('option')) {
                const stepKey = ['age', 'park', 'paint', 'wash', 'goal'][currentStep - 1];
                answers[stepKey] = e.target.dataset.value;
                updateUI();
            }

            if (e.target.id === 'back-btn') {
                currentStep = Math.max(1, currentStep - 1);
                updateUI();
            }

            if (e.target.id === 'next-btn') {
                if (currentStep === 5) {
                    showResults();
                } else {
                    currentStep = Math.min(5, currentStep + 1);
                    updateUI();
                }
            }

            if (e.target.id === 'retake-btn') {
                resetQuiz();
            }
        });

        updateUI();
    });
})();
