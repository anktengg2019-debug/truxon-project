import { TruckMap } from './truckMap.js';
import { subscribeToDrivers, isFirebaseConfigured } from './firebase.js';
import { SimulatedTruck, DEMO_ROUTE } from './simulation.js';
import { requireUser, FLEET_ROLES } from './auth.js';
import { mountUserBar } from './userBar.js';

const statusEl = document.getElementById('status');
const listEl = document.getElementById('driver-list');
const countEl = document.getElementById('driver-count');

const truckMap = new TruckMap('map');

function setStatus(text, kind = 'info') {
  statusEl.textContent = text;
  statusEl.dataset.kind = kind;
}

function renderList(drivers) {
  countEl.textContent = String(drivers.length);
  listEl.replaceChildren();
  if (drivers.length === 0) {
    const empty = document.createElement('li');
    empty.className = 'empty';
    empty.textContent = 'No active drivers yet.';
    listEl.append(empty);
    return;
  }
  for (const d of drivers) {
    const li = document.createElement('li');
    const dot = document.createElement('span');
    dot.className = 'dot';
    const name = document.createElement('span');
    name.className = 'name';
    name.textContent = d.name || d.id;
    const speed = document.createElement('span');
    speed.className = 'speed';
    speed.textContent = d.speed != null ? `${Math.round(Number(d.speed) || 0)} km/h` : '—';
    li.append(dot, name, speed);
    li.addEventListener('click', () => truckMap.setFollow(d.id));
    listEl.append(li);
  }
}

function startLiveMode() {
  setStatus('Connecting to Firestore…');
  subscribeToDrivers(
    (drivers) => {
      const sorted = [...drivers].sort((a, b) =>
        (a.name || a.id).localeCompare(b.name || b.id),
      );
      truckMap.update(sorted);
      renderList(sorted);
      setStatus(`Live · ${drivers.length} driver(s) tracked`, 'ok');
    },
    (err) => {
      console.error(err);
      setStatus(`Firestore error: ${err.message}`, 'error');
    },
  );
}

// Offline demo: animate fake trucks locally without Firebase.
function startDemoMode(reason) {
  setStatus(`${reason} Showing local simulation (demo).`, 'warn');
  const trucks = [
    { id: 'demo-1', name: 'Demo Truck 1', color: '#1f6feb', sim: new SimulatedTruck({ route: DEMO_ROUTE, speedKmh: 50 }) },
    { id: 'demo-2', name: 'Demo Truck 2', color: '#d29922', sim: new SimulatedTruck({ route: [...DEMO_ROUTE].reverse(), speedKmh: 38 }) },
  ];
  setInterval(() => {
    const drivers = trucks.map((t) => {
      const p = t.sim.step(5);
      return { id: t.id, name: t.name, color: t.color, ...p, status: 'active' };
    });
    truckMap.update(drivers);
    renderList(drivers);
  }, 5000);
}

async function init() {
  if (!isFirebaseConfigured) {
    startDemoMode('Firebase is not configured (.env missing).');
    return;
  }
  // Protected route: redirects to /login.html if not signed in.
  const user = await requireUser();
  const profile = await mountUserBar(user);
  const driverLink = document.getElementById('driver-link');
  if (driverLink && !FLEET_ROLES.includes(profile?.role)) {
    driverLink.hidden = true;
  }
  startLiveMode();
}

init();
