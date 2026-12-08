"use client";

import { useState } from "react";
import { rangeDays, revenueSeries, summarize, toPath, type Range } from "@/lib/demo-data";

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const channels = [
  { name: "Organic", value: 42, color: "#7c5cff" },
  { name: "Social", value: 27, color: "#39d0ff" },
  { name: "Email", value: 19, color: "#4ade80" },
  { name: "Ads", value: 12, color: "#f472b6" },
];

export function AnalyticsDemo() {
  const [range, setRange] = useState<Range>("30D");
  const series = revenueSeries(rangeDays[range]);
  const stats = summarize(series);
  const line = toPath(series, 600, 180);
  const weekly = series.slice(-7);
  const weeklyMax = Math.max(...weekly);

  return (
    <div className="demo analytics-demo">
      <div className="demo-row">
        <div>
          <span className="muted small">Store overview</span>
          <strong className="block">Northwind Coffee Co.</strong>
        </div>
        <div className="segmented" role="group" aria-label="Date range">
          {(Object.keys(rangeDays) as Range[]).map((item) => (
            <button key={item} type="button" aria-pressed={range === item} onClick={() => setRange(item)}>{item}</button>
          ))}
        </div>
      </div>
      <div className="kpis">
        <div><span>Revenue</span><strong>{currency.format(stats.revenue)}</strong></div>
        <div><span>Orders</span><strong>{stats.orders.toLocaleString("en-US")}</strong></div>
        <div><span>Avg. order</span><strong>{currency.format(stats.average)}</strong></div>
        <div>
          <span>Growth</span>
          <strong className={stats.growth >= 0 ? "up" : "down"}>{stats.growth >= 0 ? "+" : ""}{stats.growth.toFixed(1)}%</strong>
        </div>
      </div>
      <div className="chart-grid">
        <figure className="chart-box">
          <figcaption>Revenue · last {rangeDays[range]} days</figcaption>
          <svg viewBox="0 0 600 180" preserveAspectRatio="none" role="img" aria-label={`Revenue trend over ${rangeDays[range]} days`}>
            <defs>
              <linearGradient id="revenue-fill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#7c5cff" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#7c5cff" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[45, 90, 135].map((y) => <line key={y} x1="0" x2="600" y1={y} y2={y} className="gridline" />)}
            <path d={`${line} L600,180 L0,180 Z`} fill="url(#revenue-fill)" />
            <path key={range} d={line} className="trend" fill="none" stroke="#39d0ff" strokeWidth="3" vectorEffect="non-scaling-stroke" />
          </svg>
        </figure>
        <figure className="chart-box">
          <figcaption>Traffic sources</figcaption>
          <div className="channels">
            {channels.map((channel) => (
              <div key={channel.name}>
                <span>{channel.name}</span>
                <i><b style={{ width: `${channel.value}%`, background: channel.color }} /></i>
                <em>{channel.value}%</em>
              </div>
            ))}
          </div>
          <div className="mini-bars" aria-label="Revenue for the last 7 days">
            {weekly.map((value, index) => (
              <i key={index} style={{ height: `${(value / weeklyMax) * 100}%` }} title={currency.format(value)} />
            ))}
          </div>
        </figure>
      </div>
    </div>
  );
}
