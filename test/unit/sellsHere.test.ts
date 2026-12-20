import { describe, it, expect } from 'vitest';
import { sellsHere } from '../../src/tools/searchTrips.js';

describe('sellsHere — which trips an assistant may offer', () => {
  it('keeps a trip that is booked or bought online', () => {
    expect(sellsHere({ sale_channels: ['BOOKING'] })).toBe(true);
    expect(sellsHere({ sale_channels: ['ONLINE'] })).toBe(true);
    expect(sellsHere({ sale_channels: ['BOOKING', 'PAY_CARRIER'] })).toBe(true);
  });

  it('drops a trip sold only by the carrier\'s bank details, and one with no channel', () => {
    expect(sellsHere({ sale_channels: ['PAY_CARRIER'] })).toBe(false);
    expect(sellsHere({ sale_channels: [] })).toBe(false);
  });
});
