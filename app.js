/* Safe or Risky? - Game Logic */
(function(){
    const $ = id => document.getElementById(id);
    
    // Game State
    let state = {
        score: 0,
        currentRound: 1,
        currentScenarioIdx: 0,
        scenarios: [], // Will hold scenarios for current round
        roundScenarios: [], // Original unshuffled
        correctCount: 0,
        wrongCount: 0,
        totalCorrect: 0,
        streak: 0,
        maxStreak: 0,
        isAnswering: false
    };

    // Background Canvas Effect
    function initBG(){
        const c = $('bg-canvas'), ctx = c.getContext('2d');
        let w, h, particles = [];
        function resize(){ w = c.width = innerWidth; h = c.height = innerHeight; }
        resize(); window.addEventListener('resize', resize);
        for(let i=0; i<60; i++) {
            particles.push({
                x: Math.random()*w, 
                y: Math.random()*h, 
                r: Math.random()*2+1, 
                dx: (Math.random()-.5)*.5, 
                dy: (Math.random()-.5)*.5, 
                a: Math.random()*.5+.2
            });
        }
        function draw(){
            ctx.clearRect(0,0,w,h);
            particles.forEach(p=>{
                ctx.beginPath();
                ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
                ctx.fillStyle=`rgba(34,232,255,${p.a})`;
                ctx.fill();
                p.x+=p.dx; p.y+=p.dy;
                if(p.x<0||p.x>w) p.dx*=-1;
                if(p.y<0||p.y>h) p.dy*=-1;
            });
            requestAnimationFrame(draw);
        }
        draw();
    }

    function switchScreen(from, to){
        if(from) from.classList.remove('active');
        to.classList.add('active');
        to.scrollTop = 0;
    }

    function showScorePopup(val){
        const p = $('score-popup');
        p.textContent = (val>0?'+':'')+val;
        p.className = 'score-popup '+(val>0?'positive':'negative');
        void p.offsetWidth; // Trigger reflow
        p.classList.add('show');
        setTimeout(()=>p.classList.remove('show'), 1500);
    }

    function updateHUD(){
        $('score-display').textContent = state.score;
        $('round-display').textContent = `${state.currentRound} / ${ROUNDS.length}`;
        
        const roundData = ROUNDS.find(r => r.id === state.currentRound);
        if(roundData) {
            $('category-title').textContent = roundData.title;
            $('category-title').style.color = roundData.color;
        }

        const totalInRound = state.roundScenarios.length;
        const current = Math.min(state.currentScenarioIdx + 1, totalInRound);
        const pct = totalInRound > 0 ? (current / totalInRound) * 100 : 0;
        
        $('progress-bar').style.width = pct + '%';
        $('progress-text').textContent = `${current}/${totalInRound}`;
    }

    function showStreak(count) {
        const ind = $('streak-indicator');
        if (count >= 2) {
            ind.textContent = `🔥 ตอบถูกติดกัน x${count}!`;
            ind.classList.add('show');
            setTimeout(() => ind.classList.remove('show'), 2000);
        } else {
            ind.classList.remove('show');
        }
    }

    // Load Round Setup
    function startRound(roundId) {
        state.currentRound = roundId;
        state.currentScenarioIdx = 0;
        state.correctCount = 0;
        state.wrongCount = 0;
        
        // Filter and shuffle scenarios for this round
        const roundData = ROUNDS.find(r => r.id === roundId);
        state.roundScenarios = SCENARIOS.filter(s => s.round === roundId);
        state.scenarios = [...state.roundScenarios].sort(() => Math.random() - 0.5);

        // Show Round Briefing
        const briefing = $('round-briefing');
        $('briefing-icon').textContent = roundData.icon;
        $('briefing-title').textContent = `ด่านที่ ${roundId}: ${roundData.title}`;
        $('briefing-subtitle').textContent = roundData.subtitle;
        $('briefing-scenario').textContent = roundData.description;
        briefing.style.display = 'flex';
        
        updateHUD();
    }

    // Load Next Scenario
    function loadScenario() {
        if(state.currentScenarioIdx >= state.scenarios.length) {
            showRoundResult();
            return;
        }

        const scenario = state.scenarios[state.currentScenarioIdx];
        state.isAnswering = false;

        // Reset UI
        $('feedback-panel').classList.remove('show', 'correct', 'wrong');
        $('btn-safe').className = 'choice-btn safe-btn';
        $('btn-risky').className = 'choice-btn risky-btn';
        $('btn-safe').disabled = false;
        $('btn-risky').disabled = false;

        // Populate Content
        $('scenario-number').textContent = `สถานการณ์ ${state.currentScenarioIdx + 1} / ${state.scenarios.length}`;
        $('scenario-icon').textContent = scenario.icon;
        if(scenario.image) {
            $('scenario-image').src = scenario.image;
            $('scenario-image').style.display = 'block';
        } else {
            $('scenario-image').style.display = 'none';
        }
        $('scenario-text').textContent = scenario.behavior;

        // Re-animate card entrance
        const card = $('scenario-card');
        card.classList.remove('enter');
        void card.offsetWidth; // trigger reflow
        card.classList.add('enter');

        updateHUD();
    }

    // Handle Choice Selection
    function handleChoice(choice) {
        if(state.isAnswering) return;
        state.isAnswering = true;

        const scenario = state.scenarios[state.currentScenarioIdx];
        const isCorrect = choice === scenario.answer;
        
        // Disable buttons
        $('btn-safe').disabled = true;
        $('btn-risky').disabled = true;

        const safeBtn = $('btn-safe');
        const riskyBtn = $('btn-risky');

        // Styling buttons based on answer
        if(isCorrect) {
            state.streak++;
            state.correctCount++;
            state.totalCorrect++;
            if(state.streak > state.maxStreak) state.maxStreak = state.streak;
            
            // Score calc: base + streak bonus
            const points = 100 + (state.streak > 1 ? (state.streak-1)*20 : 0);
            state.score += points;
            showScorePopup(points);
            showStreak(state.streak);
            
            // Highlight selected correct
            if(choice === 'safe') safeBtn.classList.add('selected-correct');
            else riskyBtn.classList.add('selected-correct');
            
        } else {
            state.streak = 0;
            state.wrongCount++;
            state.score = Math.max(0, state.score - 30);
            showScorePopup(-30);
            
            // Highlight selected wrong and reveal correct
            if(choice === 'safe') {
                safeBtn.classList.add('selected-wrong');
                riskyBtn.classList.add('reveal-correct');
            } else {
                riskyBtn.classList.add('selected-wrong');
                safeBtn.classList.add('reveal-correct');
            }
        }

        updateHUD();
        showFeedback(isCorrect, scenario, choice);
    }

    // Show Feedback Panel
    function showFeedback(isCorrect, scenario, userChoice) {
        const panel = $('feedback-panel');
        const icon = $('feedback-icon');
        const title = $('feedback-title');
        
        panel.className = `feedback-panel ${isCorrect ? 'correct' : 'wrong'}`;
        
        if(isCorrect) {
            icon.textContent = '✅';
            title.textContent = `ถูกต้อง! นี่คือพฤติกรรมที่ ${scenario.answer === 'safe' ? 'ปลอดภัย' : 'เสี่ยง'}`;
        } else {
            icon.textContent = '❌';
            title.textContent = `ผิดพลาด! จริงๆ แล้วนี่คือพฤติกรรมที่ ${scenario.answer === 'safe' ? 'ปลอดภัย' : 'เสี่ยง'}`;
        }

        $('feedback-explanation').textContent = scenario.explanation;
        $('feedback-tip-text').textContent = scenario.tip;
        
        // Use timeout to allow CSS animation to play
        setTimeout(() => {
            panel.classList.add('show');
            // Scroll to show full feedback
            setTimeout(() => {
                const gameArea = $('game-area');
                gameArea.scrollTo({top: gameArea.scrollHeight, behavior: 'smooth'});
            }, 100);
        }, 300);
    }

    // Show Round Result
    function showRoundResult() {
        const overlay = $('result-overlay');
        const content = $('result-content');
        
        const total = state.scenarios.length;
        const correct = state.correctCount;
        const pct = Math.round((correct / total) * 100);
        
        // Define result styling
        if(pct === 100) {
            content.style.borderColor = 'var(--green)';
            $('result-icon').textContent = '🌟';
            $('result-title').textContent = 'สมบูรณ์แบบ!';
            $('result-title').style.color = 'var(--green)';
            $('result-desc').textContent = 'คุณวิเคราะห์สถานการณ์ได้อย่างยอดเยี่ยม ไร้ที่ติ';
        } else if (pct >= 60) {
            content.style.borderColor = 'var(--cyan)';
            $('result-icon').textContent = '👍';
            $('result-title').textContent = 'ทำได้ดี!';
            $('result-title').style.color = 'var(--cyan)';
            $('result-desc').textContent = 'คุณมีความเข้าใจที่ดี แต่ยังต้องระวังบางจุด';
        } else {
            content.style.borderColor = 'var(--red)';
            $('result-icon').textContent = '⚠️';
            $('result-title').textContent = 'ต้องระวังตัวมากขึ้น!';
            $('result-title').style.color = 'var(--red)';
            $('result-desc').textContent = 'คุณมีความเสี่ยงสูงที่จะตกเป็นเหยื่อภัยไซเบอร์';
        }

        $('result-stats').innerHTML = `
            <div class="result-stat"><span class="result-stat-val">${correct}/${total}</span><span class="result-stat-lbl">ตอบถูก</span></div>
            <div class="result-stat"><span class="result-stat-val">${pct}%</span><span class="result-stat-lbl">ความแม่นยำ</span></div>
        `;

        const isLastRound = state.currentRound >= ROUNDS.length;
        $('btn-next-round-text').textContent = isLastRound ? '🏆 ดูผลสรุปทั้งหมด' : '➡️ ด่านถัดไป';
        
        overlay.classList.add('active');
    }

    // Generate Knowledge Grid for Final Screen
    function generateKnowledgeSummary() {
        const grid = $('knowledge-grid');
        grid.innerHTML = '';
        
        KNOWLEDGE_SUMMARY.forEach(kn => {
            let html = `
                <div class="knowledge-card" style="border-left: 4px solid ${kn.color}">
                    <div class="knowledge-header">
                        <span class="knowledge-icon">${kn.icon}</span>
                        <div>
                            <div class="knowledge-title" style="color: ${kn.color}">${kn.title}</div>
                            <div style="font-size: 0.7rem; color: var(--text-dim)">${kn.titleTh}</div>
                        </div>
                    </div>
                    <ul class="knowledge-list">
            `;
            kn.points.forEach(p => {
                html += `<li>${p}</li>`;
            });
            html += `</ul></div>`;
            grid.innerHTML += html;
        });
    }

    // Show Final Result Screen
    function showFinalScreen() {
        switchScreen($('game-screen'), $('final-screen'));
        
        const totalScenarios = SCENARIOS.length;
        const totalCorrect = state.totalCorrect;
        const accuracy = Math.round((totalCorrect / totalScenarios) * 100);
        
        // Update Stats
        $('final-score').textContent = state.score;
        $('final-max').textContent = '/ ' + (totalScenarios * 100 + 500); // Approximate max
        
        setTimeout(() => {
            $('final-accuracy-bar').style.width = accuracy + '%';
        }, 500);
        $('final-accuracy-percent').textContent = accuracy + '%';
        
        $('stat-correct').textContent = totalCorrect;
        $('stat-wrong').textContent = totalScenarios - totalCorrect;
        $('stat-streak').textContent = state.maxStreak;
        
        // Rank logic
        let rank, rankText, auraColor;
        if(accuracy >= 90) {
            rank = '🏆'; rankText = 'Security Expert - ปลอดภัยระดับสูงสุด!'; auraColor = 'rgba(51,255,170,.4)';
            $('final-shield-icon').textContent = '🛡️';
        }
        else if(accuracy >= 70) {
            rank = '🥈'; rankText = 'Security Aware - ป้องกันตัวเองได้ดี!'; auraColor = 'rgba(34,232,255,.3)';
            $('final-shield-icon').textContent = '🔒';
        }
        else if(accuracy >= 50) {
            rank = '🥉'; rankText = 'At Risk - ยังมีความเสี่ยงบางจุด'; auraColor = 'rgba(255,221,51,.3)';
            $('final-shield-icon').textContent = '⚠️';
        }
        else {
            rank = '☠️'; rankText = 'Vulnerable - อันตราย! ต้องปรับพฤติกรรมด่วน'; auraColor = 'rgba(255,68,102,.3)';
            $('final-shield-icon').textContent = '🚨';
        }
        
        $('final-title').textContent = rank + ' สรุปผลการทดสอบ';
        $('final-rank-text').textContent = rankText;
        $('final-shield-aura').style.background = `radial-gradient(circle, ${auraColor}, transparent 70%)`;
        
        generateKnowledgeSummary();
    }

    function initGame() {
        state = {
            score: 0, currentRound: 1, currentScenarioIdx: 0,
            scenarios: [], roundScenarios: [], correctCount: 0, wrongCount: 0,
            totalCorrect: 0, streak: 0, maxStreak: 0, isAnswering: false
        };
        startRound(1);
    }

    // Event Listeners
    $('btn-start').addEventListener('click', () => switchScreen($('welcome-screen'), $('tutorial-screen')));
    
    $('btn-play').addEventListener('click', () => {
        switchScreen($('tutorial-screen'), $('game-screen'));
        initGame();
    });
    
    $('btn-start-round').addEventListener('click', () => {
        $('round-briefing').style.display = 'none';
        loadScenario();
    });

    $('btn-safe').addEventListener('click', () => handleChoice('safe'));
    $('btn-risky').addEventListener('click', () => handleChoice('risky'));

    $('btn-next-scenario').addEventListener('click', () => {
        state.currentScenarioIdx++;
        loadScenario();
    });

    $('btn-next-round').addEventListener('click', () => {
        $('result-overlay').classList.remove('active');
        if(state.currentRound >= ROUNDS.length) {
            showFinalScreen();
        } else {
            startRound(state.currentRound + 1);
        }
    });

    $('btn-retry').addEventListener('click', () => {
        switchScreen($('final-screen'), $('game-screen'));
        initGame();
    });

    $('btn-exit-game').addEventListener('click', () => {
        if(confirm("ต้องการออกจากเกมและกลับไปหน้าแรกใช่หรือไม่? ความคืบหน้าจะไม่ถูกบันทึก")) {
            switchScreen($('game-screen'), $('welcome-screen'));
        }
    });

    // Start
    initBG();
})();
