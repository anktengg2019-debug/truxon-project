export function normalizeMobile(value) {
  const digits = String(value || '').replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1);
  return digits;
}

export function bookingFieldError(data) {
  const row = data || {};
  if (
    !String(row.customerName || '').trim()
    || !String(row.pickup || '').trim()
    || !String(row.drop || '').trim()
    || !String(row.vehicleType || '').trim()
    || !String(row.materialType || '').trim()
  ) {
    return 'Please fill in all fields.';
  }
  const mobile = normalizeMobile(row.mobile);
  if (!/^[0-9]{10}$/.test(mobile)) return 'Enter a 10-digit mobile number.';
  const weight = Number(row.weight);
  if (!(weight > 0) || weight >= 10000) return 'Weight must be greater than 0 and below 10000 tons.';
  return '';
}

export function signupResultMessage(result) {
  if (result && result.verificationEmailSent === true) {
    return 'Account created. A verification email is on its way. Redirecting…';
  }
  return 'Account created, but the verification email was not sent. Redirecting…';
}
