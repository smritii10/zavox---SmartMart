
// =====================================
// SMARTMART - RANDOM LIVE DATA
// =====================================

// Navigation
const links = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.page-section');
const sidebar = document.getElementById('sidebar');

function activate(id) {
    sections.forEach(s =>
        s.classList.toggle('active', s.id === id)
    );

    links.forEach(a =>
        a.classList.toggle('active', a.dataset.section === id)
    );

    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (innerWidth < 760) sidebar.classList.remove('open');
}

links.forEach(a => {
    a.addEventListener('click', e => {
        e.preventDefault();
        const id = a.dataset.section;
        history.replaceState(null, '', '#' + id);
        activate(id);
    });
});

document.getElementById('menu').addEventListener('click', () => {
    sidebar.classList.toggle('open');
});

const initial = location.hash.slice(1) || 'overview';
activate(document.getElementById(initial) ? initial : 'overview');

// Toast notification
let toastTimer;

function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        el.classList.remove('show');
    }, 2200);
}

// Random number generator
function random(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// =====================================
// CHARTS
// =====================================

const base = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: { display: false }
    },
    scales: {
        x: {
            grid: { display: false },
            ticks: { font: { size: 9 }, color: '#8b94a8' }
        },
        y: {
            grid: { color: '#eef0f5' },
            ticks: { font: { size: 9 }, color: '#8b94a8' },
            beginAtZero: true
        }
    }
};

const chartInstances = {};

function createChart(id, type, labels, data) {
    const el = document.getElementById(id);
    if (!el) return;

    chartInstances[id] = new Chart(el, {
        type: type,
        data: {
            labels: labels,
            datasets: [{
                data: data,
                borderWidth: 2,
                backgroundColor: 'rgba(91,92,226,.12)',
                borderColor: '#5b5ce2',
                pointRadius: 3,
                fill: type === 'line',
                tension: 0.35,
                borderRadius: 5
            }]
        },
        options: base
    });
}

function updateChart(id, min, max) {
    const chart = chartInstances[id];

    if (!chart) return;

    chart.data.datasets[0].data =
        chart.data.labels.map(() => random(min, max));

    chart.update();
}

// Initial charts
createChart(
    'trafficChart',
    'line',
    ['9 AM','10','11','12 PM','1','2','3','4','5','6','7','8'],
    Array.from({length: 12}, () => random(50, 220))
);

createChart(
    'dwellChart',
    'bar',
    ['Entrance','Fashion','Beauty','Electronics','Grocery','Checkout'],
    Array.from({length: 6}, () => random(5, 30))
);

createChart(
    'footfallChart',
    'line',
    ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
    Array.from({length: 7}, () => random(6000, 10000))
);

createChart(
    'queueChart',
    'line',
    ['10 AM','12 PM','2 PM','4 PM','6 PM','8 PM'],
    Array.from({length: 6}, () => random(2, 10))
);

createChart(
    'reportChart',
    'bar',
    ['Visitors','Dwell','Queue','Stock','Staff'],
    Array.from({length: 5}, () => random(60, 100))
);

// =====================================
// UPDATE DASHBOARD VALUES
// =====================================

function updateDashboard() {

    // Overview statistics
    const overview = document.querySelectorAll('#overview .stat');

    overview[0].querySelector('strong').textContent =
        random(1000, 2000).toLocaleString();

    overview[1].querySelector('strong').textContent =
        random(10, 30) + 'm ' + random(10, 59) + 's';

    overview[2].querySelector('strong').textContent =
        '0' + random(2, 9) + 'm ' + random(10, 59) + 's';

    overview[3].querySelector('strong').textContent =
        random(5, 30);

    // Shopper analytics
    const shopper = document.querySelectorAll('#shopper .stat');

    shopper[0].querySelector('strong').textContent = random(80, 250);

    shopper[1].querySelector('strong').textContent =
        random(10, 25) + 'm ' + random(10, 59) + 's';

    shopper[2].querySelector('strong').textContent =
        random(20, 60) + '%';

    const zones = ['Electronics', 'Fashion', 'Beauty', 'Grocery'];

    shopper[3].querySelector('strong').textContent =
        zones[random(0, 3)];

    // Zone activity
    document.querySelectorAll('.zone-list > div').forEach(zone => {
        const count = random(10, 60);

        zone.querySelector('b').textContent =
            count + ' shoppers';

        zone.querySelector('.bar i').style.width =
            random(20, 95) + '%';
    });

    // Footfall metrics
    const footfall = document.querySelectorAll('#footfall .metric-card');

    footfall[0].querySelector('small').textContent =
        random(100, 300) + ' visitors';

    footfall[1].querySelector('small').textContent =
        random(6000, 10000).toLocaleString() + ' visitors';

    // Heatmap values
    document.querySelectorAll('.map-zone b').forEach(zone => {
        zone.textContent = random(10, 70);
    });

    // Inventory statistics
    const inventory = document.querySelectorAll('#inventory .stat');

    inventory[1].querySelector('strong').textContent = random(5, 30);
    inventory[2].querySelector('strong').textContent = random(0, 8);

    inventory[3].querySelector('strong').textContent =
        random(90, 99) + '.' + random(0, 9) + '%';

    // Inventory table stock
    document.querySelectorAll('#inventory tbody tr').forEach(row => {
        const stock = random(0, 40);
        const capacity = random(40, 100);

        row.cells[2].textContent = stock + ' / ' + capacity;

        const status = row.cells[3].querySelector('.pill');

        if (stock === 0) {
            status.textContent = 'Out of stock';
            status.className = 'pill red';
        } else if (stock < capacity * 0.3) {
            status.textContent = 'Low';
            status.className = 'pill orange';
        } else {
            status.textContent = 'Available';
            status.className = 'pill orange';
        }
    });

    // Queue management
    document.querySelectorAll('.queue-card').forEach(card => {
        const count = random(1, 15);

        card.querySelector('strong').textContent = count;

        card.querySelector('b').textContent =
            random(1, 9) + 'm ' + random(10, 59) + 's avg wait';

        card.classList.toggle('danger', count >= 10);
        card.classList.toggle('good', count < 10);
    });

    // Staff statistics
    const staff = document.querySelectorAll('#staff .stat');

    staff[0].querySelector('strong').textContent = random(18, 30);
    staff[1].querySelector('strong').textContent = random(4, 10);
    staff[2].querySelector('strong').textContent = random(8, 18);
    staff[3].querySelector('strong').textContent = random(1, 6);

    // Update charts
    updateChart('trafficChart', 40, 250);
    updateChart('dwellChart', 5, 30);
    updateChart('footfallChart', 6000, 10000);
    updateChart('queueChart', 2, 12);
    updateChart('reportChart', 60, 100);

    // Update time
    const now = new Date();

    console.log(
        'SmartMart data updated:',
        now.toLocaleTimeString()
    );
}

// =====================================
// MANUAL REFRESH BUTTON
// =====================================

document.querySelector('#overview .hero .primary')
    .addEventListener('click', () => {

        updateDashboard();
        toast('Dashboard refreshed with new data!');
    });

// =====================================
// AUTOMATIC LIVE UPDATES
// =====================================

// Generate new random values every 5 seconds
setInterval(updateDashboard, 5000);

// First update
updateDashboard();
