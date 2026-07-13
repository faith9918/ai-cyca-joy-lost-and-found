let currentMode = 'lost';
let lastAnalysis = "";

function setMode(mode) {
    currentMode = mode;
    const btnLost = document.getElementById('btnLost');
    const btnFound = document.getElementById('btnFound');
    
    if (mode === 'lost') {
        btnLost.className = "flex-1 py-3 rounded-xl bg-yellow-400 text-black font-bold transition-all hover:scale-105";
        btnFound.className = "flex-1 py-3 rounded-xl bg-slate-800 text-slate-400 font-bold transition-all hover:scale-105 border border-slate-700";
    } else {
        btnFound.className = "flex-1 py-3 rounded-xl bg-yellow-400 text-black font-bold transition-all hover:scale-105";
        btnLost.className = "flex-1 py-3 rounded-xl bg-slate-800 text-slate-400 font-bold transition-all hover:scale-105 border border-slate-700";
    }
}

async function analyzeCase() {
    const description = document.getElementById('description').value;
    const btn = document.getElementById('analyzeBtn');
    const btnText = document.getElementById('btnText');
    const btnIcon = document.getElementById('btnIcon');
    const resultSection = document.getElementById('resultSection');

    if (!description.trim()) {
        Swal.fire({ icon: 'warning', title: '단서 부족', text: '설명을 입력해야 수사를 시작할 수 있습니다.', background: '#1e293b', color: '#fff' });
        return;
    }

    // 로딩 상태 전환
    btn.disabled = true;
    btnText.innerText = "AI 탐정이 단서를 분석 중입니다...";
    btnIcon.className = "fas fa-spinner fa-spin";
    
    try {
        const response = await fetch('/api/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ mode: currentMode, text: description })
        });

        const data = await response.json();

        if (data.error) throw new Error(data.error);

        renderResult(data);
        lastAnalysis = `카테고리는 ${data.category}입니다. 특징은 ${data.keywords.join(', ')} 입니다. ${data.advice}`;
        
        resultSection.classList.remove('hidden');
        window.scrollTo({ top: resultSection.offsetTop, behavior: 'smooth' });
        
        Swal.fire({ icon: 'success', title: '수사 완료', text: '분석 결과를 확인하세요!', background: '#1e293b', color: '#fff', confirmButtonColor: '#7c3aed' });

    } catch (error) {
        Swal.fire({ icon: 'error', title: '수사 실패', text: '통신 중 오류가 발생했습니다.', background: '#1e293b', color: '#fff' });
    } finally {
        btn.disabled = false;
        btnText.innerText = "분석 시작 (Start Investigation)";
        btnIcon.className = "fas fa-magnifying-glass";
    }
}

function renderResult(data) {
    const container = document.getElementById('resultContent');
    container.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="p-4 bg-slate-900/50 rounded-xl border border-slate-700">
                <p class="text-xs text-purple-400 mb-1 tracking-tighter">CATEGORY</p>
                <p class="text-lg font-bold">${data.category}</p>
            </div>
            <div class="p-4 bg-slate-900/50 rounded-xl border border-slate-700">
                <p class="text-xs text-purple-400 mb-1 tracking-tighter">PREDICTED LOCATION</p>
                <p class="text-lg font-bold">${data.inferredLocation}</p>
            </div>
        </div>
        <div class="p-4 bg-slate-900/50 rounded-xl border border-slate-700">
            <p class="text-xs text-purple-400 mb-1 tracking-tighter">KEY EVIDENCE (특징)</p>
            <div class="flex flex-wrap gap-2 mt-2">
                ${data.keywords.map(k => `<span class="px-3 py-1 bg-yellow-400/10 text-yellow-400 border border-yellow-400/30 rounded-full text-sm">#${k}</span>`).join('')}
            </div>
        </div>
        <div class="p-6 bg-purple-900/20 rounded-xl border border-purple-500/30 mt-4 italic text-slate-200">
            <i class="fas fa-quote-left mr-2 text-purple-500"></i>
            ${data.advice}
        </div>
    `;
}

function speakResult() {
    if (!lastAnalysis) return;
    const utterance = new SpeechSynthesisUtterance(lastAnalysis);
    utterance.lang = 'ko-KR';
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
}