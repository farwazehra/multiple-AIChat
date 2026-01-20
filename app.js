tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          colors: {
            oris: {
              bg:  '#020617',
              panel:'#0A1022',
                            sidebar:'#060B1D',
card: '#0E1629',
              card2:'#182946',
              line: '#171C2E',
              text: '#E6EAF2',
              muted:'#A7B2C7',
              brand:'#4EA3F2',
              brand2:'#8E63F5',
              good:'#22c55e',
              warn:'#facc15',
              bad: '#ef4444'
            }
          },
          boxShadow: {
            soft: "0 10px 30px rgba(0,0,0,.35)"
          }
        }
      }
    }

document.addEventListener('DOMContentLoaded', () => {
/* ------------------------- Tools Dropdown - Initialize First ------------------------- */
// Initialize tools dropdown immediately to ensure it works
(function initToolsDropdownImmediate() {
  const toolsBtn = document.getElementById('toolsBtn');
  const toolsDropdown = document.getElementById('toolsDropdown');

  if (!toolsBtn || !toolsDropdown) {
    // Retry after a short delay if elements aren't ready
    setTimeout(initToolsDropdownImmediate, 50);
    return;
  }

  console.log('Initializing tools dropdown immediately...', { toolsBtn, toolsDropdown });
  
  let isDropdownOpen = false;
  
  // Toggle dropdown on button click
  toolsBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    e.preventDefault();
    
    console.log('Tools button clicked! Current state:', isDropdownOpen);
    
    isDropdownOpen = !isDropdownOpen;
    
    if (isDropdownOpen) {
      toolsDropdown.classList.remove('hidden');
      toolsDropdown.style.display = 'block';
      toolsDropdown.style.visibility = 'visible';
      toolsDropdown.style.opacity = '1';
      console.log('Tools dropdown opened - classes:', toolsDropdown.className);
    } else {
      toolsDropdown.classList.add('hidden');
      toolsDropdown.style.display = 'none';
      console.log('Tools dropdown closed');
    }
  });

  // Tool option handlers
  const toolOptions = document.querySelectorAll('.tool-option');
  console.log('Found tool options:', toolOptions.length);
  toolOptions.forEach(option => {
    option.addEventListener('click', function(e) {
      e.stopPropagation();
      const toolName = option.querySelector('.font-medium').textContent;
      toolsDropdown.classList.add('hidden');
      toolsDropdown.style.display = 'none';
      isDropdownOpen = false;
      
      // Update input placeholder based on tool
      const chatInput = document.getElementById('chatInput');
      if (chatInput) {
        if (toolName === 'Guided Learning') {
          chatInput.placeholder = 'What would you like to learn?';
        } else if (toolName === 'Deep Research') {
          chatInput.placeholder = 'What topic should I research?';
        } else if (toolName === 'Create images') {
          chatInput.placeholder = 'Describe the image you want to create...';
        } else if (toolName === 'Canvas') {
          chatInput.placeholder = 'Start your visual workspace...';
        }
      }
    });
  });

  // Close tools dropdown when clicking outside
  document.addEventListener('click', function(e) {
    if (isDropdownOpen) {
      const clickedInsideButton = toolsBtn.contains(e.target);
      const clickedInsideDropdown = toolsDropdown.contains(e.target);
      
      if (!clickedInsideButton && !clickedInsideDropdown) {
        toolsDropdown.classList.add('hidden');
        toolsDropdown.style.display = 'none';
        isDropdownOpen = false;
        console.log('Tools dropdown closed by outside click');
      }
    }
  });
})();

/* ------------------------- Theme toggle (on/off switch) ------------------------- */
/* ------------------------- Cached DOM refs ------------------------- */
const pageTitle = document.getElementById('pageTitle');
const pageSubtitle = document.getElementById('pageSubtitle');
const view = document.getElementById('view');

function applyTheme(isDark){
  document.documentElement.classList.toggle('dark', isDark);
  localStorage.setItem('oris-theme', isDark ? 'dark' : 'light');

  const toggle = document.getElementById('themeToggle');
  const knob = document.getElementById('themeKnob');
  if(toggle && knob){
    toggle.setAttribute('aria-checked', isDark ? 'true' : 'false');
    knob.classList.toggle('translate-x-6', isDark);
    knob.classList.toggle('translate-x-1', !isDark);
  }
}

(function initTheme(){
  const saved = localStorage.getItem('oris-theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = saved ? saved === 'dark' : prefersDark;
  applyTheme(isDark);
})();

document.getElementById('themeToggle').addEventListener('click', () => {
  const nextIsDark = !document.documentElement.classList.contains('dark');
  applyTheme(nextIsDark);
});

/* ------------------------- Sidebar dropdowns ------------------------- */
document.querySelectorAll('.dd-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const key = btn.getAttribute('data-dd');
    const panel = document.querySelector(`[data-dd-panel="${key}"]`);
    const chevron = btn.querySelector('.dd-chevron');
    const open = !panel.classList.contains('hidden');
    panel.classList.toggle('hidden', open);
    chevron.style.transform = open ? 'rotate(0deg)' : 'rotate(180deg)';
  });
});

/* ------------------------- Simple hash router ------------------------- */
function setActiveNav(route){
  document.querySelectorAll('.navlink').forEach(a => a.classList.remove('bg-slate-100','dark:bg-white/10','font-semibold'));
  const map = {
    'dashboard': 'dashboard',
    'ai-servers': 'ai-servers'
  };
  const key = map[route] || null;
  if(!key) return;
  const active = document.querySelector(`[data-nav="${key}"]`);
  if(active){
    active.classList.add('bg-slate-100','dark:bg-white/10','font-semibold');
  }
}

function cardBase(){
  return "rounded-2xl border border-slate-200/70 dark:border-oris-line bg-white/70 dark:bg-oris-card backdrop-blur shadow-soft overflow-hidden";
}

function renderDashboard(){
  if (pageTitle) pageTitle.textContent = "Smart Dashboard";
  if (pageSubtitle) pageSubtitle.textContent = "Overview of AI servers, integrations, and workflows.";

  if (!view) {
    console.warn('View element not found, skipping dashboard render');
    return;
  }

  view.innerHTML = `
    <!-- KPI Row -->
    <section class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      ${kpi("AI Servers Online", "3", "▲ 100% uptime", "good", "kpi1", "donut")}
      ${kpi("Active Workflows", "12", "▲ 3 today", "brand", "kpi2", "spark")}
      ${kpi("GPU Utilization", "68%", "▼ 4% vs yesterday", "warn", "kpi3", "donut")}
      ${kpi("Alerts", "2", "1 critical, 1 warning", "bad", "kpi4", "spark")}
    </section>

    <!-- Charts + Activity -->
    <section class="grid grid-cols-1 xl:grid-cols-3 gap-4 items-stretch">
      <div class="${cardBase()} p-5 xl:col-span-2">
        <div class="flex items-center justify-between">
          <div>
            <div class="text-sm font-medium">AI Resource Utilization</div>
            <div class="text-xs text-slate-500 dark:text-oris-muted">CPU & GPU usage (last 24h)</div>
          </div>
          <div class="text-xs text-slate-500 dark:text-oris-muted">Updated just now</div>
        </div>
        <div class="mt-4">
          <canvas id="utilChart" height="120"></canvas>
        </div>
      </div>

      <div class="${cardBase()} p-5">
        <div class="flex items-center justify-between">
          <div>
            <div class="text-sm font-medium">Active Workflows</div>
            <div class="text-xs text-slate-500 dark:text-oris-muted">Running jobs & automation</div>
          </div>
          <button class="text-xs font-medium text-oris-brand hover:underline">View all</button>
        </div>
        <div class="mt-4 space-y-3">
          ${activity("Real Estate", "3 jobs • SLA ok", "good")}
          ${activity("Hiring", "2 jobs • 1 queued", "brand")}
          ${activity("Marketing", "4 jobs • spike detected", "warn")}
          ${activity("Finance", "3 jobs • audit soon", "bad")}
        </div>
      </div>
    </section>

    <!-- Integrations + Table -->
    <section class="grid grid-cols-1 xl:grid-cols-3 gap-4">
      <div class="${cardBase()} p-5">
        <div class="flex items-center justify-between">
          <div>
            <div class="text-sm font-medium">External AI Usage</div>
            <div class="text-xs text-slate-500 dark:text-oris-muted">Connected providers</div>
          </div>
          <button class="text-xs font-medium text-oris-brand hover:underline">Manage</button>
        </div>

        <div class="mt-4 grid grid-cols-2 gap-3">
          ${chip("ChatGPT", "Connected")}
          ${chip("Claude", "Connected")}
          ${chip("Midjourney", "Connected")}
          ${chip("RunwayML", "Connected")}
          ${chip("Whisper", "Connected")}
          ${chip("ElevenLabs", "Connected")}
        </div>

        <div class="mt-4 ${cardBase()} p-4 bg-white/40 dark:bg-white/5">
          <div class="flex items-center justify-between">
            <div class="text-xs text-slate-500 dark:text-oris-muted">Monthly Spend</div>
            <div class="text-sm font-semibold">$2,460</div>
          </div>
          <div class="mt-3">
            <canvas id="spendChart" height="110"></canvas>
          </div>
        </div>
      </div>

      <div class="${cardBase()} p-5 xl:col-span-2">
        <div class="flex items-center justify-between">
          <div>
            <div class="text-sm font-medium">Recent Activity</div>
            <div class="text-xs text-slate-500 dark:text-oris-muted">Jobs, deployments, and alerts</div>
          </div>
          <div class="flex items-center gap-2">
            <button class="rounded-xl px-3 py-2 text-xs border border-slate-200 dark:border-oris-line bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10">Export</button>
            <button class="rounded-xl px-3 py-2 text-xs border border-slate-200 dark:border-oris-line bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10">Filter</button>
          </div>
        </div>

        <div class="mt-4 overflow-hidden rounded-2xl border border-slate-200/70 dark:border-oris-line">
          <table class="w-full text-sm">
            <thead class="bg-slate-50/80 dark:bg-white/5 text-slate-600 dark:text-oris-muted">
              <tr>
                <th class="text-left px-4 py-3 font-medium">Time</th>
                <th class="text-left px-4 py-3 font-medium">Event</th>
                <th class="text-left px-4 py-3 font-medium">Service</th>
                <th class="text-left px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200/70 dark:divide-oris-line">
              ${row("2m ago", "Workflow executed: Hiring pipeline", "WorkFlow", "ok")}
              ${row("12m ago", "Model sync completed: ChatGPT", "Data & Models", "ok")}
              ${row("38m ago", "GPU node temperature spike", "AI Servers", "warn")}
              ${row("1h ago", "Failed webhook retry (2/5)", "Integrations", "bad")}
              ${row("2h ago", "New project created: Crypto research", "Projects", "ok")}
              ${row("4h ago", "New API key generated", "Security", "ok")}
              ${row("6h ago", "Storage threshold crossed (80%)", "AI Servers", "warn")}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `;

  // Charts (no explicit colors; Chart.js uses defaults. Styling is controlled by CSS / dark mode background.)
  const utilCtx = document.getElementById('utilChart');
  const spendCtx = document.getElementById('spendChart');

  const isDark = document.documentElement.classList.contains('dark');
  const gridColor = isDark ? "rgba(255,255,255,.08)" : "rgba(15,23,42,.08)";
  const tickColor = isDark ? "rgba(229,231,235,.75)" : "rgba(15,23,42,.7)";

  new Chart(utilCtx, {
    type: 'line',
    data: {
      labels: ["00","03","06","09","12","15","18","21","24"],
      datasets: [
        { label: "CPU", data: [22,28,35,40,44,38,50,46,42], tension: .35, borderWidth: 2, pointRadius: 0, borderColor: getComputedStyle(document.documentElement).getPropertyValue('--oris-chart-1').trim() || '#4EA3F2' },
        { label: "GPU", data: [48,52,58,63,61,66,70,72,68], tension: .35, borderWidth: 2, pointRadius: 0, borderColor: getComputedStyle(document.documentElement).getPropertyValue('--oris-chart-2').trim() || '#8E63F5' }
      ]
    },
    options: {
      responsive: true,
      plugins: { legend: { labels: { color: tickColor } } },
      scales: {
        x: { grid: { color: gridColor }, ticks: { color: tickColor } },
        y: { grid: { color: gridColor }, ticks: { color: tickColor }, suggestedMin: 0, suggestedMax: 100 }
      }
    }
  });

  // KPI mini charts (replace colored squares with infographics)
  function kpiDonut(id, percent, colors){
    const c = document.getElementById(id);
    if(!c) return;
    return new Chart(c, {
      type: 'doughnut',
      data: {
        labels: ["Used","Free"],
        datasets: [{ data: [percent, 100 - percent], backgroundColor: colors, borderWidth: 0, cutout: "70%" }]
      },
      options: {
        responsive: false,
        plugins: { legend: { display: false }, tooltip: { enabled: false } }
      }
    });
  }

  function kpiSpark(id, values){
    const c = document.getElementById(id);
    if(!c) return;
    return new Chart(c, {
      type: 'line',
      data: { labels: values.map((_,i)=>i+1), datasets: [{ data: values, tension: .35, borderWidth: 2, pointRadius: 0 }] },
      options: {
        responsive: false,
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
        scales: {
          x: { display: false },
          y: { display: false }
        }
      }
    });
  }

  // Example KPI visuals (edit as you like)
  kpiDonut("kpi1", 92, ["#22c55e", "rgba(34,197,94,.15)"]); // server uptime / health
  kpiDonut("kpi2", 75, ["#4EA3F2", "rgba(78,163,242,.15)"]); // workflows trend
  kpiDonut("kpi3", 68, ["#facc15", "rgba(250,204,21,.2)"]); // GPU utilization
  kpiDonut("kpi4", 40, ["#ef4444", "rgba(239,68,68,.15)"]); // alerts trend

  new Chart(spendCtx, {
    type: 'bar',
    data: {
      labels: ["W1","W2","W3","W4"],
      datasets: [{ label: "Spend ($)", data: [520, 610, 540, 790], borderWidth: 0, backgroundColor: getComputedStyle(document.documentElement).getPropertyValue('--oris-chart-1').trim() || '#4EA3F2' }]
    },
    options: {
      maintainAspectRatio: false,
      plugins: { legend: { labels: { color: tickColor } } },
      scales: {
        x: { grid: { color: gridColor }, ticks: { color: tickColor } },
        y: { grid: { color: gridColor }, ticks: { color: tickColor } }
      }
    }
  });
}

function renderAIServers(){
  if (pageTitle) pageTitle.textContent = "AI Servers";
  if (pageSubtitle) pageSubtitle.textContent = "Luxury infrastructure view: compute, health, integrations, and automations.";

  if (!view) {
    console.warn('View element not found, skipping AI servers render');
    return;
  }

  view.innerHTML = `
    <!-- KPI Row (CryptoClub-style alignment) -->
    <section class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <div class="${cardBase()} p-5">
        <div class="flex items-start justify-between gap-3">
          <div>
            <div class="text-xs text-slate-500 dark:text-oris-muted">GPU Nodes</div>
            <div class="mt-1 text-2xl font-semibold tracking-tight">4× A100</div>
            <div class="mt-1 text-xs text-slate-500 dark:text-oris-muted">Online • Dedicated pool</div>
          </div>
          <div class="h-11 w-11 rounded-full border border-slate-200/70 dark:border-oris-line bg-white/50 dark:bg-white/5 flex items-center justify-center">
            <canvas id="asKpi1" width="44" height="44"></canvas>
          </div>
        </div>
      </div>

      <div class="${cardBase()} p-5">
        <div class="flex items-start justify-between gap-3">
          <div>
            <div class="text-xs text-slate-500 dark:text-oris-muted">Uptime</div>
            <div class="mt-1 text-2xl font-semibold tracking-tight">147 days</div>
            <div class="mt-1 text-xs text-slate-500 dark:text-oris-muted">SLA: Enterprise</div>
          </div>
          <div class="h-11 w-11 rounded-full border border-slate-200/70 dark:border-oris-line bg-white/50 dark:bg-white/5 flex items-center justify-center">
            <canvas id="asKpi2" width="44" height="44"></canvas>
          </div>
        </div>
      </div>

      <div class="${cardBase()} p-5">
        <div class="flex items-start justify-between gap-3">
          <div>
            <div class="text-xs text-slate-500 dark:text-oris-muted">GPU Utilization</div>
            <div class="mt-1 text-2xl font-semibold tracking-tight">68%</div>
            <div class="mt-1 text-xs text-slate-500 dark:text-oris-muted">Peak: 79% • 24h</div>
          </div>
          <div class="h-11 w-11 rounded-full border border-slate-200/70 dark:border-oris-line bg-white/50 dark:bg-white/5 flex items-center justify-center">
            <canvas id="asKpi3" width="44" height="44"></canvas>
          </div>
        </div>
      </div>

      <div class="${cardBase()} p-5">
        <div class="flex items-start justify-between gap-3">
          <div>
            <div class="text-xs text-slate-500 dark:text-oris-muted">Alerts</div>
            <div class="mt-1 text-2xl font-semibold tracking-tight">1</div>
            <div class="mt-1 text-xs text-slate-500 dark:text-oris-muted">Low severity • monitoring on</div>
          </div>
          <div class="h-11 w-11 rounded-full border border-slate-200/70 dark:border-oris-line bg-white/50 dark:bg-white/5 flex items-center justify-center">
            <canvas id="asKpi4" width="44" height="44"></canvas>
          </div>
        </div>
      </div>
    </section>

    <!-- 3-column luxury layout (aligned cards) -->
    <section class="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch xl:[grid-template-rows:auto_auto]">
      <!-- Left: Server + Hardware -->
      <div class="xl:col-span-4 xl:row-span-2 grid gap-4">
        <div class="${cardBase()} p-5">
          <div class="flex items-center justify-between">
            <div>
              <div class="text-sm font-medium">Full Private AI Server</div>
              <div class="text-xs text-slate-500 dark:text-oris-muted">Dedicated nodes for your workloads</div>
            </div>
            <span class="inline-flex items-center rounded-xl px-2.5 py-1 text-xs font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-300">Active</span>
          </div>

          <div class="mt-4 grid grid-cols-2 gap-3">
            ${mini("GPU", "4× NVIDIA A100")}
            ${mini("RAM", "256 GB")}
            ${mini("Storage", "15 TB NVMe")}
            ${mini("Network", "10 Gbps")}
          </div>

          <div class="mt-4 flex items-center justify-between rounded-2xl border border-slate-200/70 dark:border-oris-line bg-white/50 dark:bg-white/5 px-4 py-3">
            <div>
              <div class="text-xs text-slate-500 dark:text-oris-muted">System ID</div>
              <div class="text-sm font-semibold">ID-ORIS-00123</div>
            </div>
            <button class="rounded-xl px-3 py-2 text-xs border border-slate-200 dark:border-oris-line bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10">Go to LLM Interface</button>
          </div>
        </div>

        <div class="${cardBase()} p-5">
          <div class="flex items-center justify-between">
            <div>
              <div class="text-sm font-medium">Server Overview</div>
              <div class="text-xs text-slate-500 dark:text-oris-muted">Temperature • CPU • GPU</div>
            </div>
            <div class="text-xs text-slate-500 dark:text-oris-muted">Updated now</div>
          </div>
          <div class="mt-4 grid grid-cols-3 gap-3">
            ${mini("CPU", "18%")}
            ${mini("GPU", "68%")}
            ${mini("Temp", "72°C")}
          </div>
          <div class="mt-4">
            <canvas id="asHealthLine" height="110"></canvas>
          </div>
        </div>

        <div class="${cardBase()} p-5">
          <div class="flex items-center justify-between">
            <div>
              <div class="text-sm font-medium">Service & Maintenance</div>
              <div class="text-xs text-slate-500 dark:text-oris-muted">Updates, security, diagnostics</div>
            </div>
            <button class="text-xs font-medium text-oris-brand hover:underline">Open</button>
          </div>
          <div class="mt-4 space-y-3">
            ${actionRow("System Updates", "Up to date")}
            ${actionRow("Security Checks", "Scheduled")}
            ${actionRow("Hardware Diagnostics", "Run now")}
            ${actionRow("Monitoring", "24/7 enabled")}
          </div>
        </div>
      </div>

      <!-- Middle (Row 1): AI Interface -->
      <div class="xl:col-span-5 xl:row-start-1">
        <div class="${cardBase()} p-5 h-full">
          <div class="flex items-center justify-between">
            <div>
              <div class="text-sm font-medium">AI Interface</div>
              <div class="text-xs text-slate-500 dark:text-oris-muted">Connected providers & modalities</div>
            </div>
            <button class="text-xs font-medium text-oris-brand hover:underline">Manage</button>
          </div>

          <div class="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="rounded-2xl border border-slate-200/70 dark:border-oris-line bg-white/50 dark:bg-white/5 p-4">
              <div class="text-xs text-slate-500 dark:text-oris-muted">Chat</div>
              <div class="mt-2 flex flex-wrap gap-2">
                ${pill("ChatGPT")}
                ${pill("Claude")}
                ${pill("LLaMA")}
                ${pill("Mistral")}
              </div>
            </div>

            <div class="rounded-2xl border border-slate-200/70 dark:border-oris-line bg-white/50 dark:bg-white/5 p-4">
              <div class="text-xs text-slate-500 dark:text-oris-muted">Image / Video / Audio</div>
              <div class="mt-2 flex flex-wrap gap-2">
                ${pill("Midjourney")}
                ${pill("DALL·E 3")}
                ${pill("Stable Diffusion")}
                ${pill("Runway")}
                ${pill("Pika Labs")}
                ${pill("Whisper")}
                ${pill("ElevenLabs")}
              </div>
            </div>
          </div>

          <!-- Interface summary footer -->
          <div class="mt-4 grid grid-cols-3 gap-3">
            <div class="rounded-2xl border border-slate-200/70 dark:border-oris-line bg-white/40 dark:bg-white/5 p-3 text-center">
              <div class="text-xs text-slate-500 dark:text-oris-muted">Providers</div>
              <div class="mt-1 text-sm font-semibold">11</div>
            </div>
            <div class="rounded-2xl border border-slate-200/70 dark:border-oris-line bg-white/40 dark:bg-white/5 p-3 text-center">
              <div class="text-xs text-slate-500 dark:text-oris-muted">Modalities</div>
              <div class="mt-1 text-sm font-semibold">Chat · Image · Audio · Video</div>
            </div>
            <div class="rounded-2xl border border-slate-200/70 dark:border-oris-line bg-white/40 dark:bg-white/5 p-3 text-center">
              <div class="text-xs text-slate-500 dark:text-oris-muted">Status</div>
              <div class="mt-1 text-sm font-semibold text-emerald-600 dark:text-emerald-300">All Connected</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right (Row 1): Automated workflows -->
      <div class="xl:col-span-3 xl:row-start-1">
        <div class="${cardBase()} p-5 h-full">
          <div class="flex items-center justify-between">
            <div>
              <div class="text-sm font-medium">Automated Workflow</div>
              <div class="text-xs text-slate-500 dark:text-oris-muted">Marketplace</div>
            </div>
            <button class="text-xs font-medium text-oris-brand hover:underline">Browse</button>
          </div>

          <div class="mt-4 space-y-3">
            ${wf("Real Estate Workflow", "3 running")}
            ${wf("Hiring Workflow", "2 running")}
            ${wf("Marketing Workflow", "4 running")}
            ${wf("Customer Service", "1 running")}
            ${wf("Finance Workflow", "2 running")}
          </div>
        </div>
      </div>

      <!-- Middle (Row 2): Network + Utilization -->
      <div class="xl:col-span-5 xl:row-start-2 grid gap-4">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div class="${cardBase()} p-5 min-h-[260px] lg:col-span-2">
            <div class="flex items-center justify-between">
              <div>
                <div class="text-sm font-medium">Network Throughput</div>
                <div class="text-xs text-slate-500 dark:text-oris-muted">Ingress / Egress (Gbps)</div>
              </div>
              <span class="text-xs text-slate-500 dark:text-oris-muted">Realtime</span>
            </div>

            <div class="mt-4 h-44">
              <canvas id="asNetLine"></canvas>
            </div>

            <div class="mt-4 flex items-center justify-between text-xs text-slate-500 dark:text-oris-muted">
              <span>Peak today: <span class="font-medium text-slate-700 dark:text-oris-text">3.6 Gbps</span></span>
              <span>95th percentile</span>
            </div>

            <div class="mt-4 grid grid-cols-2 gap-3">
              <div class="rounded-2xl border border-slate-200/70 dark:border-oris-line bg-white/50 dark:bg-white/5 p-3">
                <div class="text-xs text-slate-500 dark:text-oris-muted">Ingress (avg)</div>
                <div class="text-sm font-semibold">2.4 Gbps</div>
              </div>
              <div class="rounded-2xl border border-slate-200/70 dark:border-oris-line bg-white/50 dark:bg-white/5 p-3">
                <div class="text-xs text-slate-500 dark:text-oris-muted">Egress (avg)</div>
                <div class="text-sm font-semibold">1.6 Gbps</div>
              </div>
            </div>
          </div>

          <div class="${cardBase()} p-5 lg:col-span-2">
            <div class="flex items-center justify-between">
              <div>
                <div class="text-sm font-medium">Utilization by Node</div>
                <div class="text-xs text-slate-500 dark:text-oris-muted">A100-01…A100-04</div>
              </div>
              <button class="rounded-xl px-3 py-2 text-xs border border-slate-200 dark:border-oris-line bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10">Details</button>
            </div>
            <div class="mt-4">
              <canvas id="asUtilBar" height="120"></canvas>
            </div>
          </div>
        </div>
      </div>

      <!-- Right (Row 2): Alerts -->
      <div class="xl:col-span-3 xl:row-start-2">
        <div class="${cardBase()} p-5 h-full">
          <div class="flex items-center justify-between">
            <div>
              <div class="text-sm font-medium">Alerts & Compliance</div>
              <div class="text-xs text-slate-500 dark:text-oris-muted">Health, security, SLA</div>
            </div>
            <button class="rounded-xl px-3 py-2 text-xs border border-slate-200 dark:border-oris-line bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10">View</button>
          </div>

          <div class="mt-4 space-y-3">
            ${alertCard("SLA check passed", "All services within target.", "ok")}
            ${alertCard("Storage at 78%", "Consider cleanup or expansion.", "warn")}
            ${alertCard("Security scan scheduled", "Next run: tonight 02:00", "ok")}
          </div>

          <div class="mt-4 rounded-2xl border border-slate-200/70 dark:border-oris-line bg-white/50 dark:bg-white/5 p-4">
            <div class="flex items-center justify-between">
              <div class="text-xs text-slate-500 dark:text-oris-muted">Storage Used</div>
              <div class="text-sm font-semibold">78%</div>
            </div>
            <div class="mt-3 flex justify-center">
              <canvas id="asStorageDonut" width="160" height="160"></canvas>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  // Charts for AI Servers page
  const isDark = document.documentElement.classList.contains('dark');
  const gridColor = isDark ? "rgba(255,255,255,.08)" : "rgba(15,23,42,.08)";
  const tickColor = isDark ? "rgba(229,231,235,.75)" : "rgba(15,23,42,.7)";

  // helper donuts with colors
  const donut = (id, percent, colors) => {
    const c = document.getElementById(id);
    if(!c) return;
    return new Chart(c, {
      type: 'doughnut',
      data: { datasets: [{ data: [percent, 100-percent], backgroundColor: colors, borderWidth: 0, cutout: "72%" }] },
      options: { responsive: false, plugins: { legend: { display:false }, tooltip: { enabled:false } } }
    });
  };

  donut("asKpi1", 90, ["#22c55e","rgba(34,197,94,.15)"]);
  donut("asKpi2", 98, ["#4EA3F2","rgba(78,163,242,.15)"]);
  donut("asKpi3", 68, ["#facc15","rgba(250,204,21,.2)"]);
  donut("asKpi4", 10, ["#ef4444","rgba(239,68,68,.15)"]);

  donut("asStorageDonut", 78, ["#8E63F5","rgba(142,99,245,.15)"]);

  // Health line
  const hl = document.getElementById('asHealthLine');
  new Chart(hl, {
    type: 'line',
    data: {
      labels: ["00","03","06","09","12","15","18","21","24"],
      datasets: [
        { label: "Temp (°C)", data: [66,68,69,71,72,73,71,70,72], tension: .35, borderWidth: 2, pointRadius: 0, borderColor: getComputedStyle(document.documentElement).getPropertyValue('--oris-chart-1').trim() || '#4EA3F2' },
        { label: "GPU (%)", data: [52,58,62,65,68,72,70,69,68], tension: .35, borderWidth: 2, pointRadius: 0, borderColor: getComputedStyle(document.documentElement).getPropertyValue('--oris-chart-2').trim() || '#8E63F5' }
      ]
    },
    options: {
      maintainAspectRatio: false,
      plugins: { legend: { labels: { color: tickColor } } },
      scales: { x: { grid: { color: gridColor }, ticks: { color: tickColor } },
                y: { grid: { color: gridColor }, ticks: { color: tickColor } } }
    }
  });

  // Network line
  const nl = document.getElementById('asNetLine');
  new Chart(nl, {
    type: 'line',
    data: {
      labels: ["00","04","08","12","16","20","24"],
      datasets: [
        { label: "Ingress", data: [1.2, 2.4, 3.0, 2.2, 3.6, 2.8, 2.1], tension: .35, borderWidth: 2, pointRadius: 0, borderColor: getComputedStyle(document.documentElement).getPropertyValue('--oris-chart-1').trim() || '#4EA3F2' },
        { label: "Egress", data: [0.8, 1.6, 2.2, 1.7, 2.9, 2.0, 1.4], tension: .35, borderWidth: 2, pointRadius: 0, borderColor: getComputedStyle(document.documentElement).getPropertyValue('--oris-chart-2').trim() || '#8E63F5' }
      ]
    },
    options: {
      maintainAspectRatio: false,
      plugins: { legend: { display: false }, tooltip: { enabled: true } },
      scales: { x: { grid: { color: gridColor }, ticks: { color: tickColor } },
                y: { grid: { color: gridColor }, ticks: { color: tickColor } } }
    }
  });

  // Utilization bar by node
  const ub = document.getElementById('asUtilBar');
  new Chart(ub, {
    type: 'bar',
    data: {
      labels: ["A100-01","A100-02","A100-03","A100-04"],
      datasets: [{ label: "GPU Util (%)", data: [72, 64, 70, 66], borderWidth: 0, backgroundColor: getComputedStyle(document.documentElement).getPropertyValue('--oris-chart-1').trim() || '#4EA3F2' }]
    },
    options: {
      maintainAspectRatio: false,
      plugins: { legend: { labels: { color: tickColor } } },
      scales: { x: { grid: { color: gridColor }, ticks: { color: tickColor } },
                y: { grid: { color: gridColor }, ticks: { color: tickColor }, suggestedMin: 0, suggestedMax: 100 } }
    }
  });
}

function pill(name){
  const icons = {
    "ChatGPT": "🤖",
    "Claude": "🧠",
    "LLaMA": "🦙",
    "Mistral": "🌬️",
    "Midjourney": "🎨",
    "DALL·E 3": "🖌️",
    "Stable Diffusion": "🧩",
    "Runway": "🎬",
    "Pika Labs": "⚡",
    "Whisper": "🎙️",
    "ElevenLabs": "🔊"
  };
  const icon = icons[name] || "✨";
  return `<span class="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-xs font-medium border border-slate-200/70 dark:border-oris-line bg-white/50 dark:bg-white/5">${icon}<span>${name}</span></span>`;
}
function wf(name, meta){
  return `
    <div class="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/70 dark:border-oris-line bg-white/50 dark:bg-white/5 px-3 py-3">
      <div>
        <div class="text-sm font-medium">${name}</div>
        <div class="text-xs text-slate-500 dark:text-oris-muted">${meta}</div>
      </div>
      <button class="text-xs font-medium text-oris-brand hover:underline">Open</button>
    </div>
  `;
}
function alertCard(title, desc, tone){
  const badge = tone === "ok" ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-300"
              : tone === "warn" ? "bg-amber-500/10 text-amber-700 dark:text-amber-300"
              : "bg-rose-500/10 text-rose-700 dark:text-rose-300";
  const label = tone === "ok" ? "OK" : tone === "warn" ? "Warning" : "Critical";
  return `
    <div class="rounded-2xl border border-slate-200/70 dark:border-oris-line bg-white/50 dark:bg-white/5 p-4">
      <div class="flex items-center justify-between gap-3">
        <div class="text-sm font-medium">${title}</div>
        <span class="inline-flex items-center rounded-xl px-2.5 py-1 text-xs font-medium ${badge}">${label}</span>
      </div>
      <div class="mt-1 text-xs text-slate-500 dark:text-oris-muted">${desc}</div>
    </div>
  `;
}

/* ------------------------- UI helpers ------------------------- */
function kpi(title, value, sub, tone, chartId, chartType){
  // chartType: 'donut' | 'spark'
  const badge = tone === "good" ? "text-emerald-600 dark:text-emerald-300"
              : tone === "warn" ? "text-amber-700 dark:text-amber-300"
              : tone === "bad"  ? "text-rose-700 dark:text-rose-300"
              : "text-oris-brand";
  return `
    <div class="${cardBase()} p-5">
      <div class="flex items-start justify-between gap-3">
        <div>
          <div class="text-xs text-slate-500 dark:text-oris-muted">${title}</div>
          <div class="mt-1 text-2xl font-semibold tracking-tight">${value}</div>
          <div class="mt-1 text-xs text-slate-500 dark:text-oris-muted">${sub}</div>
        </div>

        <div class="h-11 w-11 rounded-full border border-slate-200/70 dark:border-oris-line bg-white/50 dark:bg-white/5 flex items-center justify-center">
          <canvas id="${chartId}" width="44" height="44" aria-label="${title} chart"></canvas>
        </div>
      </div>
    </div>
  `;
}

function activity(name, meta, tone){
  const dot = tone === "good" ? "bg-oris-good" : tone==="warn" ? "bg-oris-warn" : tone==="bad" ? "bg-oris-bad" : "bg-oris-brand";
  return `
    <div class="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/70 dark:border-oris-line bg-white/50 dark:bg-white/5 px-3 py-2.5">
      <div class="flex items-center gap-3">
        <div class="h-2.5 w-2.5 rounded-full ${dot}"></div>
        <div>
          <div class="text-sm font-medium">${name}</div>
          <div class="text-xs text-slate-500 dark:text-oris-muted">${meta}</div>
        </div>
      </div>
      <button class="text-xs font-medium text-oris-brand hover:underline">Open</button>
    </div>
  `;
}

function chip(name, status){
  return `
    <div class="rounded-2xl border border-slate-200/70 dark:border-oris-line bg-white/50 dark:bg-white/5 px-3 py-3">
      <div class="text-sm font-medium">${name}</div>
      <div class="text-xs text-slate-500 dark:text-oris-muted">${status}</div>
    </div>
  `;
}

function row(time, event, service, status){
  const badge = status === "ok" ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-300"
              : status === "warn" ? "bg-amber-500/10 text-amber-700 dark:text-amber-300"
              : "bg-rose-500/10 text-rose-700 dark:text-rose-300";
  const label = status === "ok" ? "OK" : status === "warn" ? "Warning" : "Critical";
  return `
    <tr class="bg-white/50 dark:bg-transparent">
      <td class="px-4 py-3 text-slate-500 dark:text-oris-muted">${time}</td>
      <td class="px-4 py-3">${event}</td>
      <td class="px-4 py-3 text-slate-500 dark:text-oris-muted">${service}</td>
      <td class="px-4 py-3"><span class="inline-flex items-center rounded-xl px-2.5 py-1 text-xs font-medium ${badge}">${label}</span></td>
    </tr>
  `;
}

function metric(label, value){
  return `
    <div class="${cardBase()} p-4 bg-white/40 dark:bg-white/5">
      <div class="text-xs text-slate-500 dark:text-oris-muted">${label}</div>
      <div class="mt-1 text-lg font-semibold">${value}</div>
    </div>
  `;
}

function mini(label, value){
  return `
    <div class="rounded-2xl border border-slate-200/70 dark:border-oris-line bg-white/50 dark:bg-white/5 p-3">
      <div class="text-xs text-slate-500 dark:text-oris-muted">${label}</div>
      <div class="mt-1 text-sm font-semibold">${value}</div>
    </div>
  `;
}

function radio(label, checked){
  return `
    <label class="flex items-center gap-2 rounded-2xl border border-slate-200/70 dark:border-oris-line bg-white/50 dark:bg-white/5 px-3 py-2 cursor-pointer">
      <input type="radio" name="deploy" ${checked ? "checked" : ""} />
      <span>${label}</span>
    </label>
  `;
}

function actionRow(title, meta){
  return `
    <div class="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/70 dark:border-oris-line bg-white/50 dark:bg-white/5 px-3 py-3">
      <div>
        <div class="text-sm font-medium">${title}</div>
        <div class="text-xs text-slate-500 dark:text-oris-muted">${meta}</div>
      </div>
      <button class="rounded-xl px-3 py-2 text-xs border border-slate-200 dark:border-oris-line bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10">Open</button>
    </div>
  `;
}

/* ------------------------- Route handling ------------------------- */
function parseRoute(){
  const hash = location.hash || "#/dashboard";
  const [path] = hash.replace("#","").split("?");
  return path;
}

function render(){
  const path = parseRoute();
  if(path === "/ai-servers"){
    setActiveNav('ai-servers');
    renderAIServers();
    return;
  }
  // default:
  setActiveNav('dashboard');
  renderDashboard();
}

window.addEventListener('hashchange', () => {
  view.innerHTML = "";
  render();
});

/* Re-render charts on theme change (simple approach) */
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  // force re-render to re-color axes
  setTimeout(() => {
    view.innerHTML = "";
    render();
  }, 0);
});

render();

/* ------------------------- AI Platform Integration ------------------------- */
let responses = {
  chatgpt: null,
  claude: null,
  gemini: null,
  summary: null
};

const chatInput = document.getElementById('chatInput');
const sendButton = document.getElementById('sendButton');
const orisHubSection = document.getElementById('orisHubSection');
const responseArea = document.getElementById('responseArea');
const mainContent = document.getElementById('mainContent');

// Wait for elements to be available
setTimeout(() => {
  if (!chatInput || !sendButton || !orisHubSection || !responseArea || !mainContent) {
    return; // Elements not found, skip initialization
  }

  // AI Platform buttons
  const aiPlatformButtons = document.querySelectorAll('.ai-platform-btn');
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  // Handle AI platform button clicks
  aiPlatformButtons.forEach(btn => {
    btn.addEventListener('click', async () => {
      const platform = btn.getAttribute('data-platform');
      const prompt = chatInput.value.trim();
      
      if (!prompt) {
        alert('Please enter a prompt first');
        return;
      }

      // Show loading state
      const originalText = btn.textContent;
      btn.disabled = true;
      btn.textContent = 'Loading...';

      try {
        // Call the appropriate API
        const response = await callAIAPI(platform, prompt);
        responses[platform] = response;
        
        // Show response area and switch to the clicked platform
        showResponseArea(platform);
        
        // If this is summary, generate it from all responses
        if (platform === 'summary') {
          responses.summary = generateSummary(responses.chatgpt, responses.claude, responses.gemini);
          displayResponse('summary', responses.summary);
        } else {
          displayResponse(platform, response);
        }
      } catch (error) {
        console.error(`Error calling ${platform}:`, error);
        alert(`Error: ${error.message}`);
      } finally {
        btn.disabled = false;
        btn.textContent = originalText;
      }
    });
  });

  // Handle tab button clicks
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.getAttribute('data-tab');
      switchTab(tab);
    });
  });

  // Function to call AI APIs (placeholder - implement with actual API calls)
  async function callAIAPI(platform, prompt) {
    // This is a placeholder. Replace with actual API calls to ChatGPT, Claude, and Gemini
    // Example structure:
    
    switch(platform) {
      case 'chatgpt':
        // TODO: Implement ChatGPT API call
        // return await fetch('/api/chatgpt', { method: 'POST', body: JSON.stringify({ prompt }) });
        return `ChatGPT Response for: "${prompt}"\n\nThis is a placeholder response. Implement the actual ChatGPT API integration here.`;
        
      case 'claude':
        // TODO: Implement Claude API call
        // return await fetch('/api/claude', { method: 'POST', body: JSON.stringify({ prompt }) });
        return `Claude Response for: "${prompt}"\n\nThis is a placeholder response. Implement the actual Claude API integration here.`;
        
      case 'gemini':
        // TODO: Implement Gemini API call
        // return await fetch('/api/gemini', { method: 'POST', body: JSON.stringify({ prompt }) });
        return `Gemini Response for: "${prompt}"\n\nThis is a placeholder response. Implement the actual Gemini API integration here.`;
        
      default:
        throw new Error('Unknown platform');
    }
  }

  // Generate summary from all responses
  function generateSummary(chatgpt, claude, gemini) {
    if (!chatgpt || !claude || !gemini) {
      return 'Please get responses from all three platforms (ChatGPT, Claude, Gemini) first to generate a summary.';
    }
    
    // TODO: Implement actual summary generation logic
    // This could be done by calling another AI API or using a summarization algorithm
    return `Summary of Responses:\n\n` +
           `ChatGPT: ${chatgpt.substring(0, 100)}...\n\n` +
           `Claude: ${claude.substring(0, 100)}...\n\n` +
           `Gemini: ${gemini.substring(0, 100)}...\n\n` +
           `[Implement actual summary generation here]`;
  }

  // Display response in the appropriate tab
  function displayResponse(platform, response) {
    const contentDiv = document.getElementById(`${platform}Response`);
    if (contentDiv) {
      contentDiv.innerHTML = `<div class="prose dark:prose-invert max-w-none text-slate-900 dark:text-oris-text whitespace-pre-wrap">${escapeHtml(response)}</div>`;
    }
  }

  // Show response area and adjust layout
  function showResponseArea(activeTab) {
    // Hide ORIS HUB section (move to top-left)
    orisHubSection.classList.add('absolute', 'top-6', 'left-6', 'w-96', 'z-10');
    orisHubSection.classList.remove('flex-1');
    
    // Show response area
    responseArea.classList.remove('hidden');
    responseArea.classList.add('flex');
    
    // Adjust main content layout
    mainContent.classList.add('relative');
    
    // Switch to the active tab
    switchTab(activeTab);
  }

  // Hide response area and restore layout
  function hideResponseArea() {
    orisHubSection.classList.remove('absolute', 'top-6', 'left-6', 'w-96', 'z-10');
    orisHubSection.classList.add('flex-1');
    
    responseArea.classList.add('hidden');
    responseArea.classList.remove('flex');
    
    mainContent.classList.remove('relative');
  }

  // Switch between tabs
  function switchTab(tab) {
    // Update tab buttons
    tabButtons.forEach(btn => {
      const btnTab = btn.getAttribute('data-tab');
      if (btnTab === tab) {
        btn.classList.add('border-oris-brand', 'text-oris-brand', 'dark:text-oris-brand2');
        btn.classList.remove('border-transparent', 'text-slate-600', 'dark:text-oris-muted');
      } else {
        btn.classList.remove('border-oris-brand', 'text-oris-brand', 'dark:text-oris-brand2');
        btn.classList.add('border-transparent', 'text-slate-600', 'dark:text-oris-muted');
      }
    });
    
    // Update tab content
    tabContents.forEach(content => {
      const contentTab = content.id.replace('Response', '');
      if (contentTab === tab) {
        content.classList.remove('hidden');
      } else {
        content.classList.add('hidden');
      }
    });
    
    // Display the response if available
    if (responses[tab]) {
      displayResponse(tab, responses[tab]);
    }
  }

  // Helper functions
  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // Send button handler (optional - can trigger all three at once)
  sendButton.addEventListener('click', () => {
    const prompt = chatInput.value.trim();
    if (prompt) {
      // Optionally trigger all three AI platforms at once
      // aiPlatformButtons.forEach(btn => {
      //   if (btn.getAttribute('data-platform') !== 'summary') {
      //     btn.click();
      //   }
      // });
    }
  });

  // Close response area button
  const closeResponseArea = document.getElementById('closeResponseArea');
  if (closeResponseArea) {
    closeResponseArea.addEventListener('click', () => {
      hideResponseArea();
    });
  }

}, 100);

});
