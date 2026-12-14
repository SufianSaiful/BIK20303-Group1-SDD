import React, { useSyncExternalStore } from 'react';
import Icon from './Icon.jsx';
import { LABEL, TONE } from '../lib/stateMachine.js';
import { subscribeToasts, getToasts } from '../lib/toast.js';

export const Brand = ({ size }) => (
  <span className="brand" style={size ? { fontSize: size } : undefined}>Kandar<b>Go</b></span>
);

export function Button({ variant = 'primary', size, icon, block, className = '', children, ...rest }) {
  const cls = ['btn', 'btn--' + variant, size === 'sm' && 'btn--sm', block && 'btn--block', className].filter(Boolean).join(' ');
  return (
    <button className={cls} type="button" {...rest}>
      {icon && <Icon name={icon} size={size === 'sm' ? 16 : 18} />}
      {children}
    </button>
  );
}

export const Pill = ({ tone = 'muted', children }) => <span className={'pill pill--' + tone}>{children}</span>;
export const StatusPill = ({ status }) => <Pill tone={TONE[status] || 'muted'}>{LABEL[status] || status}</Pill>;

export function Stars({ value = 0, onChange, size = 18 }) {
  return (
    <span className={'stars' + (onChange ? ' stars--input' : '')} aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => {
        const on = i <= Math.round(value);
        const star = <Icon name="star" size={size} fill={on} className={on ? 'star is-on' : 'star'} />;
        return onChange
          ? <button type="button" key={i} onClick={() => onChange(i)} aria-label={`${i} star`}>{star}</button>
          : <span key={i}>{star}</span>;
      })}
    </span>
  );
}

export const Field = ({ label, hint, children }) => (
  <label className="field">
    <span className="field__label">{label}</span>
    {children}
    {hint && <span className="field__hint">{hint}</span>}
  </label>
);

export const Notice = ({ tone = 'info', children }) => <div className={'notice notice--' + tone} role="status">{children}</div>;

export const Empty = ({ icon = 'receipt', title, text, children }) => (
  <div className="empty">
    <Icon name={icon} size={30} />
    <h3>{title}</h3>
    {text && <p>{text}</p>}
    {children}
  </div>
);

export function Modal({ title, children, onClose }) {
  return (
    <div className="modal" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal__box" onClick={(e) => e.stopPropagation()}>
        <h3>{title}</h3>
        {children}
      </div>
    </div>
  );
}

export const Switch = ({ on, onChange, label }) => (
  <button type="button" role="switch" aria-checked={on} aria-label={label} className={'switch' + (on ? ' is-on' : '')} onClick={() => onChange(!on)}>
    <span />
  </button>
);

export const Stepper = ({ value, onMinus, onPlus }) => (
  <span className="stepper">
    <button type="button" onClick={onMinus} aria-label="Remove one"><Icon name="minus" size={16} /></button>
    <b>{value}</b>
    <button type="button" onClick={onPlus} aria-label="Add one"><Icon name="plus" size={16} /></button>
  </span>
);

export function Toasts() {
  const items = useSyncExternalStore(subscribeToasts, getToasts);
  return (
    <div className="toasts" aria-live="polite">
      {items.map((t) => <div key={t.id} className={'toast toast--' + t.tone}>{t.text}</div>)}
    </div>
  );
}

export const OrderLines = ({ order }) => (
  <ul className="lines">
    {order.items.map((i) => (
      <li key={i.menuId}><span>{i.qty} × {i.name}</span><span>{(i.qty * i.price).toFixed(2)}</span></li>
    ))}
  </ul>
);
