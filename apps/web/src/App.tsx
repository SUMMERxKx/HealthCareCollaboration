import { Activity, Apple, BarChart3, Bike, CalendarDays, Flame, Footprints, HeartPulse, Plus, ShieldCheck, Sparkles, Users, Utensils, Watch } from "lucide-react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import { sampleDashboard, sampleEvents, sampleGroup } from "@collab-health/shared";

const formatNumber = (value: number) => new Intl.NumberFormat("en-US").format(value);

const activityFeed = sampleEvents.map((event) => {
  const member = sampleGroup.members.find((item) => item.profile.id === event.profileId)?.profile;
  return { ...event, memberName: member?.displayName ?? "Unknown athlete" };
});

export const App = () => {
  return (
    <main className="app-shell">
      <aside className="sidebar" aria-label="Primary navigation">
        <div className="brand-mark"><HeartPulse size={22} /></div>
        <nav>
          <a className="nav-item is-active" href="#dashboard" aria-label="Dashboard"><BarChart3 size={19} /></a>
          <a className="nav-item" href="#groups" aria-label="Groups"><Users size={19} /></a>
          <a className="nav-item" href="#nutrition" aria-label="Nutrition"><Utensils size={19} /></a>
          <a className="nav-item" href="#activity" aria-label="Activity"><Activity size={19} /></a>
        </nav>
      </aside>

      <section className="workspace" id="dashboard">
        <header className="topbar">
          <div><p className="eyebrow">Collaborative Health</p><h1>Today with {sampleGroup.name}</h1></div>
          <div className="topbar-actions">
            <button className="icon-button" type="button" aria-label="Sync wearables"><Watch size={18} /></button>
            <button className="primary-button" type="button"><Plus size={18} />Log</button>
          </div>
        </header>

        <section className="hero-band" aria-label="Daily health summary">
          <div className="hero-copy">
            <p className="eyebrow">Recovery ready</p>
            <h2>{sampleDashboard.recoveryScore}% balanced load</h2>
            <p>Your group is trending active without outrunning recovery. Keep the next session smooth and protein-forward.</p>
          </div>
          <div className="rings" aria-hidden="true">
            <div className="ring ring-one"><span>{sampleDashboard.streakDays}</span><small>day streak</small></div>
            <div className="ring ring-two"><span>{sampleDashboard.sleepHours}</span><small>sleep hrs</small></div>
          </div>
        </section>

        <section className="metric-grid" aria-label="Key metrics">
          <MetricCard icon={<Footprints size={18} />} label="Steps" value={formatNumber(sampleDashboard.steps)} trend="+14%" />
          <MetricCard icon={<Flame size={18} />} label="Burned" value={formatNumber(sampleDashboard.caloriesOut)} trend="kcal" />
          <MetricCard icon={<Utensils size={18} />} label="Food" value={formatNumber(sampleDashboard.caloriesIn)} trend="kcal" />
          <MetricCard icon={<CalendarDays size={18} />} label="Active" value={`${sampleDashboard.activeMinutes}m`} trend="today" />
        </section>

        <section className="content-grid">
          <div className="panel chart-panel">
            <div className="panel-header"><div><p className="eyebrow">Weekly output</p><h3>Activity load</h3></div><Bike size={20} /></div>
            <div className="chart-wrap">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={sampleDashboard.weeklyActivity} margin={{ left: 0, right: 12, top: 12, bottom: 0 }}>
                  <defs><linearGradient id="activityFill" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#4d8f72" stopOpacity={0.34} /><stop offset="95%" stopColor="#4d8f72" stopOpacity={0.02} /></linearGradient></defs>
                  <CartesianGrid stroke="#e7e1d6" vertical={false} />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#777066", fontSize: 12 }} />
                  <Tooltip contentStyle={{ borderRadius: 8, borderColor: "#ded7ca" }} />
                  <Area type="monotone" dataKey="minutes" stroke="#2f7259" strokeWidth={3} fill="url(#activityFill)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="panel insights-panel">
            <div className="panel-header"><div><p className="eyebrow">Next best actions</p><h3>Coach notes</h3></div><Sparkles size={20} /></div>
            <div className="insight-list">{sampleDashboard.recommendations.map((item) => <article className="insight" key={item.id}><span>{item.category}</span><p>{item.action}</p></article>)}</div>
          </div>

          <div className="panel feed-panel">
            <div className="panel-header"><div><p className="eyebrow">Private circle</p><h3>Group feed</h3></div><Users size={20} /></div>
            <div className="feed-list">{activityFeed.map((event) => <article className="feed-row" key={event.id}><div className="feed-icon">{event.kind === "sleep" ? <ShieldCheck size={17} /> : <Activity size={17} />}</div><div><strong>{event.memberName}</strong><p>{event.title}</p></div><span>{event.provider.replace("_", " ")}</span></article>)}</div>
          </div>

          <div className="panel nutrition-panel" id="nutrition">
            <div className="panel-header"><div><p className="eyebrow">Food logging</p><h3>Macro balance</h3></div><Apple size={20} /></div>
            <div className="macro-stack"><MacroRow label="Protein" value="138g" percent={82} /><MacroRow label="Carbs" value="246g" percent={64} /><MacroRow label="Fat" value="71g" percent={58} /></div>
          </div>
        </section>
      </section>
    </main>
  );
};

const MetricCard = ({ icon, label, value, trend }: { icon: React.ReactNode; label: string; value: string; trend: string }) => (
  <article className="metric-card"><div className="metric-icon">{icon}</div><span>{label}</span><strong>{value}</strong><small>{trend}</small></article>
);

const MacroRow = ({ label, value, percent }: { label: string; value: string; percent: number }) => (
  <div className="macro-row"><div><span>{label}</span><strong>{value}</strong></div><div className="macro-track"><i style={{ width: `${percent}%` }} /></div></div>
);
