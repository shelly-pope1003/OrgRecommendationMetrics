import { useState } from "react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell } from "recharts";

const COLORS = ["#6366f1", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#06b6d4"];

const partners = [
  { id: 1, name: "SportsEngine", status: "live", attachRate: 34, conversionRate: 28, monthlyRevenue: 42000, recommendations: 12, adopted: 9, gwp: 185000 },
  { id: 2, name: "LeagueApps", status: "live", attachRate: 27, conversionRate: 21, monthlyRevenue: 31000, recommendations: 10, adopted: 7, gwp: 142000 },
  { id: 3, name: "TeamSnap", status: "live", attachRate: 41, conversionRate: 35, monthlyRevenue: 58000, recommendations: 14, adopted: 12, gwp: 224000 },
  { id: 4, name: "Playmetrics", status: "pending", attachRate: 0, conversionRate: 0, monthlyRevenue: 0, recommendations: 8, adopted: 0, rolloutMonth: 2, forecastedRevenue: 27000 },
  { id: 5, name: "Stack Sports", status: "pending", attachRate: 0, conversionRate: 0, monthlyRevenue: 0, recommendations: 11, adopted: 0, rolloutMonth: 1, forecastedRevenue: 38000 },
  { id: 6, name: "ActiveNetwork", status: "live", attachRate: 22, conversionRate: 18, monthlyRevenue: 19000, recommendations: 9, adopted: 5, gwp: 98000 },
  { id: 7, name: "SportsWare", status: "pending", attachRate: 0, conversionRate: 0, monthlyRevenue: 0, recommendations: 6, adopted: 0, rolloutMonth: 3, forecastedRevenue: 15000 },
];

const monthlyTrend = [
  { month: "Oct", revenue: 98000, attachRate: 26 },
  { month: "Nov", revenue: 112000, attachRate: 28 },
  { month: "Dec", revenue: 121000, attachRate: 29 },
  { month: "Jan", revenue: 138000, attachRate: 31 },
  { month: "Feb", revenue: 150000, attachRate: 32 },
  { month: "Mar", revenue: 150000, attachRate: 31 },
];

const forecastData = [
  { month: "Mar", actual: 150000, forecast: 150000 },
  { month: "Apr", actual: null, forecast: 188000 },
  { month: "May", actual: null, forecast: 215000 },
  { month: "Jun", actual: null, forecast: 248000 },
  { month: "Jul", actual: null, forecast: 270000 },
];

function KPICard({ title, value, sub, trend }) {
  return (
    <div style={{ background: "#1e1e2e", borderRadius: 12, padding: "20px 24px", border: "1px solid #2a2a3e" }}>
      <div style={{ color: "#9ca3af", fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>{title}</div>
      <div style={{ color: "#f1f5f9", fontSize: 26, fontWeight: 700 }}>{value}</div>
      {sub && <div style={{ color: trend === "up" ? "#10b981" : trend === "down" ? "#ef4444" : "#6b7280", fontSize: 12, marginTop: 4 }}>{trend === "up" ? "↑ " : trend === "down" ? "↓ " : ""}{sub}</div>}
    </div>
  );
}

export default function Dashboard() {
  const [selectedPartner, setSelectedPartner] = useState("All");
  const [activeTab, setActiveTab] = useState("overview");

  const livePartners = partners.filter(p => p.status === "live");
  const pendingPartners = partners.filter(p => p.status === "pending");
  const filtered = selectedPartner === "All" ? livePartners : livePartners.filter(p => p.name === selectedPartner);

  const totalRevenue = filtered.reduce((s, p) => s + p.monthlyRevenue, 0);
  const avgAttach = Math.round(filtered.reduce((s, p) => s + p.attachRate, 0) / (filtered.length || 1));
  const avgConversion = Math.round(filtered.reduce((s, p) => s + p.conversionRate, 0) / (filtered.length || 1));
  const totalForecast = pendingPartners.reduce((s, p) => s + (p.forecastedRevenue || 0), 0);
  const totalRecs = partners.reduce((s, p) => s + p.recommendations, 0);
  const totalAdopted = partners.reduce((s, p) => s + p.adopted, 0);
  const adoptionRate = Math.round(totalAdopted / totalRecs * 100);

  const partnerBar = livePartners.map(p => ({ name: p.name, revenue: p.monthlyRevenue, attachRate: p.attachRate }));
  const adoptionData = partners.map(p => ({ name: p.name, adopted: p.adopted, gap: p.recommendations - p.adopted }));

  const tabs = ["overview", "partners", "forecast", "recommendations"];

  return (
    <div style={{ background: "#0f0f1a", minHeight: "100vh", fontFamily: "system-ui,sans-serif", color: "#f1f5f9", fontSize: 14 }}>
      {/* Header */}
      <div style={{ background: "#13131f", borderBottom: "1px solid #1e1e2e", padding: "14px 28px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 30, height: 30, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>🛡️</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15 }}>ProtectIQ Analytics</div>
            <div style={{ fontSize: 11, color: "#6b7280" }}>Embedded Insurance · Sports Vertical</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <div style={{ background: "#10b98118", color: "#10b981", fontSize: 11, padding: "3px 10px", borderRadius: 20, border: "1px solid #10b98135" }}>● 4 Live Partners</div>
          <div style={{ background: "#f59e0b18", color: "#f59e0b", fontSize: 11, padding: "3px 10px", borderRadius: 20, border: "1px solid #f59e0b35" }}>3 Pending</div>
          <div style={{ color: "#6b7280", fontSize: 11 }}>March 2026</div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ background: "#13131f", padding: "0 28px", borderBottom: "1px solid #1e1e2e", display: "flex" }}>
        {tabs.map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{ background: "none", border: "none", color: activeTab === tab ? "#6366f1" : "#6b7280", fontSize: 13, fontWeight: 600, padding: "13px 18px", cursor: "pointer", borderBottom: activeTab === tab ? "2px solid #6366f1" : "2px solid transparent", textTransform: "capitalize", transition: "color 0.2s" }}>{tab}</button>
        ))}
      </div>

      <div style={{ padding: "24px 28px", maxWidth: 1300, margin: "0 auto" }}>
        {/* Filter Bar */}
        <div style={{ display: "flex", gap: 8, marginBottom: 22, alignItems: "center", flexWrap: "wrap" }}>
          <span style={{ color: "#6b7280", fontSize: 12 }}>Filter by Partner:</span>
          {["All", ...livePartners.map(p => p.name)].map(name => (
            <button key={name} onClick={() => setSelectedPartner(name)} style={{ background: selectedPartner === name ? "#6366f1" : "#1e1e2e", color: selectedPartner === name ? "#fff" : "#9ca3af", border: `1px solid ${selectedPartner === name ? "#6366f1" : "#2a2a3e"}`, borderRadius: 20, padding: "4px 12px", fontSize: 11, cursor: "pointer", fontWeight: 500 }}>{name}</button>
          ))}
        </div>

        {/* ── OVERVIEW ── */}
        {activeTab === "overview" && (
          <>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 20 }}>
              <KPICard title="Monthly Revenue" value={`$${(totalRevenue/1000).toFixed(0)}K`} sub="+12% vs last month" trend="up" />
              <KPICard title="Avg Attach Rate" value={`${avgAttach}%`} sub="+3pts vs last month" trend="up" />
              <KPICard title="Avg Conversion" value={`${avgConversion}%`} sub="Checkout → purchase" />
              <KPICard title="Rec Adoption" value={`${adoptionRate}%`} sub="Across all partners" trend="up" />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: 14, marginBottom: 14 }}>
              <div style={{ background: "#1e1e2e", borderRadius: 12, padding: 22, border: "1px solid #2a2a3e" }}>
                <div style={{ fontWeight: 600, marginBottom: 14 }}>Revenue Growth Trend (6 months)</div>
                <ResponsiveContainer width="100%" height={210}>
                  <AreaChart data={monthlyTrend}>
                    <defs><linearGradient id="rg" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/><stop offset="95%" stopColor="#6366f1" stopOpacity={0}/></linearGradient></defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2a2a3e"/>
                    <XAxis dataKey="month" stroke="#4b5563" fontSize={11}/>
                    <YAxis stroke="#4b5563" fontSize={11} tickFormatter={v => `$${v/1000}K`}/>
                    <Tooltip formatter={v => [`$${v.toLocaleString()}`, "Revenue"]} contentStyle={{ background: "#13131f", border: "1px solid #2a2a3e", borderRadius: 8, fontSize: 12 }}/>
                    <Area type="monotone" dataKey="revenue" stroke="#6366f1" fill="url(#rg)" strokeWidth={2} dot={{ fill: "#6366f1", r: 3 }}/>
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div style={{ background: "#1e1e2e", borderRadius: 12, padding: 22, border: "1px solid #2a2a3e" }}>
                <div style={{ fontWeight: 600, marginBottom: 14 }}>Attach Rate by Partner</div>
                <ResponsiveContainer width="100%" height={210}>
                  <BarChart data={partnerBar} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#2a2a3e"/>
                    <XAxis type="number" stroke="#4b5563" fontSize={10} tickFormatter={v => `${v}%`}/>
                    <YAxis type="category" dataKey="name" stroke="#4b5563" fontSize={9} width={95}/>
                    <Tooltip formatter={v => [`${v}%`, "Attach Rate"]} contentStyle={{ background: "#13131f", border: "1px solid #2a2a3e", borderRadius: 8, fontSize: 12 }}/>
                    <Bar dataKey="attachRate" radius={[0,4,4,0]}>{partnerBar.map((_,i) => <Cell key={i} fill={COLORS[i%COLORS.length]}/>)}</Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div style={{ background: "#1e1e2e", borderRadius: 12, padding: 22, border: "1px solid #2a2a3e" }}>
              <div style={{ fontWeight: 600, marginBottom: 14 }}>Monthly Revenue by Partner</div>
              <ResponsiveContainer width="100%" height={190}>
                <BarChart data={partnerBar}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a2a3e"/>
                  <XAxis dataKey="name" stroke="#4b5563" fontSize={11}/>
                  <YAxis stroke="#4b5563" fontSize={11} tickFormatter={v => `$${v/1000}K`}/>
                  <Tooltip formatter={v => [`$${v.toLocaleString()}`, "Revenue"]} contentStyle={{ background: "#13131f", border: "1px solid #2a2a3e", borderRadius: 8, fontSize: 12 }}/>
                  <Bar dataKey="revenue" radius={[4,4,0,0]}>{partnerBar.map((_,i) => <Cell key={i} fill={COLORS[i%COLORS.length]}/>)}</Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </>
        )}

        {/* ── PARTNERS ── */}
        {activeTab === "partners" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div style={{ background: "#1e1e2e", borderRadius: 12, padding: 22, border: "1px solid #2a2a3e" }}>
              <div style={{ fontWeight: 600, marginBottom: 4 }}>Live Partners <span style={{ background: "#10b98118", color: "#10b981", fontSize: 10, padding: "2px 8px", borderRadius: 10, marginLeft: 6 }}>{livePartners.length} active</span></div>
              <div style={{ color: "#6b7280", fontSize: 12, marginBottom: 14 }}>Currently generating revenue</div>
              {livePartners.filter(p => selectedPartner === "All" || p.name === selectedPartner).map(p => (
                <div key={p.id} style={{ background: "#13131f", borderRadius: 8, padding: "14px 16px", border: "1px solid #2a2a3e", marginBottom: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                    <span style={{ fontWeight: 600 }}>{p.name}</span>
                    <span style={{ color: "#10b981", fontWeight: 700 }}>${(p.monthlyRevenue/1000).toFixed(0)}K/mo</span>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
                    <div style={{ background: "#6366f115", borderRadius: 6, padding: "6px 10px" }}><div style={{ color: "#6b7280", fontSize: 10 }}>ATTACH RATE</div><div style={{ color: "#6366f1", fontWeight: 700, fontSize: 15 }}>{p.attachRate}%</div></div>
                    <div style={{ background: "#f59e0b15", borderRadius: 6, padding: "6px 10px" }}><div style={{ color: "#6b7280", fontSize: 10 }}>CONVERSION</div><div style={{ color: "#f59e0b", fontWeight: 700, fontSize: 15 }}>{p.conversionRate}%</div></div>
                    <div style={{ background: "#8b5cf615", borderRadius: 6, padding: "6px 10px" }}><div style={{ color: "#6b7280", fontSize: 10 }}>GWP</div><div style={{ color: "#8b5cf6", fontWeight: 700, fontSize: 15 }}>${(p.gwp/1000).toFixed(0)}K</div></div>
                    <div style={{ background: "#10b98115", borderRadius: 6, padding: "6px 10px" }}><div style={{ color: "#6b7280", fontSize: 10 }}>RECS ADOPTED</div><div style={{ color: "#10b981", fontWeight: 700, fontSize: 15 }}>{p.adopted}/{p.recommendations}</div></div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ background: "#1e1e2e", borderRadius: 12, padding: 22, border: "1px solid #2a2a3e" }}>
              <div style={{ fontWeight: 600, marginBottom: 4 }}>Pending Partners <span style={{ background: "#f59e0b18", color: "#f59e0b", fontSize: 10, padding: "2px 8px", borderRadius: 10, marginLeft: 6 }}>{pendingPartners.length} in pipeline</span></div>
              <div style={{ color: "#6b7280", fontSize: 12, marginBottom: 14 }}>Forecasted revenue pipeline</div>
              {pendingPartners.map(p => (
                <div key={p.id} style={{ background: "#13131f", borderRadius: 8, padding: "14px 16px", border: "1px solid #2a2a3e", marginBottom: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                    <span style={{ fontWeight: 600 }}>{p.name}</span>
                    <span style={{ background: "#f59e0b18", color: "#f59e0b", fontSize: 11, padding: "2px 8px", borderRadius: 6 }}>Goes live in {p.rolloutMonth}mo</span>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
                    <div style={{ background: "#f59e0b10", borderRadius: 6, padding: "6px 10px" }}><div style={{ color: "#6b7280", fontSize: 10 }}>FORECASTED REV</div><div style={{ color: "#f59e0b", fontWeight: 700, fontSize: 15 }}>${(p.forecastedRevenue/1000).toFixed(0)}K/mo</div></div>
                    <div style={{ background: "#8b5cf610", borderRadius: 6, padding: "6px 10px" }}><div style={{ color: "#6b7280", fontSize: 10 }}>RECS QUEUED</div><div style={{ color: "#8b5cf6", fontWeight: 700, fontSize: 15 }}>{p.recommendations}</div></div>
                  </div>
                </div>
              ))}
              <div style={{ background: "#6366f110", border: "1px solid #6366f130", borderRadius: 8, padding: "12px 16px", marginTop: 8 }}>
                <div style={{ color: "#6b7280", fontSize: 11 }}>TOTAL PIPELINE VALUE</div>
                <div style={{ color: "#6366f1", fontWeight: 700, fontSize: 20 }}>+${(totalForecast/1000).toFixed(0)}K/mo</div>
                <div style={{ color: "#6b7280", fontSize: 11, marginTop: 2 }}>when all pending partners go live</div>
              </div>
            </div>
          </div>
        )}

        {/* ── FORECAST ── */}
        {activeTab === "forecast" && (
          <>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: 20 }}>
              <KPICard title="Current MRR" value="$150K" sub="4 live partners" />
              <KPICard title="Pipeline Addition" value={`+$${(totalForecast/1000).toFixed(0)}K/mo`} sub="When all pending go live" trend="up" />
              <KPICard title="Projected MRR (Jul)" value="$270K" sub="+80% from today" trend="up" />
            </div>
            <div style={{ background: "#1e1e2e", borderRadius: 12, padding: 22, border: "1px solid #2a2a3e", marginBottom: 14 }}>
              <div style={{ fontWeight: 600, marginBottom: 4 }}>Revenue Forecast vs Actuals</div>
              <div style={{ color: "#6b7280", fontSize: 11, marginBottom: 14 }}>Dashed line = projected based on partner rollout timelines</div>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={forecastData}>
                  <defs>
                    <linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/><stop offset="95%" stopColor="#6366f1" stopOpacity={0}/></linearGradient>
                    <linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2}/><stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/></linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a2a3e"/>
                  <XAxis dataKey="month" stroke="#4b5563" fontSize={11}/>
                  <YAxis stroke="#4b5563" fontSize={11} tickFormatter={v => `$${v/1000}K`}/>
                  <Tooltip formatter={(v,n) => v ? [`$${v.toLocaleString()}`, n] : ["—", n]} contentStyle={{ background: "#13131f", border: "1px solid #2a2a3e", borderRadius: 8, fontSize: 12 }}/>
                  <Legend/>
                  <Area type="monotone" dataKey="actual" stroke="#6366f1" fill="url(#ag)" strokeWidth={2.5} name="Actual Revenue" dot={{ r: 4 }} connectNulls={false}/>
                  <Area type="monotone" dataKey="forecast" stroke="#f59e0b" fill="url(#fg)" strokeWidth={2.5} strokeDasharray="6 3" name="Forecasted Revenue" dot={{ r: 4 }}/>
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div style={{ background: "#1e1e2e", borderRadius: 12, padding: 22, border: "1px solid #2a2a3e" }}>
              <div style={{ fontWeight: 600, marginBottom: 14 }}>Pending Partner Rollout Timeline</div>
              {pendingPartners.sort((a,b) => a.rolloutMonth-b.rolloutMonth).map(p => (
                <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 14, background: "#13131f", borderRadius: 8, padding: "14px 16px", border: "1px solid #2a2a3e", marginBottom: 10 }}>
                  <div style={{ width: 110, fontWeight: 600, fontSize: 13 }}>{p.name}</div>
                  <div style={{ flex: 1, background: "#2a2a3e", borderRadius: 6, height: 8 }}>
                    <div style={{ width: `${(4-p.rolloutMonth)/4*100}%`, height: "100%", background: p.rolloutMonth===1?"#10b981":p.rolloutMonth===2?"#f59e0b":"#6b7280", borderRadius: 6, transition: "width 0.5s" }}/>
                  </div>
                  <div style={{ color: "#f59e0b", fontSize: 12, fontWeight: 600, minWidth: 85 }}>In {p.rolloutMonth} month{p.rolloutMonth>1?"s":""}</div>
                  <div style={{ background: "#10b98118", color: "#10b981", fontSize: 12, fontWeight: 700, padding: "3px 10px", borderRadius: 6 }}>+${(p.forecastedRevenue/1000).toFixed(0)}K/mo</div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ── RECOMMENDATIONS ── */}
        {activeTab === "recommendations" && (
          <>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: 20 }}>
              <KPICard title="Total Recs Issued" value={totalRecs.toString()} sub="Across all partners" />
              <KPICard title="Adopted" value={totalAdopted.toString()} sub={`${adoptionRate}% adoption rate`} trend="up" />
              <KPICard title="Unadopted" value={(totalRecs-totalAdopted).toString()} sub="Revenue opportunity remaining" trend="down" />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <div style={{ background: "#1e1e2e", borderRadius: 12, padding: 22, border: "1px solid #2a2a3e" }}>
                <div style={{ fontWeight: 600, marginBottom: 14 }}>Adoption by Partner</div>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={adoptionData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2a2a3e"/>
                    <XAxis dataKey="name" stroke="#4b5563" fontSize={9} angle={-20} textAnchor="end" height={55}/>
                    <YAxis stroke="#4b5563" fontSize={11}/>
                    <Tooltip contentStyle={{ background: "#13131f", border: "1px solid #2a2a3e", borderRadius: 8, fontSize: 12 }}/>
                    <Legend/>
                    <Bar dataKey="adopted" stackId="a" fill="#10b981" name="Adopted"/>
                    <Bar dataKey="gap" stackId="a" fill="#2a2a3e" name="Not Adopted" radius={[4,4,0,0]}/>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div style={{ background: "#1e1e2e", borderRadius: 12, padding: 22, border: "1px solid #2a2a3e" }}>
                <div style={{ fontWeight: 600, marginBottom: 4 }}>High-Impact Gaps</div>
                <div style={{ color: "#6b7280", fontSize: 11, marginBottom: 14 }}>Partners with unadopted recs = revenue left on the table</div>
                {partners.filter(p => p.recommendations-p.adopted>0).sort((a,b) => (b.recommendations-b.adopted)-(a.recommendations-a.adopted)).map(p => {
                  const gap = p.recommendations-p.adopted;
                  const pct = Math.round(p.adopted/p.recommendations*100);
                  return (
                    <div key={p.id} style={{ background: "#13131f", borderRadius: 8, padding: "12px 14px", border: "1px solid #2a2a3e", marginBottom: 10 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                        <span style={{ fontWeight: 600, fontSize: 13 }}>{p.name}</span>
                        <span style={{ color: "#ef4444", fontSize: 11, background: "#ef444415", padding: "2px 8px", borderRadius: 6 }}>{gap} unadopted</span>
                      </div>
                      <div style={{ background: "#2a2a3e", borderRadius: 4, height: 7 }}>
                        <div style={{ width: `${pct}%`, height: "100%", background: pct>70?"#10b981":pct>40?"#f59e0b":"#ef4444", borderRadius: 4, transition: "width 0.5s" }}/>
                      </div>
                      <div style={{ fontSize: 10, color: "#6b7280", marginTop: 5 }}>{pct}% adopted · {p.adopted} of {p.recommendations} recommendations</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}