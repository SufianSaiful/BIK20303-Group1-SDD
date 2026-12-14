import React from 'react';
import { routePoint, ROUTE_D, ALT_D } from '../lib/tracking.js';

// Stylised route map (placeholder for the GPS map in SDD 6.2). Progress 0..1 moves the rider marker.
export default function RouteMap({ progress = 0, fromLabel = 'Penang', toLabel = 'Kuala Lumpur', avoid = false, riderVisible = true }) {
  const p = routePoint(progress);
  const jam = routePoint(0.42);
  return (
    <svg className="map" viewBox="0 0 360 250" role="img" aria-label="Delivery route map">
      <rect width="360" height="250" className="map__bg" />
      {[50, 100, 150, 200].map((y) => <line key={'h' + y} x1="0" x2="360" y1={y} y2={y} className="map__grid" />)}
      {[60, 120, 180, 240, 300].map((x) => <line key={'v' + x} x1={x} x2={x} y1="0" y2="250" className="map__grid" />)}
      <path d={ALT_D} className="map__alt" />
      <path d={ROUTE_D} className="map__road" />
      <path d={ROUTE_D} className="map__core" />
      <path d={ROUTE_D} className="map__done" pathLength="100" strokeDasharray={`${progress * 100} 100`} />
      {avoid && (
        <g>
          <circle cx={jam.x} cy={jam.y} r="9" className="map__jam" />
          <text x={jam.x + 14} y={jam.y - 12} className="map__tag map__tag--bad">Traffic ahead</text>
        </g>
      )}
      <circle cx="44" cy="206" r="7" className="map__from" />
      <text x="44" y="228" textAnchor="middle" className="map__label">{fromLabel}</text>
      <circle cx="318" cy="58" r="7" className="map__to" />
      <text x="318" y="42" textAnchor="middle" className="map__label">{toLabel}</text>
      {riderVisible && (
        <g transform={`translate(${p.x} ${p.y})`}>
          <circle r="11" className="map__rider-halo" />
          <circle r="5.5" className="map__rider" />
        </g>
      )}
    </svg>
  );
}
