// Firestore data layer for the Customer Booking module.
// Auth + GPS-tracking data access lives in firebase.js / auth.js and is untouched.

import {
  collection,
  doc,
  addDoc,
  updateDoc,
  onSnapshot,
  query,
  where,
  serverTimestamp,
} from 'firebase/firestore';
import { getDb } from './firebase.js';
import { normalizeMobile } from './form-feedback.js';

export const BOOKINGS_COLLECTION = 'bookings';

function requireDb() {
  const db = getDb();
  if (!db) throw new Error('Firebase is not configured');
  return db;
}

/**
 * Create a customer booking.
 * @param {string} uid - owner (customer) uid
 * @param {{pickup,drop,vehicleType,materialType,weight,customerName,mobile}} data
 * @returns {Promise<string>} the new booking id
 */
export async function createBooking(uid, data) {
  const db = requireDb();
  const ref = await addDoc(collection(db, BOOKINGS_COLLECTION), {
    ownerUid: uid,
    pickup: data.pickup,
    drop: data.drop,
    vehicleType: data.vehicleType,
    materialType: data.materialType,
    weight: Number(data.weight),
    customerName: data.customerName,
    mobile: normalizeMobile(data.mobile),
    status: 'pending',
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

/**
 * Cancel a booking the signed-in user owns. Rules allow this only while the
 * booking is still `pending`.
 * @param {string} bookingId
 */
export async function cancelBooking(bookingId) {
  const db = requireDb();
  await updateDoc(doc(db, BOOKINGS_COLLECTION, bookingId), {
    status: 'cancelled',
    updatedAt: serverTimestamp(),
  });
}

/**
 * Subscribe to the signed-in user's own bookings, newest first.
 * The query is constrained to `ownerUid` so it satisfies firestore.rules.
 * Sorting is done on the client to avoid a composite index.
 * @param {string} uid
 * @param {(bookings: object[]) => void} onChange
 * @param {(error: Error) => void} [onError]
 */
export function subscribeToBookings(uid, onChange, onError) {
  if (!uid) throw new Error('A user id is required to list bookings');
  const db = requireDb();
  const q = query(collection(db, BOOKINGS_COLLECTION), where('ownerUid', '==', uid));
  return onSnapshot(
    q,
    (snap) => {
      const bookings = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      bookings.sort((a, b) => {
        const at = a.createdAt?.toMillis?.() ?? 0;
        const bt = b.createdAt?.toMillis?.() ?? 0;
        return bt - at;
      });
      onChange(bookings);
    },
    (err) => onError && onError(err),
  );
}
