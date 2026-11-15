import assert from 'assert';
import { bookingFieldError, normalizeMobile, signupResultMessage } from './src/form-feedback.js';

const valid = {
  customerName: 'Asha',
  mobile: '+91 98765 43210',
  pickup: 'Noida',
  drop: 'Gurgaon',
  vehicleType: 'mini-truck',
  materialType: 'Cement',
  weight: '12',
};

assert.strictEqual(normalizeMobile('+91 98765 43210'), '9876543210');
assert.strictEqual(bookingFieldError(valid), '');
assert.strictEqual(bookingFieldError({ ...valid, mobile: '12345' }), 'Enter a 10-digit mobile number.');
assert.strictEqual(bookingFieldError({ ...valid, vehicleType: '' }), 'Please fill in all fields.');
assert.strictEqual(bookingFieldError({ ...valid, weight: '0' }), 'Weight must be greater than 0 and below 10000 tons.');
assert.strictEqual(
  signupResultMessage({ verificationEmailSent: true }),
  'Account created. A verification email is on its way. Redirecting…',
);
assert.strictEqual(
  signupResultMessage({ verificationEmailSent: false }),
  'Account created, but the verification email was not sent. Redirecting…',
);
assert.ok(!signupResultMessage({ verificationEmailSent: false }).includes('on its way'));

console.log('FORM_FEEDBACK_TESTS_PASSED');
