import { isFirebaseConfigured } from './firebase.js';
import { requireUser, authErrorMessage } from './auth.js';
import { createBooking, cancelBooking, subscribeToBookings } from './data.js';
import { bookingFieldError } from './form-feedback.js';

const statusEl = document.getElementById('booking-status');
const formEl = document.getElementById('booking-form');
const listEl = document.getElementById('booking-list');
const submitBtn = document.getElementById('bk-submit');

function setStatus(text, kind = 'info') {
  statusEl.textContent = text;
  statusEl.dataset.kind = kind;
}

function setListMessage(text) {
  listEl.replaceChildren();
  const empty = document.createElement('li');
  empty.className = 'empty';
  empty.textContent = text;
  listEl.append(empty);
}

function renderBookings(bookings) {
  if (!bookings.length) {
    setListMessage('No bookings yet.');
    return;
  }
  listEl.replaceChildren();
  for (const booking of bookings) {
    const li = document.createElement('li');
    const body = document.createElement('div');
    body.className = 'name';
    const title = document.createElement('div');
    title.textContent = `${booking.pickup} → ${booking.drop}`;
    const meta = document.createElement('div');
    meta.className = 'speed';
    const vehicle = booking.vehicleType ? `${booking.vehicleType} · ` : '';
    meta.textContent = `${booking.status || 'pending'} · ${vehicle}${booking.id}`;
    body.append(title, meta);
    li.append(body);
    if (booking.status === 'pending') {
      const cancelBtn = document.createElement('button');
      cancelBtn.type = 'button';
      cancelBtn.className = 'link-btn';
      cancelBtn.textContent = 'Cancel';
      cancelBtn.addEventListener('click', async () => {
        cancelBtn.disabled = true;
        setStatus('Cancelling booking…');
        try {
          await cancelBooking(booking.id);
          setStatus(`Booking ${booking.id} cancelled.`, 'ok');
        } catch (err) {
          cancelBtn.disabled = false;
          setStatus(authErrorMessage(err), 'error');
        }
      });
      li.append(cancelBtn);
    }
    listEl.append(li);
  }
}

let currentUser = null;

formEl.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!currentUser) return;
  const data = {
    customerName: document.getElementById('bk-customer').value.trim(),
    mobile: document.getElementById('bk-mobile').value.trim(),
    pickup: document.getElementById('bk-pickup').value.trim(),
    drop: document.getElementById('bk-drop').value.trim(),
    vehicleType: document.getElementById('bk-vehicle').value,
    materialType: document.getElementById('bk-material').value.trim(),
    weight: document.getElementById('bk-weight').value,
  };
  const fieldError = bookingFieldError(data);
  if (fieldError) return setStatus(fieldError, 'error');
  setStatus('Creating booking…');
  submitBtn.disabled = true;
  try {
    const id = await createBooking(currentUser.uid, data);
    setStatus(`Booking created. ID: ${id}`, 'ok');
    formEl.reset();
  } catch (err) {
    setStatus(authErrorMessage(err), 'error');
  } finally {
    submitBtn.disabled = false;
  }
});

async function init() {
  if (!isFirebaseConfigured) {
    setStatus('Firebase is not configured (.env missing). Booking is disabled.', 'error');
    setListMessage('Booking is unavailable until Firebase is configured.');
    formEl.querySelectorAll('button, input, select').forEach((el) => (el.disabled = true));
    return;
  }
  const user = await requireUser();
  currentUser = user;
  subscribeToBookings(user.uid, renderBookings, (err) => {
    setListMessage('Could not load bookings.');
    setStatus(authErrorMessage(err), 'error');
  });
}

init();
