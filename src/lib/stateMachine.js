// Order lifecycle - mirrors the statechart in SDD figure 3.2.6
export const LABEL = {
  PENDING_PAYMENT: 'Awaiting payment',
  PAID: 'Paid',
  RECEIVED: 'Order received',
  PREPARING: 'Preparing',
  READY_FOR_DELIVERY: 'Ready for delivery',
  ASSIGNED: 'Rider assigned',
  OUT_FOR_DELIVERY: 'Out for delivery',
  ARRIVED: 'Arrived',
  COMPLETED: 'Completed',
  REJECTED: 'Rejected',
};

export const TONE = {
  PENDING_PAYMENT: 'muted', PAID: 'info', RECEIVED: 'info', PREPARING: 'warn',
  READY_FOR_DELIVERY: 'warn', ASSIGNED: 'info', OUT_FOR_DELIVERY: 'accent',
  ARRIVED: 'accent', COMPLETED: 'ok', REJECTED: 'bad',
};

const NEXT = {
  PENDING_PAYMENT: ['PAID'],
  PAID: ['RECEIVED', 'REJECTED'],
  RECEIVED: ['PREPARING'],
  PREPARING: ['READY_FOR_DELIVERY'],
  READY_FOR_DELIVERY: ['ASSIGNED'],
  ASSIGNED: ['OUT_FOR_DELIVERY'],
  OUT_FOR_DELIVERY: ['ARRIVED'],
  ARRIVED: ['COMPLETED'],
};
export const canMove = (from, to) => (NEXT[from] || []).includes(to);

export const RIDER_TASK = ['ASSIGNED', 'OUT_FOR_DELIVERY', 'ARRIVED'];
export const isActive = (s) => s !== 'COMPLETED' && s !== 'REJECTED';

export const STEPS = [
  ['PAID', 'Payment confirmed'],
  ['RECEIVED', 'Vendor accepted'],
  ['PREPARING', 'Being prepared'],
  ['READY_FOR_DELIVERY', 'Ready for pickup'],
  ['ASSIGNED', 'Rider assigned'],
  ['OUT_FOR_DELIVERY', 'On the way'],
  ['ARRIVED', 'Rider has arrived'],
  ['COMPLETED', 'Delivered'],
];
export const stepIndex = (status) => STEPS.findIndex(([k]) => k === status);
