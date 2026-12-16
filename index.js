const express = require("express");
const session = require("express-session");
const mysql = require("mysql2/promise");
const bcrypt = require("bcryptjs");
const multer = require("multer");
const path = require("path");

const app = express();

// Database connection pool (change user / password / host as needed)
const pool = mysql.createPool({
  host: "113.193.119.51",
  user: "fluorotechs",
  password: "#Fluoro@0508",
  database: "kpi_master",
  dateStrings: true   // keeps period_month as plain text
});

// Uploaded attachments are saved in the "uploads" folder
const upload = multer({ dest: path.join(__dirname, "uploads") });

app.use(express.json());
app.use(session({
  secret: "change-this-secret",   // change this to your own secret text
  resave: false,
  saveUninitialized: false
}));

// ---------------- Helper functions ----------------

// Stop the request if the user is not logged in
function requireLogin(req, res, next) {
  if (req.session.user) return next();

  // api calls get an error, pages go to the login page
  if (req.originalUrl.startsWith("/api/")) {
    return res.status(401).json({ error: "Please login" });
  }
  res.redirect("/login.html");
}

// Catch errors so the server does not crash
function safe(handler) {
  return async (req, res) => {
    try {
      await handler(req, res);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Server error" });
    }
  };
}

// Calculate the KPI score from numerator (n) and denominator (d)
function calcScore(type, n, d) {
  n = Number(n);
  d = Number(d);
  let score = 0;

  if (type === "PERCENTAGE")      score = d ? (n / d) * 100 : 0;
  if (type === "RATIO")           score = d ? n / d : 0;
  if (type === "PPM")             score = d ? (n / d) * 1000000 : 0;
  if (type === "COMPOSITE_ADD")   score = n * 0.5 + d * 0.5;
  if (type === "COMPOSITE_MULT")  score = n * d * 100;
  if (type === "SUBTRACT")        score = n - d;
  if (type === "COUNT")           score = n;

  return Math.round(score * 100) / 100;
}

  // Password rule: at least 8 characters with a letter, a digit and a symbol
  function passwordProblem(password) {
    if (password.length < 8)            return "Password must be at least 8 characters";
    if (!/[A-Za-z]/.test(password))     return "Password must have a letter";
    if (!/[0-9]/.test(password))        return "Password must have a digit";
    if (!/[^A-Za-z0-9]/.test(password)) return "Password must have a symbol like @ # $ %";
    return "";
  }

// ---------------- Pages ----------------

app.get("/", (req, res) => res.redirect("/login.html"));

// These pages need login (login and signup pages are open)
app.get(["/dashboard.html", "/entry.html", "/presentation.html"], requireLogin, (req, res, next) => next());

app.use(express.static("public"));

// ---------------- Signup / Login ----------------

// Department list for the signup dropdown
app.get("/api/departments", safe(async (req, res) => {
  const [rows] = await pool.query(
    "SELECT DISTINCT department FROM kpi_master ORDER BY department"
  );
  res.json(rows.map(r => r.department));
}));

app.post("/api/signup", safe(async (req, res) => {
  const { login_name, password, department } = req.body;

  if (!login_name || !password || !department) {
    return res.status(400).json({ error: "Please fill all fields" });
  }

  const problem = passwordProblem(password);
  if (problem) {
    return res.status(400).json({ error: problem });
  }

  // the department must exist in the KPI master table
  const [dept] = await pool.query(
    "SELECT 1 FROM kpi_master WHERE department = ? LIMIT 1", [department]
  );
  if (dept.length === 0) {
    return res.status(400).json({ error: "Invalid department" });
  }

  const [old] = await pool.query(
    "SELECT id FROM users WHERE login_name = ?", [login_name]
  );
  if (old.length > 0) {
    return res.status(400).json({ error: "Login name already used" });
  }

  // save the password as a hash, never as plain text
  const hash = await bcrypt.hash(password, 10);
  await pool.query(
    "INSERT INTO users (login_name, password_hash, department) VALUES (?, ?, ?)",
    [login_name, hash, department]
  );

  res.json({ ok: true });
}));

app.post("/api/login", safe(async (req, res) => {
  const { login_name, password } = req.body;

  const [rows] = await pool.query(
    "SELECT * FROM users WHERE login_name = ?", [login_name]
  );
  const user = rows[0];

  if (!user || !(await bcrypt.compare(password, user.password_hash))) {
    return res.status(401).json({ error: "Wrong login name or password" });
  }

  // remember the user on the server (department comes from here only)
  req.session.user = { login_name: user.login_name, department: user.department };
  res.json({ ok: true });
}));

app.post("/api/logout", (req, res) => {
  req.session.destroy(() => res.json({ ok: true }));
});

// Who is logged in
app.get("/api/me", requireLogin, (req, res) => {
  res.json(req.session.user);
});

// ---------------- Presentation: all departments for everyone ----------------

app.get("/api/data", requireLogin, safe(async (req, res) => {
  const [kpis] = await pool.query(
    "SELECT * FROM kpi_master ORDER BY department, kpi_id"
  );
  const [monthly] = await pool.query(
    `SELECT id, kpi_id, period_month, numerator_value,
            denominator_value, calculated_score, attachment_name
     FROM kpi_monthly_entries`
  );
  res.json({ kpis, monthly });
}));

// ---------------- Attachments: open / download the file of one monthly entry ----------------

// Only these file types are shown inside the browser, everything else is downloaded
// (this stops an uploaded .html file from running inside the portal)
const VIEW_IN_BROWSER = {
  ".pdf": "application/pdf",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp"
};

// /api/attachment/12          -> open in the browser (pdf / image) or download
// /api/attachment/12?download=1 -> always download
app.get("/api/attachment/:id", requireLogin, safe(async (req, res) => {
  const [rows] = await pool.query(
    "SELECT attachment_name, attachment_path FROM kpi_monthly_entries WHERE id = ?",
    [req.params.id]
  );
  const entry = rows[0];

  if (!entry || !entry.attachment_name || !entry.attachment_path) {
    return res.status(404).json({ error: "No attachment found" });
  }

  // the file must really be inside the uploads folder
  const uploadsDir = path.resolve(__dirname, "uploads");
  const filePath = path.resolve(__dirname, entry.attachment_path);
  if (!filePath.startsWith(uploadsDir + path.sep)) {
    return res.status(404).json({ error: "No attachment found" });
  }

  const ext = path.extname(entry.attachment_name).toLowerCase();
  const inlineType = VIEW_IN_BROWSER[ext];
  const asDownload = req.query.download === "1" || !inlineType;

  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Content-Type", inlineType || "application/octet-stream");
  res.setHeader(
    "Content-Disposition",
    (asDownload ? "attachment" : "inline") +
      "; filename*=UTF-8''" + encodeURIComponent(entry.attachment_name)
  );

  res.sendFile(filePath, err => {
    if (err && !res.headersSent) res.status(404).json({ error: "File is missing on the server" });
  });
}));

// ---------------- Data entry: only the user's own department ----------------

// Get the user's KPIs and the saved values of one month (month = 2026-01)
app.get("/api/entry", requireLogin, safe(async (req, res) => {
  const dept = req.session.user.department;
  const month = req.query.month;

  const [kpis] = await pool.query(
    "SELECT * FROM kpi_master WHERE department = ? ORDER BY kpi_id", [dept]
  );
  const [entries] = await pool.query(
    `SELECT e.* FROM kpi_monthly_entries e
     JOIN kpi_master k ON k.kpi_id = e.kpi_id
     WHERE k.department = ? AND e.period_month = ?`,
    [dept, month]
  );

  res.json({ department: dept, kpis, entries });
}));

// Save numerator, denominator and attachment of one KPI
app.post("/api/entry", requireLogin, upload.single("attachment"), safe(async (req, res) => {
  const { kpi_id, month, numerator, denominator } = req.body;

  // the KPI must belong to the logged in user's department
  const [found] = await pool.query(
    "SELECT * FROM kpi_master WHERE kpi_id = ? AND department = ?",
    [kpi_id, req.session.user.department]
  );
  if (found.length === 0) {
    return res.status(403).json({ error: "This KPI is not in your department" });
  }

  const score = calcScore(found[0].calc_type, numerator, denominator);
  const fileName = req.file ? req.file.originalname : null;
  const filePath = req.file ? req.file.path : null;

  const [old] = await pool.query(
    "SELECT id FROM kpi_monthly_entries WHERE kpi_id = ? AND period_month = ?",
    [kpi_id, month]
  );

  if (old.length > 0) {
    // update (keep the old attachment if no new file was chosen)
    await pool.query(
      `UPDATE kpi_monthly_entries
       SET numerator_value = ?, denominator_value = ?, calculated_score = ?,
           attachment_name = COALESCE(?, attachment_name),
           attachment_path = COALESCE(?, attachment_path)
       WHERE id = ?`,
      [numerator, denominator, score, fileName, filePath, old[0].id]
    );
  } else {
    await pool.query(
      `INSERT INTO kpi_monthly_entries
       (kpi_id, period_month, numerator_value, denominator_value,
        calculated_score, attachment_name, attachment_path)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [kpi_id, month, numerator, denominator, score, fileName, filePath]
    );
  }

  res.json({ ok: true, score });
}));

// Start the server
app.listen(5000, () => {
  console.log("Open http://localhost:5000");
});
