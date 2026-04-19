import { useState } from "react";

let RechartsAvailable = false;
let PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend;
try {
  const recharts = await import("recharts");
  PieChart = recharts.PieChart;
  Pie = recharts.Pie;
  Cell = recharts.Cell;
  LineChart = recharts.LineChart;
  Line = recharts.Line;
  XAxis = recharts.XAxis;
  YAxis = recharts.YAxis;
  Tooltip = recharts.Tooltip;
  ResponsiveContainer = recharts.ResponsiveContainer;
  Legend = recharts.Legend;
  RechartsAvailable = true;
} catch (e) {}

const mockUsers = [
  { id: 1, name: "Apirati Kiatdumnern", username: "Apirati.205", room: "205", status: "Active", type: "Resident" },
  { id: 2, name: "Somchai Jaidee", username: "Somchai.101", room: "101", status: "Active", type: "Staff" },
  { id: 3, name: "Naree Pimchan", username: "Naree.102", room: "102", status: "Inactive", type: "Resident" },
  { id: 4, name: "Admin Super", username: "admin.001", room: "-", status: "Active", type: "Admin" },
  { id: 5, name: "Wanchai Sriwong", username: "Wanchai.309", room: "309", status: "Active", type: "Resident" },
  { id: 6, name: "Pornpan Lertpan", username: "Pornpan.314", room: "314", status: "Inactive", type: "Staff" },
];

const mockRooms = [
  { no: "101", floor: 1, type: "Standard", price: 4500, status: "Occupied", tenant: "Somchai Jaidee" },
  { no: "102", floor: 1, type: "Standard", price: 4500, status: "Vacant", tenant: "-" },
  { no: "103", floor: 1, type: "Standard", price: 4500, status: "Occupied", tenant: "Naree Pimchan" },
  { no: "104", floor: 1, type: "Deluxe", price: 5500, status: "Maintenance", tenant: "-" },
  { no: "105", floor: 1, type: "Deluxe", price: 5500, status: "Occupied", tenant: "Chalee Nontri" },
  { no: "201", floor: 2, type: "Standard", price: 4500, status: "Occupied", tenant: "Mayura Thong" },
  { no: "202", floor: 2, type: "Standard", price: 4500, status: "Vacant", tenant: "-" },
  { no: "203", floor: 2, type: "Deluxe", price: 5500, status: "Occupied", tenant: "Wanchai Sriwong" },
  { no: "205", floor: 2, type: "Suite", price: 7000, status: "Occupied", tenant: "Apirati Kiatdumnern" },
  { no: "309", floor: 3, type: "Standard", price: 4500, status: "Occupied", tenant: "Pornpan Lertpan" },
  { no: "314", floor: 3, type: "Deluxe", price: 5500, status: "Vacant", tenant: "-" },
  { no: "405", floor: 4, type: "Suite", price: 7000, status: "Occupied", tenant: "Tanon Boonmak" },
];

const mockLeases = [
  { room: "101", tenant: "Somchai Jaidee", start: "01/04/2568", end: "31/03/2569", rent: 4500, deposit: 4500, status: "Active" },
  { room: "103", tenant: "Naree Pimchan", start: "15/05/2568", end: "14/05/2569", rent: 4500, deposit: 4500, status: "Active" },
  { room: "105", tenant: "Chalee Nontri", start: "01/01/2568", end: "31/12/2568", rent: 5500, deposit: 5500, status: "Expiring" },
  { room: "201", tenant: "Mayura Thong", start: "01/06/2568", end: "31/05/2569", rent: 4500, deposit: 4500, status: "Active" },
  { room: "203", tenant: "Wanchai Sriwong", start: "01/03/2568", end: "28/02/2569", rent: 5500, deposit: 5500, status: "Active" },
  { room: "205", tenant: "Apirati Kiatdumnern", start: "12/05/2568", end: "11/05/2569", rent: 7000, deposit: 7000, status: "Active" },
];

const mockMaintenance = [
  { id: "MR-001", room: "104", reported: "01/04/2569", scheduled: "05/04/2569", detail: "ปลั๊กไฟชำรุด", status: "Pending" },
  { id: "MR-002", room: "203", reported: "28/03/2569", scheduled: "02/04/2569", detail: "ก๊อกน้ำรั่ว", status: "Done" },
  { id: "MR-003", room: "301", reported: "15/03/2569", scheduled: "20/03/2569", detail: "แอร์ไม่เย็น", status: "Done" },
  { id: "MR-004", room: "405", reported: "05/04/2569", scheduled: "10/04/2569", detail: "เปลี่ยนหลอดไฟทางเดิน", status: "Pending" },
  { id: "MR-005", room: "102", reported: "10/04/2569", scheduled: "12/04/2569", detail: "ประตูปิดไม่สนิท", status: "Pending" },
];

const mockBills = [
  { id: "WD-0541", date: "01/04/2569", due: "15/04/2569", room: "101", amount: 5200, status: "Pending", type: "Monthly" },
  { id: "WD-0542", date: "01/04/2569", due: "15/04/2569", room: "103", amount: 4800, status: "Paid", type: "Monthly" },
  { id: "WD-0543", date: "01/04/2569", due: "15/04/2569", room: "105", amount: 6100, status: "Pending", type: "Monthly" },
  { id: "WD-0544", date: "01/04/2569", due: "15/04/2569", room: "201", amount: 4900, status: "Paid", type: "Monthly" },
  { id: "WD-0545", date: "01/04/2569", due: "15/04/2569", room: "203", amount: 6340, status: "Pending", type: "Monthly" },
];

const pieData = [
  { name: "มีผู้เช่า", value: 68 },
  { name: "อยู่ระหว่างปรับปรุง", value: 15 },
  { name: "ว่าง", value: 37 },
];
const PIE_COLORS = ["#2563eb", "#f59e0b", "#e5e7eb"];

const lineData = [
  { month: "Jan", income: 18, expense: 8 }, { month: "Feb", income: 20, expense: 7 },
  { month: "Mar", income: 22, expense: 9 }, { month: "Apr", income: 21, expense: 8 },
  { month: "May", income: 25, expense: 10 }, { month: "Jun", income: 24, expense: 9 },
  { month: "Jul", income: 26, expense: 11 }, { month: "Aug", income: 28, expense: 10 },
  { month: "Sep", income: 27, expense: 9 }, { month: "Oct", income: 23, expense: 8 },
  { month: "Nov", income: 22, expense: 7 }, { month: "Dec", income: 20, expense: 8 },
];

const Shell = ({ role, activeMenu, onMenu, onLogout, children }) => {
  const adminMenus = [
    { key: "users", label: "User Management", icon: "👤" },
    { key: "settings", label: "Settings", icon: "⚙️" },
  ];
  const staffMenus = [
    { key: "home", label: "Home", icon: "🏠" },
    { key: "rooms", label: "Room Management", icon: "🚪" },
    { key: "lease", label: "Lease & Agreement", icon: "📋" },
    { key: "meter", label: "Meter Recording", icon: "📊" },
    { key: "maintenance", label: "Maintenance", icon: "🔧" },
    { key: "billing", label: "Payment & Bills", icon: "💳" },
    { key: "reports", label: "Reports", icon: "📁" },
    { key: "settings", label: "Settings", icon: "⚙️" },
  ];
  const residentMenus = [
    { key: "res_home", label: "Home", icon: "🏠" },
    { key: "res_maintenance", label: "Maintenance", icon: "🔧" },
    { key: "res_billing", label: "Payment & Bills", icon: "💳" },
    { key: "settings", label: "Settings", icon: "⚙️" },
  ];

  const menus = role === "admin" ? adminMenus : role === "resident" ? residentMenus : staffMenus;
  const roleLabel = role === "admin" ? "Dashboard Admin" : role === "resident" ? "Resident" : "Tulip Mansion Staff";

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "'Sarabun', 'Noto Sans Thai', sans-serif", background: "#f3f4f6" }}>
      <div style={{ width: 220, background: "#1e3a5f", color: "#fff", display: "flex", flexDirection: "column", padding: "20px 0", flexShrink: 0 }}>
        <div style={{ padding: "0 20px 20px", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 8, background: "#2563eb", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🏢</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#fff" }}>ManageApp</div>
              <div style={{ fontSize: 11, color: "#93c5fd" }}>{roleLabel}</div>
            </div>
          </div>
        </div>
        <div style={{ flex: 1, padding: "12px 0" }}>
          {menus.map(m => (
            <button key={m.key} onClick={() => onMenu(m.key)}
              style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "10px 20px", background: activeMenu === m.key ? "rgba(37,99,235,0.35)" : "transparent", border: "none", color: activeMenu === m.key ? "#fff" : "#bfdbfe", fontSize: 13, cursor: "pointer", textAlign: "left", borderLeft: activeMenu === m.key ? "3px solid #60a5fa" : "3px solid transparent" }}>
              <span style={{ fontSize: 15 }}>{m.icon}</span>{m.label}
            </button>
          ))}
        </div>
        <button onClick={onLogout} style={{ display: "flex", alignItems: "center", gap: 8, margin: "0 16px 16px", padding: "10px 14px", background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 8, color: "#fca5a5", fontSize: 13, cursor: "pointer" }}>
          🚪 LOG OUT
        </button>
      </div>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <div style={{ background: "linear-gradient(90deg, #1e40af 0%, #2563eb 100%)", padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ color: "#fff", fontWeight: 700, fontSize: 18, letterSpacing: 1 }}>
            HELLO, {role === "admin" ? "ADMIN XXXXX" : role === "resident" ? "XXXXX" : "STAFF XXXXX"}
          </span>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <input placeholder="Type to search..." style={{ padding: "6px 14px", borderRadius: 20, border: "none", fontSize: 13, width: 220, background: "rgba(255,255,255,0.15)", color: "#fff", outline: "none" }} />
            <button style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.3)", borderRadius: 8, color: "#fff", padding: "6px 10px", cursor: "pointer", fontSize: 16 }}>🔔</button>
            <button style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.3)", borderRadius: 8, color: "#fff", padding: "6px 10px", cursor: "pointer", fontSize: 16 }}>⚙️</button>
          </div>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: 24 }}>{children}</div>
      </div>
    </div>
  );
};

const Badge = ({ text }) => {
  const map = {
    Active: ["#dcfce7", "#16a34a"], Inactive: ["#fee2e2", "#dc2626"],
    Occupied: ["#dbeafe", "#1d4ed8"], Vacant: ["#f0fdf4", "#15803d"],
    Maintenance: ["#fef3c7", "#b45309"], Pending: ["#fef3c7", "#b45309"],
    Done: ["#dcfce7", "#15803d"], Expiring: ["#fee2e2", "#dc2626"],
    Paid: ["#dcfce7", "#15803d"], Monthly: ["#ede9fe", "#6d28d9"],
  };
  const [bg, color] = map[text] || ["#f3f4f6", "#374151"];
  return <span style={{ background: bg, color, fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 12 }}>{text}</span>;
};

const Card = ({ children, style = {} }) => (
  <div style={{ background: "#fff", borderRadius: 12, border: "0.5px solid #e5e7eb", padding: "20px 24px", ...style }}>{children}</div>
);

const Btn = ({ children, onClick, color = "#2563eb", outline = false, style = {} }) => (
  <button onClick={onClick} style={{ padding: "7px 16px", borderRadius: 8, border: `1px solid ${color}`, background: outline ? "#fff" : color, color: outline ? color : "#fff", fontSize: 13, fontWeight: 500, cursor: "pointer", ...style }}>{children}</button>
);

const Login = ({ onLogin }) => {
  const [role, setRole] = useState("staff");
  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #1e3a5f 0%, #2563eb 100%)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Sarabun','Noto Sans Thai',sans-serif" }}>
      <div style={{ background: "#fff", borderRadius: 16, padding: "40px 48px", width: 380, boxShadow: "0 20px 60px rgba(0,0,0,0.25)" }}>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ fontSize: 40, marginBottom: 8 }}>🏢</div>
          <div style={{ fontWeight: 700, fontSize: 22, color: "#1e3a5f" }}>Tulip Mansion</div>
          <div style={{ color: "#6b7280", fontSize: 13, marginTop: 4 }}>ระบบจัดการหอพัก</div>
        </div>
        <div style={{ marginBottom: 16 }}>
          <label style={{ fontSize: 13, color: "#374151", display: "block", marginBottom: 6 }}>เข้าสู่ระบบในฐานะ</label>
          <select value={role} onChange={e => setRole(e.target.value)} style={{ width: "100%", padding: "9px 12px", borderRadius: 8, border: "1px solid #d1d5db", fontSize: 13 }}>
            <option value="admin">Admin</option>
            <option value="staff">Staff</option>
            <option value="resident">Resident</option>
          </select>
        </div>
        <div style={{ marginBottom: 16 }}>
          <label style={{ fontSize: 13, color: "#374151", display: "block", marginBottom: 6 }}>Username</label>
          <input placeholder="กรอก username" style={{ width: "100%", padding: "9px 12px", borderRadius: 8, border: "1px solid #d1d5db", fontSize: 13, boxSizing: "border-box" }} />
        </div>
        <div style={{ marginBottom: 24 }}>
          <label style={{ fontSize: 13, color: "#374151", display: "block", marginBottom: 6 }}>Password</label>
          <input type="password" placeholder="กรอก password" style={{ width: "100%", padding: "9px 12px", borderRadius: 8, border: "1px solid #d1d5db", fontSize: 13, boxSizing: "border-box" }} />
        </div>
        <button onClick={() => onLogin(role)} style={{ width: "100%", padding: "11px", background: "linear-gradient(90deg, #1e40af, #2563eb)", color: "#fff", border: "none", borderRadius: 8, fontSize: 15, fontWeight: 600, cursor: "pointer" }}>
          เข้าสู่ระบบ
        </button>
        <div style={{ textAlign: "center", marginTop: 16, fontSize: 12, color: "#9ca3af" }}>Demo: เลือก role แล้วกดเข้าสู่ระบบได้เลย</div>
      </div>
    </div>
  );
};

const UserManagement = () => {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("All Type");
  const [filterStatus, setFilterStatus] = useState("All Status");
  const [showAdd, setShowAdd] = useState(false);
  const [newUser, setNewUser] = useState({ name: "", username: "", password: "", room: "", status: "Active", type: "Resident" });
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const filtered = mockUsers.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.username.toLowerCase().includes(search.toLowerCase());
    const matchType = filterType === "All Type" || u.type === filterType;
    const matchStatus = filterStatus === "All Status" || u.status === filterStatus;
    return matchSearch && matchType && matchStatus;
  });
  const totalPages = Math.ceil(filtered.length / pageSize);
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h2 style={{ margin: 0, fontSize: 22, color: "#1e3a5f" }}>Users Data</h2>
        <Btn onClick={() => setShowAdd(true)}>＋ Add User</Btn>
      </div>

      {showAdd && (
        <Card style={{ marginBottom: 20, background: "#f0f9ff" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
            <span style={{ fontWeight: 600, fontSize: 16 }}>Add New User Data</span>
            <div style={{ display: "flex", gap: 8 }}>
              <Btn outline onClick={() => setShowAdd(false)} color="#6b7280">✕ Cancel</Btn>
              <Btn onClick={() => setShowAdd(false)}>💾 Save</Btn>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {[["Name", "name", "text"], ["Username", "username", "text"], ["Password", "password", "password"], ["Room No.", "room", "text"]].map(([label, key, type]) => (
              <div key={key}>
                <label style={{ fontSize: 12, color: "#6b7280", display: "block", marginBottom: 4 }}>{label}</label>
                <input type={type} value={newUser[key]} onChange={e => setNewUser({ ...newUser, [key]: e.target.value })}
                  style={{ width: "100%", padding: "8px 10px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 13, boxSizing: "border-box" }} />
              </div>
            ))}
            <div>
              <label style={{ fontSize: 12, color: "#6b7280", display: "block", marginBottom: 4 }}>Status</label>
              <select value={newUser.status} onChange={e => setNewUser({ ...newUser, status: e.target.value })} style={{ width: "100%", padding: "8px 10px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 13 }}>
                <option>Active</option><option>Inactive</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: 12, color: "#6b7280", display: "block", marginBottom: 4 }}>User Type</label>
              <select value={newUser.type} onChange={e => setNewUser({ ...newUser, type: e.target.value })} style={{ width: "100%", padding: "8px 10px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 13 }}>
                <option>Admin</option><option>Staff</option><option>Resident</option>
              </select>
            </div>
          </div>
        </Card>
      )}

      <Card>
        <div style={{ display: "flex", gap: 12, marginBottom: 16, flexWrap: "wrap" }}>
          <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="🔍  ค้นหาชื่อ / username..." style={{ flex: 1, minWidth: 200, padding: "8px 12px", border: "1px solid #e5e7eb", borderRadius: 8, fontSize: 13 }} />
          <select value={filterType} onChange={e => { setFilterType(e.target.value); setPage(1); }} style={{ padding: "8px 12px", border: "1px solid #e5e7eb", borderRadius: 8, fontSize: 13 }}>
            <option>All Type</option><option>Admin</option><option>Staff</option><option>Resident</option>
          </select>
          <select value={filterStatus} onChange={e => { setFilterStatus(e.target.value); setPage(1); }} style={{ padding: "8px 12px", border: "1px solid #e5e7eb", borderRadius: 8, fontSize: 13 }}>
            <option>All Status</option><option>Active</option><option>Inactive</option>
          </select>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ background: "#f9fafb" }}>
              {["Name", "Username", "Room No.", "Status", "User Type", ""].map(h => (
                <th key={h} style={{ padding: "10px 14px", textAlign: "left", color: "#6b7280", fontWeight: 600, fontSize: 12, borderBottom: "1px solid #e5e7eb" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paged.map(u => (
              <tr key={u.id} style={{ borderBottom: "1px solid #f3f4f6" }}>
                <td style={{ padding: "12px 14px" }}>{u.name}</td>
                <td style={{ padding: "12px 14px", color: "#6b7280" }}>{u.username}</td>
                <td style={{ padding: "12px 14px", color: "#6b7280" }}>{u.room}</td>
                <td style={{ padding: "12px 14px" }}><Badge text={u.status} /></td>
                <td style={{ padding: "12px 14px" }}><span style={{ background: "#ede9fe", color: "#6d28d9", fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 12 }}>{u.type}</span></td>
                <td style={{ padding: "12px 14px" }}><Btn outline color="#2563eb" style={{ fontSize: 12, padding: "4px 10px" }}>✏️ Edit</Btn></td>
              </tr>
            ))}
            {paged.length === 0 && <tr><td colSpan={6} style={{ textAlign: "center", padding: 32, color: "#9ca3af" }}>ไม่พบข้อมูล</td></tr>}
          </tbody>
        </table>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 16 }}>
          <span style={{ fontSize: 13, color: "#6b7280" }}>แสดง {paged.length} / {filtered.length} รายการ</span>
          <div style={{ display: "flex", gap: 4 }}>
            <Btn outline onClick={() => setPage(p => Math.max(1, p - 1))} color="#6b7280" style={{ fontSize: 12, padding: "4px 10px" }}>‹ Previous</Btn>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button key={p} onClick={() => setPage(p)} style={{ width: 30, height: 30, borderRadius: 6, border: "1px solid", borderColor: page === p ? "#2563eb" : "#e5e7eb", background: page === p ? "#2563eb" : "#fff", color: page === p ? "#fff" : "#374151", cursor: "pointer", fontSize: 13 }}>{p}</button>
            ))}
            <Btn outline onClick={() => setPage(p => Math.min(totalPages, p + 1))} color="#6b7280" style={{ fontSize: 12, padding: "4px 10px" }}>Next ›</Btn>
          </div>
        </div>
      </Card>
    </div>
  );
};

// Simple chart replacements that don't need recharts
const SimplePieChart = ({ data, colors }) => {
  const total = data.reduce((s, d) => s + d.value, 0);
  let cumulative = 0;
  const size = 160;
  const cx = size / 2;
  const cy = size / 2;
  const r = 60;

  const segments = data.map((d, i) => {
    const startAngle = (cumulative / total) * 2 * Math.PI - Math.PI / 2;
    cumulative += d.value;
    const endAngle = (cumulative / total) * 2 * Math.PI - Math.PI / 2;
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;
    return { path: `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`, color: colors[i], name: d.name, value: d.value };
  });

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
      <svg width={size} height={size}>
        {segments.map((s, i) => <path key={i} d={s.path} fill={s.color} stroke="#fff" strokeWidth={2} />)}
      </svg>
      <div>
        {data.map((d, i) => (
          <div key={d.name} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, fontSize: 13 }}>
            <span style={{ width: 12, height: 12, borderRadius: 3, background: colors[i], display: "inline-block", flexShrink: 0 }} />
            <span style={{ color: "#374151" }}>{d.name}: <strong>{d.value}</strong></span>
          </div>
        ))}
      </div>
    </div>
  );
};

const SimpleLineChart = ({ data }) => {
  const maxVal = 30;
  const w = 400;
  const h = 160;
  const pad = { top: 10, bottom: 30, left: 30, right: 10 };
  const chartW = w - pad.left - pad.right;
  const chartH = h - pad.top - pad.bottom;

  const toX = (i) => pad.left + (i / (data.length - 1)) * chartW;
  const toY = (v) => pad.top + chartH - (v / maxVal) * chartH;

  const incomePath = data.map((d, i) => `${i === 0 ? "M" : "L"} ${toX(i)} ${toY(d.income)}`).join(" ");
  const expensePath = data.map((d, i) => `${i === 0 ? "M" : "L"} ${toX(i)} ${toY(d.expense)}`).join(" ");

  return (
    <div>
      <svg width="100%" viewBox={`0 0 ${w} ${h}`}>
        {[0, 10, 20, 30].map(v => (
          <g key={v}>
            <line x1={pad.left} y1={toY(v)} x2={w - pad.right} y2={toY(v)} stroke="#e5e7eb" strokeWidth={1} />
            <text x={pad.left - 4} y={toY(v) + 4} fontSize={10} fill="#9ca3af" textAnchor="end">{v}</text>
          </g>
        ))}
        {data.map((d, i) => (
          <text key={d.month} x={toX(i)} y={h - 8} fontSize={9} fill="#9ca3af" textAnchor="middle">{d.month}</text>
        ))}
        <path d={incomePath} fill="none" stroke="#2563eb" strokeWidth={2} />
        <path d={expensePath} fill="none" stroke="#f59e0b" strokeWidth={2} />
      </svg>
      <div style={{ display: "flex", gap: 16, justifyContent: "center", marginTop: 4 }}>
        <span style={{ fontSize: 12, color: "#6b7280", display: "flex", alignItems: "center", gap: 4 }}><span style={{ width: 16, height: 2, background: "#2563eb", display: "inline-block" }} /> รายรับ</span>
        <span style={{ fontSize: 12, color: "#6b7280", display: "flex", alignItems: "center", gap: 4 }}><span style={{ width: 16, height: 2, background: "#f59e0b", display: "inline-block" }} /> รายจ่าย</span>
      </div>
    </div>
  );
};

const StaffHome = () => {
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 20 }}>
        {[
          { label: "ห้องพักทั้งหมด", value: `${mockRooms.length} ห้อง`, icon: "🏠", color: "#2563eb" },
          { label: "ห้องว่าง", value: `${mockRooms.filter(r => r.status === "Vacant").length} ห้อง`, icon: "✅", color: "#16a34a" },
          { label: "ค้างชำระ", value: "12 ห้อง", icon: "⚠️", color: "#d97706" },
        ].map(s => (
          <Card key={s.label} style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: s.color + "18", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{s.icon}</div>
            <div>
              <div style={{ fontSize: 12, color: "#6b7280" }}>{s.label}</div>
              <div style={{ fontSize: 24, fontWeight: 700, color: s.color }}>{s.value}</div>
            </div>
          </Card>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
        <Card>
          <div style={{ fontWeight: 600, marginBottom: 16, color: "#1e3a5f" }}>อัตราสถานะห้อง</div>
          <SimplePieChart data={pieData} colors={PIE_COLORS} />
        </Card>
        <Card>
          <div style={{ fontWeight: 600, marginBottom: 16, color: "#1e3a5f" }}>รายรับ-รายจ่าย (หน่วย: หมื่นบาท)</div>
          <SimpleLineChart data={lineData} />
        </Card>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <Card>
          <div style={{ fontWeight: 600, marginBottom: 12, color: "#1e3a5f" }}>⚠️ ห้องค้างชำระ</div>
          <div style={{ fontSize: 28, fontWeight: 700, color: "#d97706" }}>12 ห้อง</div>
          <div style={{ fontSize: 13, color: "#6b7280", marginTop: 4 }}>ค้างชำระแล้ว 68 ห้อง</div>
          <div style={{ height: 1, background: "#f3f4f6", margin: "12px 0" }} />
          <div style={{ fontSize: 13, color: "#6b7280" }}>⏰ ครบกำหนด: 15/04/2569</div>
        </Card>
        <Card>
          <div style={{ fontWeight: 600, marginBottom: 12, color: "#1e3a5f" }}>🔧 รายการแจ้งซ่อม</div>
          <div style={{ fontSize: 28, fontWeight: 700, color: "#dc2626" }}>{mockMaintenance.filter(m => m.status === "Pending").length} รายการ</div>
          <div style={{ fontSize: 13, color: "#6b7280", marginTop: 4 }}>รอดำเนินการ</div>
          <div style={{ height: 1, background: "#f3f4f6", margin: "12px 0" }} />
          {mockMaintenance.filter(m => m.status === "Pending").slice(0, 2).map(m => (
            <div key={m.id} style={{ fontSize: 13, color: "#374151", marginBottom: 4 }}>ห้อง {m.room}: {m.detail}</div>
          ))}
        </Card>
      </div>
    </div>
  );
};

const RoomManagement = () => {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? mockRooms : mockRooms.filter(r => r.status === filter);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <h2 style={{ margin: 0, fontSize: 22, color: "#1e3a5f" }}>Room Management</h2>
        <Btn>＋ Add Room</Btn>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginBottom: 16 }}>
        {[["ห้องพักทั้งหมด", mockRooms.length, "🏠", "#2563eb"], ["ว่าง", mockRooms.filter(r => r.status === "Vacant").length, "✅", "#16a34a"], ["ปิดซ่อม", mockRooms.filter(r => r.status === "Maintenance").length, "🔧", "#d97706"]].map(([l, v, i, c]) => (
          <Card key={l} style={{ textAlign: "center", padding: "14px" }}>
            <div style={{ fontSize: 24 }}>{i}</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: c }}>{v}</div>
            <div style={{ fontSize: 12, color: "#6b7280" }}>{l}</div>
          </Card>
        ))}
      </div>
      <Card>
        <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
          {["All", "Occupied", "Vacant", "Maintenance"].map(s => (
            <button key={s} onClick={() => setFilter(s)} style={{ padding: "6px 14px", borderRadius: 20, border: "1px solid", borderColor: filter === s ? "#2563eb" : "#e5e7eb", background: filter === s ? "#2563eb" : "#fff", color: filter === s ? "#fff" : "#374151", fontSize: 13, cursor: "pointer" }}>{s}</button>
          ))}
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ background: "#f9fafb" }}>
              {["ห้อง", "ชั้น", "ประเภท", "ราคา/เดือน", "สถานะ", "ผู้เช่า", ""].map(h => (
                <th key={h} style={{ padding: "10px 14px", textAlign: "left", color: "#6b7280", fontWeight: 600, fontSize: 12, borderBottom: "1px solid #e5e7eb" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(r => (
              <tr key={r.no} style={{ borderBottom: "1px solid #f3f4f6" }}>
                <td style={{ padding: "12px 14px", fontWeight: 600 }}>{r.no}</td>
                <td style={{ padding: "12px 14px", color: "#6b7280" }}>{r.floor}</td>
                <td style={{ padding: "12px 14px" }}>{r.type}</td>
                <td style={{ padding: "12px 14px" }}>{r.price.toLocaleString()} ฿</td>
                <td style={{ padding: "12px 14px" }}><Badge text={r.status} /></td>
                <td style={{ padding: "12px 14px", color: "#6b7280", fontSize: 13 }}>{r.tenant}</td>
                <td style={{ padding: "12px 14px" }}><Btn outline color="#2563eb" style={{ fontSize: 12, padding: "4px 10px" }}>ℹ️ Detail</Btn></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

const Lease = () => {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ room: "", tenant: "", start: "", end: "", rent: "", duration: "", deposit: "", payment: "เงินสด" });

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <h2 style={{ margin: 0, fontSize: 22, color: "#1e3a5f" }}>Lease & Agreement</h2>
        <Btn onClick={() => setShowForm(!showForm)}>＋ New Resident</Btn>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginBottom: 16 }}>
        {[["ห้องพักทั้งหมด", "120 ห้อง", "#2563eb"], ["ห้องว่าง", "15 ห้อง", "#16a34a"], ["ค้างชำระ", "12 ห้อง", "#d97706"]].map(([l, v, c]) => (
          <Card key={l} style={{ textAlign: "center", padding: "16px" }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: c }}>{v}</div>
            <div style={{ fontSize: 12, color: "#6b7280" }}>{l}</div>
          </Card>
        ))}
      </div>
      {showForm && (
        <Card style={{ marginBottom: 16, border: "1px solid #bfdbfe", background: "#f0f9ff" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
            <span style={{ fontWeight: 600 }}>รายละเอียดสัญญาการเช่า</span>
            <div style={{ display: "flex", gap: 8 }}>
              <Btn outline onClick={() => setShowForm(false)} color="#6b7280">✕ Cancel</Btn>
              <Btn onClick={() => setShowForm(false)}>💾 Save</Btn>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {[["หมายเลขห้อง", "room"], ["รายชื่อผู้พักอาศัย *", "tenant"], ["วันที่จัดทำสัญญา *", "start"], ["วันที่สิ้นสุดสัญญา *", "end"], ["ค่าเช่าห้อง (บาท/เดือน) *", "rent"], ["ระยะเวลาการเช่า (ปี) *", "duration"], ["จำนวนเงินมัดจำ (บาท) *", "deposit"]].map(([l, k]) => (
              <div key={k}>
                <label style={{ fontSize: 12, color: "#374151", display: "block", marginBottom: 4 }}>{l}</label>
                <input value={form[k]} onChange={e => setForm({ ...form, [k]: e.target.value })}
                  style={{ width: "100%", padding: "8px 10px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 13, boxSizing: "border-box" }} />
              </div>
            ))}
            <div>
              <label style={{ fontSize: 12, color: "#374151", display: "block", marginBottom: 4 }}>ช่องทางชำระมัดจำ *</label>
              <select value={form.payment} onChange={e => setForm({ ...form, payment: e.target.value })} style={{ width: "100%", padding: "8px 10px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 13 }}>
                <option>เงินสด</option><option>โอนบัญชี</option><option>Debit/Credit Card</option>
              </select>
            </div>
          </div>
          <div style={{ marginTop: 14 }}>
            <label style={{ fontSize: 12, color: "#374151", display: "block", marginBottom: 6 }}>อัปโหลดสัญญาเช่า *</label>
            <div style={{ border: "2px dashed #93c5fd", borderRadius: 8, padding: "20px", textAlign: "center", color: "#6b7280", fontSize: 13 }}>📎 คลิกเพื่ออัปโหลดไฟล์รูปภาพ</div>
          </div>
        </Card>
      )}
      <Card>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ background: "#f9fafb" }}>
              {["ห้อง", "ผู้เช่า", "ราคาห้องพัก", "วันสิ้นสุดสัญญา", "สถานะ", ""].map(h => (
                <th key={h} style={{ padding: "10px 14px", textAlign: "left", color: "#6b7280", fontWeight: 600, fontSize: 12, borderBottom: "1px solid #e5e7eb" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {mockLeases.map(l => (
              <tr key={l.room} style={{ borderBottom: "1px solid #f3f4f6" }}>
                <td style={{ padding: "12px 14px", fontWeight: 600 }}>{l.room}</td>
                <td style={{ padding: "12px 14px" }}>{l.tenant}</td>
                <td style={{ padding: "12px 14px" }}>{l.rent.toLocaleString()} ฿</td>
                <td style={{ padding: "12px 14px", color: "#6b7280", fontSize: 12 }}>{l.end}</td>
                <td style={{ padding: "12px 14px" }}><Badge text={l.status} /></td>
                <td style={{ padding: "12px 14px" }}><Btn outline color="#2563eb" style={{ fontSize: 12, padding: "4px 10px" }}>รายละเอียด</Btn></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

const MeterRecording = () => {
  const [meterType, setMeterType] = useState("water");
  const [meters, setMeters] = useState(mockRooms.slice(0, 8).map(r => ({ room: r.no, prev: Math.floor(Math.random() * 500 + 100), curr: "", status: r.status })));

  const update = (i, val) => {
    const copy = [...meters];
    copy[i] = { ...copy[i], curr: val };
    setMeters(copy);
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <h2 style={{ margin: 0, fontSize: 22, color: "#1e3a5f" }}>Meter Recording</h2>
        <Btn>📋 New Meter Record</Btn>
      </div>
      <Card>
        <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
          <button onClick={() => setMeterType("water")} style={{ padding: "8px 16px", borderRadius: 8, border: "none", background: meterType === "water" ? "#2563eb" : "#f3f4f6", color: meterType === "water" ? "#fff" : "#374151", cursor: "pointer", fontSize: 14 }}>💧 มิเตอร์น้ำ</button>
          <button onClick={() => setMeterType("electric")} style={{ padding: "8px 16px", borderRadius: 8, border: "none", background: meterType === "electric" ? "#d97706" : "#f3f4f6", color: meterType === "electric" ? "#fff" : "#374151", cursor: "pointer", fontSize: 14 }}>⚡ มิเตอร์ไฟฟ้า</button>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ background: "#f9fafb" }}>
              {["ห้อง", "สถานะห้อง", "จดครั้งล่าสุด", "จดครั้งปัจจุบัน", "หน่วยที่ใช้"].map(h => (
                <th key={h} style={{ padding: "10px 14px", textAlign: "left", color: "#6b7280", fontWeight: 600, fontSize: 12, borderBottom: "1px solid #e5e7eb" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {meters.map((m, i) => {
              const used = m.curr !== "" ? Math.max(0, parseInt(m.curr || 0) - m.prev) : 0;
              const invalid = m.curr !== "" && parseInt(m.curr) < m.prev;
              return (
                <tr key={m.room} style={{ borderBottom: "1px solid #f3f4f6" }}>
                  <td style={{ padding: "10px 14px", fontWeight: 600 }}>{m.room}</td>
                  <td style={{ padding: "10px 14px" }}><Badge text={m.status} /></td>
                  <td style={{ padding: "10px 14px", color: "#6b7280" }}>{m.prev}</td>
                  <td style={{ padding: "10px 14px" }}>
                    <input value={m.curr} onChange={e => update(i, e.target.value)}
                      style={{ width: 90, padding: "6px 8px", border: `1px solid ${invalid ? "#dc2626" : "#d1d5db"}`, borderRadius: 6, fontSize: 13, background: invalid ? "#fef2f2" : "#fff" }} placeholder="กรอก..." />
                    {invalid && <div style={{ color: "#dc2626", fontSize: 11 }}>⚠️ ค่าน้อยกว่าครั้งก่อน</div>}
                  </td>
                  <td style={{ padding: "10px 14px", fontWeight: 600, color: used > 0 ? "#2563eb" : "#9ca3af" }}>{m.curr !== "" ? used : "-"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 16 }}>
          <Btn outline color="#6b7280">✕ Cancel</Btn>
          <Btn>💾 Save All</Btn>
        </div>
      </Card>
    </div>
  );
};

const Maintenance = () => {
  const [tab, setTab] = useState("pending");
  const [showLog, setShowLog] = useState(false);
  const displayed = tab === "pending" ? mockMaintenance.filter(m => m.status === "Pending") : mockMaintenance.filter(m => m.status === "Done");

  return (
    <div>
      <h2 style={{ margin: "0 0 16px", fontSize: 22, color: "#1e3a5f" }}>Maintenance</h2>
      <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
        <button onClick={() => setTab("pending")} style={{ display: "flex", alignItems: "center", gap: 8, padding: "12px 24px", borderRadius: 10, border: "2px solid", borderColor: tab === "pending" ? "#2563eb" : "#e5e7eb", background: tab === "pending" ? "#eff6ff" : "#fff", cursor: "pointer", fontSize: 14, fontWeight: 600, color: tab === "pending" ? "#2563eb" : "#374151" }}>
          🔧 รอดำเนินการ <span style={{ background: "#dc2626", color: "#fff", borderRadius: 12, padding: "1px 8px", fontSize: 12 }}>{mockMaintenance.filter(m => m.status === "Pending").length}</span>
        </button>
        <button onClick={() => setTab("done")} style={{ display: "flex", alignItems: "center", gap: 8, padding: "12px 24px", borderRadius: 10, border: "2px solid", borderColor: tab === "done" ? "#16a34a" : "#e5e7eb", background: tab === "done" ? "#f0fdf4" : "#fff", cursor: "pointer", fontSize: 14, fontWeight: 600, color: tab === "done" ? "#16a34a" : "#374151" }}>
          ✅ ดำเนินการเสร็จสิ้น
        </button>
      </div>
      {showLog && (
        <Card style={{ marginBottom: 16, background: "#f0fdf4", border: "1px solid #bbf7d0" }}>
          <div style={{ fontWeight: 600, marginBottom: 12 }}>บันทึกการซ่อม</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <label style={{ fontSize: 12, color: "#6b7280", display: "block", marginBottom: 4 }}>วันที่ซ่อมสำเร็จ</label>
              <input type="date" style={{ width: "100%", padding: "8px 10px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 13, boxSizing: "border-box" }} />
            </div>
            <div>
              <label style={{ fontSize: 12, color: "#6b7280", display: "block", marginBottom: 4 }}>ค่าใช้จ่าย (บาท) *</label>
              <input type="number" placeholder="0" style={{ width: "100%", padding: "8px 10px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 13, boxSizing: "border-box" }} />
            </div>
            <div style={{ gridColumn: "span 2" }}>
              <label style={{ fontSize: 12, color: "#6b7280", display: "block", marginBottom: 4 }}>รายละเอียดการซ่อม *</label>
              <textarea rows={3} style={{ width: "100%", padding: "8px 10px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 13, boxSizing: "border-box" }} />
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 12 }}>
            <Btn outline onClick={() => setShowLog(false)} color="#6b7280">Cancel</Btn>
            <Btn onClick={() => setShowLog(false)}>💾 Save</Btn>
          </div>
        </Card>
      )}
      <Card>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ background: "#f9fafb" }}>
              {["วันที่แจ้ง", "วันนัดซ่อม", "ห้อง", "สถานะ", "รายละเอียด", ""].map(h => (
                <th key={h} style={{ padding: "10px 14px", textAlign: "left", color: "#6b7280", fontWeight: 600, fontSize: 12, borderBottom: "1px solid #e5e7eb" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {displayed.map(m => (
              <tr key={m.id} style={{ borderBottom: "1px solid #f3f4f6" }}>
                <td style={{ padding: "12px 14px", fontSize: 13, color: "#6b7280" }}>{m.reported}</td>
                <td style={{ padding: "12px 14px", fontSize: 13, color: "#6b7280" }}>{m.scheduled}</td>
                <td style={{ padding: "12px 14px", fontWeight: 600 }}>{m.room}</td>
                <td style={{ padding: "12px 14px" }}><Badge text={m.status} /></td>
                <td style={{ padding: "12px 14px", fontSize: 13 }}>{m.detail}</td>
                <td style={{ padding: "12px 14px" }}>
                  <div style={{ display: "flex", gap: 6 }}>
                    <Btn outline color="#2563eb" style={{ fontSize: 12, padding: "4px 8px" }}>แก้ไข</Btn>
                    {m.status === "Pending" && <Btn color="#16a34a" style={{ fontSize: 12, padding: "4px 8px" }} onClick={() => setShowLog(true)}>บันทึกซ่อม</Btn>}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

const Billing = () => {
  const [tab, setTab] = useState("all");
  const displayed = tab === "all" ? mockBills : tab === "pending" ? mockBills.filter(b => b.status === "Pending") : tab === "paid" ? mockBills.filter(b => b.status === "Paid") : mockBills;

  return (
    <div>
      <h2 style={{ margin: "0 0 16px", fontSize: 22, color: "#1e3a5f" }}>Payment & Bills</h2>
      <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
        {[["rate", "⚙️ กำหนดอัตราค่าบริการ"], ["all", "📄 ออกบิล"], ["pending", "⏰ บิลค้างชำระ"], ["paid", "✅ บิลชำระแล้ว"]].map(([k, l]) => (
          <button key={k} onClick={() => setTab(k)} style={{ padding: "10px 18px", borderRadius: 8, border: "2px solid", borderColor: tab === k ? "#2563eb" : "#e5e7eb", background: tab === k ? "#2563eb" : "#fff", color: tab === k ? "#fff" : "#374151", cursor: "pointer", fontSize: 13, fontWeight: 500 }}>{l}</button>
        ))}
      </div>
      {tab === "rate" ? (
        <Card>
          <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 16 }}>กำหนดอัตราค่าบริการ</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 120px auto auto", gap: 12, alignItems: "end", marginBottom: 16 }}>
            <div>
              <label style={{ fontSize: 12, color: "#6b7280", display: "block", marginBottom: 4 }}>ชื่อค่าบริการ *</label>
              <input placeholder="เช่น ค่าอินเตอร์เน็ต" style={{ width: "100%", padding: "8px 10px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 13, boxSizing: "border-box" }} />
            </div>
            <div>
              <label style={{ fontSize: 12, color: "#6b7280", display: "block", marginBottom: 4 }}>อัตรา (บาท) *</label>
              <input type="number" placeholder="0" style={{ width: "100%", padding: "8px 10px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 13, boxSizing: "border-box" }} />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, paddingBottom: 4 }}>
              <input type="checkbox" id="meter_based" />
              <label htmlFor="meter_based" style={{ fontSize: 13 }}>คิดตามมิเตอร์</label>
            </div>
            <Btn style={{ height: 38 }}>＋ เพิ่ม</Btn>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead><tr style={{ background: "#f9fafb" }}>{["รายการ", "คำนวณตาม", "ราคา", ""].map(h => <th key={h} style={{ padding: "10px 14px", textAlign: "left", color: "#6b7280", fontWeight: 600, fontSize: 12, borderBottom: "1px solid #e5e7eb" }}>{h}</th>)}</tr></thead>
            <tbody>
              {[["ค่าอินเตอร์เน็ต", "-", "800.00"], ["ค่าที่จอดรถ", "-", "500.00"], ["ค่าน้ำ", "มิเตอร์", "18.00/หน่วย"], ["ค่าไฟ", "มิเตอร์", "7.00/หน่วย"]].map(([name, calc, price]) => (
                <tr key={name} style={{ borderBottom: "1px solid #f3f4f6" }}>
                  <td style={{ padding: "12px 14px" }}>{name}</td>
                  <td style={{ padding: "12px 14px", color: "#6b7280" }}>{calc}</td>
                  <td style={{ padding: "12px 14px" }}>{price} ฿</td>
                  <td style={{ padding: "12px 14px" }}><Btn outline color="#dc2626" style={{ fontSize: 12, padding: "4px 8px" }}>🗑️</Btn></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      ) : (
        <Card>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead>
              <tr style={{ background: "#f9fafb" }}>
                {["เลขที่ใบแจ้งหนี้", "วันที่", "สถานะ", "ห้อง", "ยอดรวม", "ประเภท", ""].map(h => (
                  <th key={h} style={{ padding: "10px 14px", textAlign: "left", color: "#6b7280", fontWeight: 600, fontSize: 12, borderBottom: "1px solid #e5e7eb" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {displayed.map(b => (
                <tr key={b.id} style={{ borderBottom: "1px solid #f3f4f6" }}>
                  <td style={{ padding: "12px 14px", fontWeight: 600, color: "#2563eb" }}>{b.id}</td>
                  <td style={{ padding: "12px 14px", fontSize: 13, color: "#6b7280" }}>{b.date}</td>
                  <td style={{ padding: "12px 14px" }}><Badge text={b.status} /></td>
                  <td style={{ padding: "12px 14px" }}>{b.room}</td>
                  <td style={{ padding: "12px 14px", fontWeight: 600 }}>{b.amount.toLocaleString()} ฿</td>
                  <td style={{ padding: "12px 14px" }}><Badge text={b.type} /></td>
                  <td style={{ padding: "12px 14px" }}><Btn outline color="#2563eb" style={{ fontSize: 12, padding: "4px 8px" }}>รายละเอียด</Btn></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  );
};

const Reports = () => {
  const [section, setSection] = useState("receipt");
  return (
    <div>
      <h2 style={{ margin: "0 0 16px", fontSize: 22, color: "#1e3a5f" }}>Reports</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 12, marginBottom: 20 }}>
        {[["receipt", "📄 ใบเสร็จรับเงิน"], ["unpaid", "📋 ใบแจ้งหนี้ค้างชำระ"], ["monthly", "📊 ใบแจ้งหนี้รายเดือน"], ["residents", "👤 ผู้พักอาศัยปัจจุบัน"], ["meter", "💡 มิเตอร์น้ำและไฟฟ้า"]].map(([k, l]) => (
          <button key={k} onClick={() => setSection(k)} style={{ padding: "16px 10px", borderRadius: 10, border: "2px solid", borderColor: section === k ? "#2563eb" : "#e5e7eb", background: section === k ? "#eff6ff" : "#fff", cursor: "pointer", fontSize: 13, color: section === k ? "#1d4ed8" : "#374151", fontWeight: 600, textAlign: "center" }}>{l}</button>
        ))}
      </div>
      <Card>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div style={{ display: "flex", gap: 12 }}>
            <input type="date" style={{ padding: "7px 10px", border: "1px solid #e5e7eb", borderRadius: 8, fontSize: 13 }} />
            <input type="date" style={{ padding: "7px 10px", border: "1px solid #e5e7eb", borderRadius: 8, fontSize: 13 }} />
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <Btn outline color="#374151" style={{ fontSize: 13 }}>🖨️ พิมพ์</Btn>
            <Btn outline color="#16a34a" style={{ fontSize: 13 }}>📊 Export Excel</Btn>
          </div>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ background: "#f9fafb" }}>
              {["#", "เลขที่ใบ", "วันที่", "ห้อง", "ช่องทาง", "ยอดรับเงิน", "ผู้รับเงิน"].map(h => (
                <th key={h} style={{ padding: "10px 14px", textAlign: "left", color: "#6b7280", fontWeight: 600, fontSize: 12, borderBottom: "1px solid #e5e7eb" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {mockBills.filter(b => b.status === "Paid").map((b, i) => (
              <tr key={b.id} style={{ borderBottom: "1px solid #f3f4f6" }}>
                <td style={{ padding: "12px 14px", color: "#9ca3af" }}>{i + 1}</td>
                <td style={{ padding: "12px 14px", fontWeight: 600, color: "#2563eb" }}>{b.id}</td>
                <td style={{ padding: "12px 14px", fontSize: 13, color: "#6b7280" }}>{b.date}</td>
                <td style={{ padding: "12px 14px" }}>{b.room}</td>
                <td style={{ padding: "12px 14px", color: "#6b7280" }}>โอนบัญชี</td>
                <td style={{ padding: "12px 14px", fontWeight: 600 }}>{b.amount.toLocaleString()} ฿</td>
                <td style={{ padding: "12px 14px", color: "#6b7280" }}>Staff 01</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

const ResidentHome = () => (
  <div>
    <div style={{ borderRadius: 12, overflow: "hidden", marginBottom: 20 }}>
      <div style={{ background: "linear-gradient(135deg, #1e3a5f 60%, #2563eb 100%)", padding: "40px 32px", color: "#fff", textAlign: "center" }}>
        <div style={{ fontSize: 32, marginBottom: 8 }}>🏠</div>
        <div style={{ fontSize: 24, fontWeight: 700 }}>หอพักทิวลิปแมนชั่น</div>
        <div style={{ fontSize: 14, color: "#93c5fd", marginTop: 6 }}>ห้อง 205 · ชั้น 2</div>
      </div>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
      <Card style={{ textAlign: "center" }}>
        <div style={{ fontSize: 14, color: "#6b7280", marginBottom: 8 }}>ยอดค้างชำระเดือนนี้</div>
        <div style={{ fontSize: 36, fontWeight: 700, color: "#dc2626" }}>0</div>
        <div style={{ fontSize: 14, color: "#6b7280" }}>บาท</div>
        <Btn style={{ marginTop: 12, width: "100%" }}>💳 ชำระเงิน</Btn>
      </Card>
      <Card>
        <div style={{ fontSize: 14, fontWeight: 600, color: "#1e3a5f", marginBottom: 12 }}>📢 ประชาสัมพันธ์</div>
        <div style={{ fontSize: 13, color: "#374151", lineHeight: 1.7 }}>
          🔔 กำหนดชำระค่าเช่าภายในวันที่ 15 ของทุกเดือน<br />
          🔧 ปิดซ่อมบำรุงลิฟต์วันที่ 20/04/2569<br />
          🌿 กรุณาทิ้งขยะที่จุดพักขยะชั้น 1 เท่านั้น
        </div>
      </Card>
    </div>
  </div>
);

const ResidentBilling = () => (
  <div>
    <h2 style={{ margin: "0 0 16px", fontSize: 22, color: "#1e3a5f" }}>Payment & Bills</h2>
    <Card>
      <div style={{ fontWeight: 600, marginBottom: 12 }}>ประวัติชำระ</div>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
        <thead>
          <tr style={{ background: "#f9fafb" }}>
            {["เลขที่ใบแจ้งหนี้", "วันที่", "สถานะ", "ยอดเงิน", ""].map(h => (
              <th key={h} style={{ padding: "10px 14px", textAlign: "left", color: "#6b7280", fontWeight: 600, fontSize: 12, borderBottom: "1px solid #e5e7eb" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[{ id: "WD-94852", date: "01/03/2569", status: "Paid", amount: 6233.40 }, { id: "WD-94945", date: "01/04/2569", status: "Pending", amount: 6945.80 }].map(b => (
            <tr key={b.id} style={{ borderBottom: "1px solid #f3f4f6" }}>
              <td style={{ padding: "12px 14px", fontWeight: 600, color: "#2563eb" }}>{b.id}</td>
              <td style={{ padding: "12px 14px", fontSize: 13, color: "#6b7280" }}>{b.date}</td>
              <td style={{ padding: "12px 14px" }}><Badge text={b.status} /></td>
              <td style={{ padding: "12px 14px", fontWeight: 600 }}>{b.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })} ฿</td>
              <td style={{ padding: "12px 14px" }}>
                <Btn outline color="#2563eb" style={{ fontSize: 12, padding: "4px 10px" }}>รายละเอียด</Btn>
                {b.status === "Pending" && <Btn color="#16a34a" style={{ fontSize: 12, padding: "4px 10px", marginLeft: 6 }}>แจ้งชำระ</Btn>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  </div>
);

const ResidentMaintenance = () => {
  const [showForm, setShowForm] = useState(false);
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <h2 style={{ margin: 0, fontSize: 22, color: "#1e3a5f" }}>Maintenance</h2>
        <Btn onClick={() => setShowForm(!showForm)}>🔧 แจ้งซ่อม</Btn>
      </div>
      {showForm && (
        <Card style={{ marginBottom: 16, border: "1px solid #bfdbfe", background: "#f0f9ff" }}>
          <div style={{ fontWeight: 600, marginBottom: 12 }}>แจ้งซ่อมใหม่</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <label style={{ fontSize: 12, color: "#6b7280", display: "block", marginBottom: 4 }}>วันที่แจ้งซ่อม *</label>
              <input type="date" style={{ width: "100%", padding: "8px 10px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 13, boxSizing: "border-box" }} />
            </div>
            <div>
              <label style={{ fontSize: 12, color: "#6b7280", display: "block", marginBottom: 4 }}>วันที่นัดซ่อม *</label>
              <input type="date" style={{ width: "100%", padding: "8px 10px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 13, boxSizing: "border-box" }} />
            </div>
            <div style={{ gridColumn: "span 2" }}>
              <label style={{ fontSize: 12, color: "#6b7280", display: "block", marginBottom: 4 }}>รายละเอียด *</label>
              <textarea rows={3} placeholder="อธิบายปัญหา..." style={{ width: "100%", padding: "8px 10px", border: "1px solid #d1d5db", borderRadius: 8, fontSize: 13, boxSizing: "border-box" }} />
            </div>
            <div style={{ gridColumn: "span 2" }}>
              <label style={{ fontSize: 12, color: "#6b7280", display: "block", marginBottom: 6 }}>อัปโหลดรูปภาพ *</label>
              <div style={{ border: "2px dashed #93c5fd", borderRadius: 8, padding: "20px", textAlign: "center", color: "#6b7280", fontSize: 13 }}>📸 คลิกเพื่ออัปโหลดรูปภาพ</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 12 }}>
            <Btn outline onClick={() => setShowForm(false)} color="#6b7280">Cancel</Btn>
            <Btn onClick={() => setShowForm(false)}>💾 ส่งคำร้อง</Btn>
          </div>
        </Card>
      )}
      <Card>
        <div style={{ fontWeight: 600, marginBottom: 12 }}>ประวัติการแจ้งซ่อม</div>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ background: "#f9fafb" }}>
              {["วันที่แจ้ง", "วันนัดซ่อม", "สถานะ", "รายละเอียด", ""].map(h => (
                <th key={h} style={{ padding: "10px 14px", textAlign: "left", color: "#6b7280", fontWeight: 600, fontSize: 12, borderBottom: "1px solid #e5e7eb" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[{ date: "01/03/2569", scheduled: "05/03/2569", status: "Done", detail: "ปลั๊กไฟชำรุด" }, { date: "10/04/2569", scheduled: "15/04/2569", status: "Pending", detail: "ก๊อกน้ำรั่ว" }].map((m, i) => (
              <tr key={i} style={{ borderBottom: "1px solid #f3f4f6" }}>
                <td style={{ padding: "12px 14px", fontSize: 13, color: "#6b7280" }}>{m.date}</td>
                <td style={{ padding: "12px 14px", fontSize: 13, color: "#6b7280" }}>{m.scheduled}</td>
                <td style={{ padding: "12px 14px" }}><Badge text={m.status} /></td>
                <td style={{ padding: "12px 14px" }}>{m.detail}</td>
                <td style={{ padding: "12px 14px" }}>{m.status === "Pending" && <Btn outline color="#2563eb" style={{ fontSize: 12, padding: "4px 8px" }}>แก้ไข</Btn>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

export default function App() {
  const [role, setRole] = useState(null);
  const [menu, setMenu] = useState(null);

  const handleLogin = (r) => {
    setRole(r);
    setMenu(r === "admin" ? "users" : r === "resident" ? "res_home" : "home");
  };

  const handleLogout = () => { setRole(null); setMenu(null); };

  if (!role) return <Login onLogin={handleLogin} />;

  const renderContent = () => {
    switch (menu) {
      case "users": return <UserManagement />;
      case "home": return <StaffHome />;
      case "rooms": return <RoomManagement />;
      case "lease": return <Lease />;
      case "meter": return <MeterRecording />;
      case "maintenance": return <Maintenance />;
      case "billing": return <Billing />;
      case "reports": return <Reports />;
      case "res_home": return <ResidentHome />;
      case "res_billing": return <ResidentBilling />;
      case "res_maintenance": return <ResidentMaintenance />;
      default: return <Card><div style={{ fontWeight: 600, fontSize: 18, marginBottom: 16 }}>⚙️ Settings</div><div style={{ color: "#6b7280", fontSize: 14 }}>หน้านี้อยู่ระหว่างพัฒนา</div></Card>;
    }
  };

  return (
    <Shell role={role} activeMenu={menu} onMenu={setMenu} onLogout={handleLogout}>
      {renderContent()}
    </Shell>
  );
}
