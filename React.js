import React from 'react';

// The old browser-only voucher implementation has been disabled.
// Do not restore client-side credentials or localStorage redemption.
export default function ForestwoodVoucher() {
  return <section role="status"><h1>Voucher service unavailable</h1><p>Contact the property for assistance. Online redemption requires the server-side service.</p></section>;
}
