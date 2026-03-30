function initDashboard() {
    console.log("Dashboard Loaded");
    renderGraph();
}

function addNewHabit(suggestedName = null) {
    const input = document.getElementById('habit-input');
    const habitName = suggestedName ? suggestedName : input.value.trim();

    if (!habitName) return;

    const list = document.getElementById('habit-list');
    const card = document.createElement('div');
    card.className = 'card habit-card';
    
    // Generate 30 boxes
    let boxesHTML = '';
    for (let i = 1; i <= 30; i++) {
        boxesHTML += `<div class="day-box" onclick="this.classList.toggle('active')">${i}</div>`;
    }

    card.innerHTML = `
        <h4 class="habit-title">${habitName}</h4>
        <div class="grid-30">${boxesHTML}</div>
    `;

    list.prepend(card);
    if (!suggestedName) input.value = '';
}

function renderGraph() {
    const ctx = document.getElementById('performanceChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Habits Completed',
                data: [3, 5, 4, 8, 6, 9, 12],
                borderColor: '#6366f1',
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } }
        }
    });
}