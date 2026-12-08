#!/usr/bin/env python3
"""
Triangle Agency — Multi-User Agent Dossier & GM Console Server
Zero-dependency Python 3 server (HTTP + SQLite WAL + PBKDF2 auth + Change Diff Log).
"""

import hashlib
import hmac
import http.cookies
import json
import mimetypes
import os
import re
import secrets
import sqlite3
import threading
import urllib.parse
from datetime import datetime, timedelta, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
DB_PATH = Path(os.environ.get("TA_DB_PATH", str(BASE_DIR / "data" / "triangle_agency.db")))
HOST = os.environ.get("HOST", "0.0.0.0")
PORT = int(os.environ.get("PORT", "8080"))
SECURE_COOKIE = os.environ.get("TA_SECURE_COOKIE", "").lower() in ("1", "true", "yes")
SESSION_DAYS = 30
PBKDF2_ITERS = 260000

SAFE_STATIC_FILES = {
    "index.html",
    "styles.css",
    "data.js",
    "playwall_a_e.js",
    "playwall_f_l.js",
    "playwall_m_r.js",
    "playwall_s_z.js",
    "app.js",
    "urgency_cage.jpg",
    "rolling_quick_reference.jpg",
    "manifest.webmanifest",
    "sw.js",
}

SAFE_ICON_FILES = {
    "icons/icon-192.png",
    "icons/icon-512.png",
    "icons/icon-maskable-512.png",
    "icons/apple-touch-icon.png",
}

USERNAME_RE = re.compile(r"^[a-z0-9_.-]{3,32}$")
INVITE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
DB_LOCK = threading.Lock()


def utc_now() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def get_conn() -> sqlite3.Connection:
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(str(DB_PATH), check_same_thread=False, timeout=15.0)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA journal_mode=WAL;")
    conn.execute("PRAGMA foreign_keys=ON;")
    return conn


def init_db() -> None:
    with DB_LOCK:
        conn = get_conn()
        try:
            conn.executescript(
                """
                CREATE TABLE IF NOT EXISTS users (
                    id TEXT PRIMARY KEY,
                    username TEXT UNIQUE NOT NULL,
                    display_name TEXT NOT NULL,
                    password_hash TEXT NOT NULL,
                    role TEXT NOT NULL DEFAULT 'player',
                    created_at TEXT NOT NULL
                );

                CREATE TABLE IF NOT EXISTS sessions (
                    token_hash TEXT PRIMARY KEY,
                    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                    created_at TEXT NOT NULL,
                    expires_at TEXT NOT NULL
                );

                CREATE TABLE IF NOT EXISTS games (
                    id TEXT PRIMARY KEY,
                    name TEXT NOT NULL,
                    description TEXT NOT NULL DEFAULT '',
                    invite_code TEXT UNIQUE NOT NULL,
                    gm_user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                    dashboard_json TEXT NOT NULL DEFAULT '{}',
                    created_at TEXT NOT NULL
                );

                CREATE TABLE IF NOT EXISTS characters (
                    id TEXT PRIMARY KEY,
                    owner_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
                    game_id TEXT REFERENCES games(id) ON DELETE SET NULL,
                    name TEXT NOT NULL DEFAULT '',
                    anomaly_id TEXT NOT NULL DEFAULT '',
                    reality_id TEXT NOT NULL DEFAULT '',
                    competency_id TEXT NOT NULL DEFAULT '',
                    standing TEXT NOT NULL DEFAULT 'Trainee',
                    state_json TEXT NOT NULL,
                    version INTEGER NOT NULL DEFAULT 1,
                    created_at TEXT NOT NULL,
                    updated_at TEXT NOT NULL
                );

                CREATE TABLE IF NOT EXISTS character_logs (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    game_id TEXT REFERENCES games(id) ON DELETE CASCADE,
                    character_id TEXT NOT NULL REFERENCES characters(id) ON DELETE CASCADE,
                    actor_user_id TEXT NOT NULL,
                    actor_name TEXT NOT NULL,
                    actor_role TEXT NOT NULL,
                    character_name TEXT NOT NULL,
                    category TEXT NOT NULL,
                    summary TEXT NOT NULL,
                    details_json TEXT NOT NULL DEFAULT '[]',
                    created_at TEXT NOT NULL
                );

                CREATE INDEX IF NOT EXISTS idx_chars_owner ON characters(owner_id);
                CREATE INDEX IF NOT EXISTS idx_chars_game ON characters(game_id);
                CREATE INDEX IF NOT EXISTS idx_logs_game ON character_logs(game_id, id DESC);
                CREATE INDEX IF NOT EXISTS idx_logs_char ON character_logs(character_id, id DESC);
                """
            )
            game_cols = {r["name"] for r in conn.execute("PRAGMA table_info(games)").fetchall()}
            if "dashboard_json" not in game_cols:
                conn.execute("ALTER TABLE games ADD COLUMN dashboard_json TEXT NOT NULL DEFAULT '{}'")
            conn.commit()
        finally:
            conn.close()


def hash_password(password: str) -> str:
    salt = secrets.token_bytes(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt, PBKDF2_ITERS)
    return f"pbkdf2_sha256${PBKDF2_ITERS}${salt.hex()}${digest.hex()}"


def verify_password(password: str, stored: str) -> bool:
    try:
        scheme, iter_s, salt_hex, hash_hex = stored.split("$", 3)
        if scheme != "pbkdf2_sha256":
            return False
        iters = int(iter_s)
        salt = bytes.fromhex(salt_hex)
        expected = bytes.fromhex(hash_hex)
        actual = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt, iters)
        return hmac.compare_digest(actual, expected)
    except Exception:
        return False


def hash_token(token: str) -> str:
    return hashlib.sha256(token.encode("utf-8")).hexdigest()


def generate_invite_code(conn: sqlite3.Connection) -> str:
    for _ in range(25):
        suffix = "".join(secrets.choice(INVITE_ALPHABET) for _ in range(4))
        code = f"ARC-{suffix}"
        row = conn.execute("SELECT 1 FROM games WHERE invite_code = ?", (code,)).fetchone()
        if not row:
            return code
    return "ARC-" + secrets.token_hex(3).upper()


def short_val(val, limit: int = 80) -> str:
    if val is None or val == "":
        return "—"
    s = str(val).strip()
    if len(s) > limit:
        return s[: limit - 1] + "…"
    return s


def state_label_wlb(val) -> str:
    if val == 1:
        return "Marked"
    if val == 2:
        return "Struck"
    return "Empty"


def count_qa_max(state: dict) -> int:
    """Estimate total QA Max assigned from state for roster previews."""
    choices = state.get("assessmentChoices") or []
    answered = sum(1 for c in choices if c in (0, 1))
    bonus = state.get("qaBonusMax") or {}
    extra = sum(int(v or 0) for v in bonus.values() if isinstance(v, (int, float)))
    return min(81, answered * 3 + extra)


def diff_character_states(old_s: dict, new_s: dict) -> tuple[str, str, list[dict]]:
    """Compute human-readable structured changes between old and new character state."""
    changes: list[dict] = []

    def add(cat: str, label: str, before, after):
        changes.append(
            {
                "category": cat,
                "label": label,
                "before": short_val(before),
                "after": short_val(after),
            }
        )

    # 1. Identity
    for key, label in [
        ("name", "Agent Name"),
        ("pronouns", "Pronouns"),
        ("title", "Agency Title"),
        ("standing", "Agency Standing"),
    ]:
        if (old_s.get(key) or "") != (new_s.get(key) or ""):
            add("identity", label, old_s.get(key) or "", new_s.get(key) or "")

    # 2. A.R.C. Selections & Details
    for key, label in [
        ("anomalyId", "Anomaly"),
        ("realityId", "Reality"),
        ("competencyId", "Competency"),
        ("anomalyDetail", "Anomaly Specialty"),
        ("realityDetail", "Reality Specialty"),
        ("competencyDetail", "Competency Specialty"),
    ]:
        if (old_s.get(key) or "") != (new_s.get(key) or ""):
            add("arc", label, old_s.get(key) or "", new_s.get(key) or "")

    if (old_s.get("primeDirectiveChoice") or 0) != (new_s.get("primeDirectiveChoice") or 0):
        add(
            "arc",
            "Prime Directive Option",
            f"Option #{int(old_s.get('primeDirectiveChoice') or 0) + 1}",
            f"Option #{int(new_s.get('primeDirectiveChoice') or 0) + 1}",
        )

    # 3. Quality Assurances & Counters
    old_assess = old_s.get("assessmentChoices") or [None, None, None]
    new_assess = new_s.get("assessmentChoices") or [None, None, None]
    for qi in range(3):
        ov = old_assess[qi] if qi < len(old_assess) else None
        nv = new_assess[qi] if qi < len(new_assess) else None
        if ov != nv:
            add(
                "qa",
                f"Self-Assessment Q{qi + 1}",
                "Unanswered" if ov is None else f"Choice {ov + 1}",
                "Unanswered" if nv is None else f"Choice {nv + 1}",
            )

    old_spent = old_s.get("qaSpent") or {}
    new_spent = new_s.get("qaSpent") or {}
    old_max = old_s.get("qaBonusMax") or {}
    new_max = new_s.get("qaBonusMax") or {}
    for q in sorted(set(old_spent.keys()) | set(new_spent.keys()) | set(old_max.keys()) | set(new_max.keys())):
        osv = int(old_spent.get(q, 0) or 0)
        nsv = int(new_spent.get(q, 0) or 0)
        if osv != nsv:
            add("qa", f"{q} QA Spent", osv, nsv)
        omv = int(old_max.get(q, 0) or 0)
        nmv = int(new_max.get(q, 0) or 0)
        if omv != nmv:
            add("qa", f"{q} Bonus Max", f"{omv:+d}", f"{nmv:+d}")

    for key, label in [
        ("commendations", "Commendations"),
        ("demerits", "Demerits"),
        ("burnout", "Additional Burnout"),
    ]:
        ov = int(old_s.get(key, 0) or 0)
        nv = int(new_s.get(key, 0) or 0)
        if ov != nv:
            add("qa", label, ov, nv)

    old_sanc = old_s.get("sanctionedDone") or []
    new_sanc = new_s.get("sanctionedDone") or []
    for i in range(max(len(old_sanc), len(new_sanc))):
        ov = bool(old_sanc[i]) if i < len(old_sanc) else False
        nv = bool(new_sanc[i]) if i < len(new_sanc) else False
        if ov != nv:
            add("qa", f"Sanctioned Behavior #{i + 1}", "Done" if ov else "Not Done", "Done" if nv else "Not Done")

    old_rt = old_s.get("realityTrackMarks") or []
    new_rt = new_s.get("realityTrackMarks") or []
    if old_rt != new_rt:
        add("qa", "Reality Track Boxes", sum(1 for x in old_rt if x), sum(1 for x in new_rt if x))
    if bool(old_s.get("realityFractured")) != bool(new_s.get("realityFractured")):
        add("qa", "Reality (X) Threshold", bool(old_s.get("realityFractured")), bool(new_s.get("realityFractured")))

    # 4. Work/Life Balance & Playwall
    for key, label in [("mvp", "MVP Count"), ("probation", "Probation Count")]:
        ov = int(old_s.get(key, 0) or 0)
        nv = int(new_s.get(key, 0) or 0)
        if ov != nv:
            add("wlb", label, ov, nv)

    old_wlb = old_s.get("wlb") or {}
    new_wlb = new_s.get("wlb") or {}
    for track_key, track_label in [
        ("competency", "Competency WLB"),
        ("reality", "Reality WLB"),
        ("anomaly", "Anomaly WLB"),
    ]:
        ot = old_wlb.get(track_key) or []
        nt = new_wlb.get(track_key) or []
        for idx in range(max(len(ot), len(nt))):
            ov = ot[idx] if idx < len(ot) else 0
            nv = nt[idx] if idx < len(nt) else 0
            if ov != nv:
                add("wlb", f"{track_label} #{idx + 1}", state_label_wlb(ov), state_label_wlb(nv))

    old_docs = set(old_s.get("manualUnlockedDocs") or [])
    new_docs = set(new_s.get("manualUnlockedDocs") or [])
    for code in sorted(new_docs - old_docs):
        add("playwall", f"Playwalled Doc {code}", "Locked", "Unlocked")
    for code in sorted(old_docs - new_docs):
        add("playwall", f"Playwalled Doc {code}", "Unlocked", "Locked")

    old_pts = old_s.get("playwallTrackState") or {}
    new_pts = new_s.get("playwallTrackState") or {}
    for code in sorted(set(old_pts.keys()) | set(new_pts.keys())):
        if old_pts.get(code) != new_pts.get(code):
            oc = sum(1 for x in (old_pts.get(code) or []) if x)
            nc = sum(1 for x in (new_pts.get(code) or []) if x)
            add("playwall", f"Playwall Track {code}", f"{oc} checked", f"{nc} checked")

    if (old_s.get("playwallWidgets") or {}) != (new_s.get("playwallWidgets") or {}):
        old_w = old_s.get("playwallWidgets") or {}
        new_w = new_s.get("playwallWidgets") or {}
        for k in sorted(set(old_w.keys()) | set(new_w.keys())):
            if old_w.get(k) != new_w.get(k):
                add("playwall", f"Playwall Control ({k})", "Updated", "Updated")

    # 5. Abilities
    old_cas = old_s.get("coreAbilityState") or []
    new_cas = new_s.get("coreAbilityState") or []
    for i in range(max(len(old_cas), len(new_cas))):
        oa = old_cas[i] if i < len(old_cas) else {}
        na = new_cas[i] if i < len(new_cas) else {}
        if bool(oa.get("practiced")) != bool(na.get("practiced")):
            add("abilities", f"Core Ability #{i + 1} Practiced", bool(oa.get("practiced")), bool(na.get("practiced")))
        for tk in ("track0", "track1"):
            otk = oa.get(tk) or []
            ntk = na.get(tk) or []
            if otk != ntk:
                qnum = 1 if tk == "track0" else 2
                add("abilities", f"Core Ability #{i + 1} Be Known Q{qnum}", sum(1 for x in otk if x), sum(1 for x in ntk if x))

    old_xa = old_s.get("extraAbilities") or []
    new_xa = new_s.get("extraAbilities") or []
    if old_xa != new_xa:
        add("abilities", "Custom Abilities", f"{len(old_xa)} item(s)", f"{len(new_xa)} item(s)")

    if (old_s.get("playwallAbilityState") or {}) != (new_s.get("playwallAbilityState") or {}):
        add("abilities", "Playwalled Ability Progress", "Previous", "Updated")

    # 6. Relationships & Tethers
    if old_s.get("closestRelIndex") != new_s.get("closestRelIndex"):
        oc = old_s.get("closestRelIndex")
        nc = new_s.get("closestRelIndex")
        add(
            "relationships",
            "Closest Relationship",
            "None" if oc is None else f"Anchor #{int(oc) + 1}",
            "None" if nc is None else f"Anchor #{int(nc) + 1}",
        )

    old_rels = old_s.get("relationships") or []
    new_rels = new_s.get("relationships") or []
    if len(old_rels) != len(new_rels):
        add("relationships", "Relationship Cards", len(old_rels), len(new_rels))
    for i in range(min(len(old_rels), len(new_rels))):
        orl = old_rels[i]
        nrl = new_rels[i]
        rname = (nrl.get("name") or orl.get("name") or f"Relationship #{i + 1}").strip()
        if (orl.get("name") or "") != (nrl.get("name") or ""):
            add("relationships", f"Relationship #{i + 1} Name", orl.get("name") or "", nrl.get("name") or "")
        if int(orl.get("connection", 0) or 0) != int(nrl.get("connection", 0) or 0):
            add("relationships", f"{rname} Connection", int(orl.get("connection", 0) or 0), int(nrl.get("connection", 0) or 0))
        if (orl.get("bonusId") or orl.get("bonus") or "") != (nrl.get("bonusId") or nrl.get("bonus") or ""):
            add("relationships", f"{rname} Bonus", orl.get("bonusId") or orl.get("bonus") or "", nrl.get("bonusId") or nrl.get("bonus") or "")
        if bool(orl.get("active")) != bool(nrl.get("active")):
            add("relationships", f"{rname} Bonus Active", bool(orl.get("active")), bool(nrl.get("active")))
        if bool(orl.get("lost")) != bool(nrl.get("lost")):
            add("relationships", f"{rname} Lost", bool(orl.get("lost")), bool(nrl.get("lost")))

    if (old_s.get("tethers") or []) != (new_s.get("tethers") or []):
        add("relationships", "Tethers", len(old_s.get("tethers") or []), len(new_s.get("tethers") or []))

    # 7. Requisitions & Custom Tracks
    old_reqs = old_s.get("requisitions") or []
    new_reqs = new_s.get("requisitions") or []
    if old_reqs != new_reqs:
        changed_reqs = []
        for i in range(max(len(old_reqs), len(new_reqs))):
            oq = old_reqs[i] if i < len(old_reqs) else {}
            nq = new_reqs[i] if i < len(new_reqs) else {}
            if oq != nq:
                changed_reqs.append(nq.get("name") or oq.get("name") or f"Slot #{i + 1}")
        add("requisitions", "Requisitions", f"{len(old_reqs)} slot(s)", ", ".join(changed_reqs[:3]) or f"{len(new_reqs)} slot(s)")

    if (old_s.get("customTracks") or []) != (new_s.get("customTracks") or []):
        add("requisitions", "Custom Tracks", "Previous", "Updated")
    if (old_s.get("customTallies") or []) != (new_s.get("customTallies") or []):
        add("requisitions", "Custom Tallies", "Previous", "Updated")

    # 8. Onboarding & Notes
    for key, label in [
        ("notes", "Mission Notes"),
        ("deptWork", "Department Work"),
        ("emergencyContact", "Emergency Contact"),
        ("emergencyRel", "Emergency Relationship"),
        ("salary", "Annual Salary"),
    ]:
        if (old_s.get(key) or "") != (new_s.get(key) or ""):
            add("notes", label, "Previous text" if old_s.get(key) else "Empty", short_val(new_s.get(key), 60))

    if (old_s.get("realityOnboardingAnswers") or []) != (new_s.get("realityOnboardingAnswers") or []) or (
        old_s.get("generalOnboardingAnswers") or []
    ) != (new_s.get("generalOnboardingAnswers") or []):
        add("notes", "Onboarding Questionnaire", "Previous", "Updated")

    if not changes:
        return "", "", []

    # Build concise headline summary (max 3 highlights)
    primary_cat = changes[0]["category"]
    snippets = []
    for c in changes[:3]:
        snippets.append(f"{c['label']}: {c['before']} -> {c['after']}")
    if len(changes) > 3:
        snippets.append(f"+{len(changes) - 3} more")
    return primary_cat, " · ".join(snippets), changes


def serialize_user(row: sqlite3.Row) -> dict:
    return {
        "id": row["id"],
        "username": row["username"],
        "displayName": row["display_name"],
        "role": row["role"],
        "createdAt": row["created_at"],
    }


def serialize_character_summary(row: sqlite3.Row) -> dict:
    try:
        st = json.loads(row["state_json"])
    except Exception:
        st = {}
    rels = st.get("relationships") or []
    net_count = sum(1 for r in rels if int(r.get("connection", 0) or 0) >= 9)
    wlb = st.get("wlb") or {}
    wlb_marked = sum(
        sum(1 for b in (wlb.get(k) or []) if b == 1)
        for k in ("competency", "reality", "anomaly")
    )
    return {
        "id": row["id"],
        "ownerId": row["owner_id"],
        "ownerName": row["owner_name"] if "owner_name" in row.keys() else "",
        "gameId": row["game_id"],
        "gameName": row["game_name"] if "game_name" in row.keys() else None,
        "gameInviteCode": row["game_invite_code"] if "game_invite_code" in row.keys() else None,
        "name": row["name"] or st.get("name") or "Unnamed Agent",
        "anomalyId": row["anomaly_id"],
        "realityId": row["reality_id"],
        "competencyId": row["competency_id"],
        "standing": row["standing"] or st.get("standing") or "Trainee",
        "commendations": int(st.get("commendations", 0) or 0),
        "demerits": int(st.get("demerits", 0) or 0),
        "burnout": int(st.get("burnout", 0) or 0),
        "qaMaxTotal": count_qa_max(st),
        "networkedCount": net_count,
        "wlbMarkedTotal": wlb_marked,
        "version": row["version"],
        "createdAt": row["created_at"],
        "updatedAt": row["updated_at"],
    }


class AppHandler(BaseHTTPRequestHandler):
    server_version = "TriangleAgencyOS/1.0"

    def log_message(self, fmt, *args):
        # Clean concise stdout logging
        print(f"[{utc_now()}] {self.address_string()} - {fmt % args}", flush=True)

    def send_json(self, status: int, payload: dict, extra_headers: list[tuple[str, str]] | None = None):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        if extra_headers:
            for k, v in extra_headers:
                self.send_header(k, v)
        self.end_headers()
        self.wfile.write(body)

    def read_json_body(self) -> dict | None:
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            return None
        if length < 0 or length > 2 * 1024 * 1024:
            return None
        raw = self.rfile.read(length) if length > 0 else b"{}"
        try:
            data = json.loads(raw.decode("utf-8"))
            return data if isinstance(data, dict) else None
        except Exception:
            return None

    def get_session_token(self) -> str | None:
        raw_cookie = self.headers.get("Cookie", "")
        if not raw_cookie:
            return None
        c = http.cookies.SimpleCookie()
        try:
            c.load(raw_cookie)
        except Exception:
            return None
        if "ta_session" not in c:
            return None
        return c["ta_session"].value

    def get_current_user(self, conn: sqlite3.Connection) -> sqlite3.Row | None:
        tok = self.get_session_token()
        if not tok:
            return None
        th = hash_token(tok)
        row = conn.execute(
            """
            SELECT u.*
            FROM sessions s
            JOIN users u ON u.id = s.user_id
            WHERE s.token_hash = ? AND s.expires_at > ?
            """,
            (th, utc_now()),
        ).fetchone()
        return row

    def build_session_cookie(self, token: str, max_age: int) -> str:
        parts = [
            f"ta_session={token}",
            "HttpOnly",
            "Path=/",
            f"Max-Age={max_age}",
            "SameSite=Lax",
        ]
        if SECURE_COOKIE:
            parts.append("Secure")
        return "; ".join(parts)

    def create_session_for_user(self, conn: sqlite3.Connection, user_id: str) -> str:
        tok = secrets.token_urlsafe(32)
        exp = (datetime.now(timezone.utc) + timedelta(days=SESSION_DAYS)).strftime("%Y-%m-%dT%H:%M:%SZ")
        conn.execute(
            "INSERT INTO sessions (token_hash, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)",
            (hash_token(tok), user_id, utc_now(), exp),
        )
        return tok

    # ----------------------------------------------------------------------
    # HTTP METHOD ROUTERS
    # ----------------------------------------------------------------------
    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path
        if path.startswith("/api/"):
            self.handle_api_get(path, urllib.parse.parse_qs(parsed.query))
        else:
            self.serve_static(path)

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path.startswith("/api/"):
            self.handle_api_post(parsed.path)
        else:
            self.send_json(405, {"error": "Method not allowed"})

    def do_PUT(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path.startswith("/api/"):
            self.handle_api_put(parsed.path)
        else:
            self.send_json(405, {"error": "Method not allowed"})

    def do_DELETE(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path.startswith("/api/"):
            self.handle_api_delete(parsed.path)
        else:
            self.send_json(405, {"error": "Method not allowed"})

    # ----------------------------------------------------------------------
    # STATIC FILE SERVING (STRICT ALLOWLIST)
    # ----------------------------------------------------------------------
    def serve_static(self, path: str):
        rel = path.lstrip("/")
        if rel == "":
            rel = "index.html"
        if rel not in SAFE_STATIC_FILES and rel not in SAFE_ICON_FILES:
            self.send_error(404, "Not found")
            return
        target = (BASE_DIR / rel).resolve()
        if not target.exists() or not target.is_file():
            self.send_error(404, "Not found")
            return
        data = target.read_bytes()
        if rel.endswith(".webmanifest"):
            ctype = "application/manifest+json; charset=utf-8"
        elif rel.endswith(".js"):
            ctype = "application/javascript; charset=utf-8"
        elif rel.endswith(".css"):
            ctype = "text/css; charset=utf-8"
        elif rel.endswith(".html"):
            ctype = "text/html; charset=utf-8"
        else:
            guessed, _ = mimetypes.guess_type(str(target))
            ctype = guessed or "application/octet-stream"

        self.send_response(200)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(data)))
        if rel == "sw.js":
            self.send_header("Cache-Control", "no-cache")
            self.send_header("Service-Worker-Allowed", "/")
        elif rel.endswith((".html", ".js", ".css")):
            self.send_header("Cache-Control", "no-cache")
        else:
            self.send_header("Cache-Control", "public, max-age=300")
        self.end_headers()
        self.wfile.write(data)

    # ----------------------------------------------------------------------
    # API: GET
    # ----------------------------------------------------------------------
    def handle_api_get(self, path: str, query: dict):
        if path == "/api/health":
            self.send_json(200, {"ok": True, "time": utc_now()})
            return

        with DB_LOCK:
            conn = get_conn()
            try:
                user = self.get_current_user(conn)
                if not user:
                    self.send_json(401, {"error": "Authentication required"})
                    return

                if path == "/api/auth/me":
                    self.send_json(200, {"user": serialize_user(user)})
                    return

                if path == "/api/characters":
                    rows = conn.execute(
                        """
                        SELECT c.*, u.display_name AS owner_name, g.name AS game_name, g.invite_code AS game_invite_code
                        FROM characters c
                        JOIN users u ON u.id = c.owner_id
                        LEFT JOIN games g ON g.id = c.game_id
                        WHERE c.owner_id = ?
                        ORDER BY c.updated_at DESC
                        """,
                        (user["id"],),
                    ).fetchall()
                    self.send_json(200, {"characters": [serialize_character_summary(r) for r in rows]})
                    return

                m_char = re.fullmatch(r"/api/characters/([A-Za-z0-9_-]+)", path)
                if m_char:
                    cid = m_char.group(1)
                    row = conn.execute(
                        """
                        SELECT c.*, u.display_name AS owner_name, g.name AS game_name, g.invite_code AS game_invite_code, g.gm_user_id
                        FROM characters c
                        JOIN users u ON u.id = c.owner_id
                        LEFT JOIN games g ON g.id = c.game_id
                        WHERE c.id = ?
                        """,
                        (cid,),
                    ).fetchone()
                    if not row:
                        self.send_json(404, {"error": "Character not found"})
                        return
                    is_owner = row["owner_id"] == user["id"]
                    is_gm_of = bool(row["gm_user_id"] and row["gm_user_id"] == user["id"])
                    if not is_owner and not is_gm_of:
                        self.send_json(403, {"error": "Access denied"})
                        return
                    out = serialize_character_summary(row)
                    out["state"] = json.loads(row["state_json"])
                    self.send_json(
                        200,
                        {
                            "character": out,
                            "isOwner": is_owner,
                            "isGmOfCharacter": is_gm_of,
                            "canEdit": is_owner or is_gm_of,
                        },
                    )
                    return

                if path == "/api/games":
                    rows = conn.execute(
                        """
                        SELECT DISTINCT g.*, u.display_name AS gm_name,
                          (SELECT COUNT(*) FROM characters c WHERE c.game_id = g.id) AS character_count
                        FROM games g
                        JOIN users u ON u.id = g.gm_user_id
                        LEFT JOIN characters mc ON mc.game_id = g.id AND mc.owner_id = ?
                        WHERE g.gm_user_id = ? OR mc.id IS NOT NULL
                        ORDER BY g.created_at DESC
                        """,
                        (user["id"], user["id"]),
                    ).fetchall()
                    games = []
                    for r in rows:
                        is_gm = r["gm_user_id"] == user["id"]
                        mission_count = None
                        branch_le = None
                        if is_gm:
                            try:
                                dash = json.loads(r["dashboard_json"] or "{}")
                            except Exception:
                                dash = {}
                            missions_raw = dash.get("missions") if isinstance(dash, dict) else None
                            mission_count = len(missions_raw) if isinstance(missions_raw, list) and len(missions_raw) > 0 else 1
                            try:
                                branch_le = max(0, int((dash.get("branchLooseEnds", 0) if isinstance(dash, dict) else 0) or 0))
                            except Exception:
                                branch_le = 0
                        games.append(
                            {
                                "id": r["id"],
                                "name": r["name"],
                                "description": r["description"],
                                "inviteCode": r["invite_code"] if is_gm else None,
                                "gmUserId": r["gm_user_id"],
                                "gmName": r["gm_name"],
                                "isGm": is_gm,
                                "characterCount": r["character_count"],
                                "missionCount": mission_count,
                                "branchLooseEnds": branch_le,
                                "createdAt": r["created_at"],
                            }
                        )
                    self.send_json(200, {"games": games})
                    return

                m_game = re.fullmatch(r"/api/games/([A-Za-z0-9_-]+)", path)
                if m_game:
                    gid = m_game.group(1)
                    game_row = conn.execute(
                        """
                        SELECT g.*, u.display_name AS gm_name
                        FROM games g
                        JOIN users u ON u.id = g.gm_user_id
                        WHERE g.id = ?
                        """,
                        (gid,),
                    ).fetchone()
                    if not game_row:
                        self.send_json(404, {"error": "Game not found"})
                        return
                    is_gm = game_row["gm_user_id"] == user["id"]
                    member_check = conn.execute(
                        "SELECT 1 FROM characters WHERE game_id = ? AND owner_id = ?",
                        (gid, user["id"]),
                    ).fetchone()
                    if not is_gm and not member_check:
                        self.send_json(403, {"error": "Access denied"})
                        return

                    roster_rows = conn.execute(
                        """
                        SELECT c.*, u.display_name AS owner_name, g.name AS game_name, g.invite_code AS game_invite_code
                        FROM characters c
                        JOIN users u ON u.id = c.owner_id
                        LEFT JOIN games g ON g.id = c.game_id
                        WHERE c.game_id = ?
                        ORDER BY c.updated_at DESC
                        """,
                        (gid,),
                    ).fetchall()
                    roster = [serialize_character_summary(r) for r in roster_rows]

                    logs = []
                    dashboard = {}
                    if is_gm:
                        try:
                            dashboard = json.loads(game_row["dashboard_json"] or "{}")
                        except Exception:
                            dashboard = {}
                        after_id = 0
                        if "after_id" in query and query["after_id"]:
                            try:
                                after_id = int(query["after_id"][0])
                            except ValueError:
                                after_id = 0
                        log_rows = conn.execute(
                            """
                            SELECT l.*
                            FROM character_logs l
                            WHERE (l.game_id = ? OR l.character_id IN (SELECT id FROM characters WHERE game_id = ?))
                              AND l.id > ?
                            ORDER BY l.id DESC
                            LIMIT 150
                            """,
                            (gid, gid, after_id),
                        ).fetchall()
                        for lr in log_rows:
                            try:
                                details = json.loads(lr["details_json"])
                            except Exception:
                                details = []
                            logs.append(
                                {
                                    "id": lr["id"],
                                    "characterId": lr["character_id"],
                                    "characterName": lr["character_name"],
                                    "actorUserId": lr["actor_user_id"],
                                    "actorName": lr["actor_name"],
                                    "actorRole": lr["actor_role"],
                                    "category": lr["category"],
                                    "summary": lr["summary"],
                                    "details": details,
                                    "createdAt": lr["created_at"],
                                }
                            )

                    self.send_json(
                        200,
                        {
                            "game": {
                                "id": game_row["id"],
                                "name": game_row["name"],
                                "description": game_row["description"],
                                "inviteCode": game_row["invite_code"] if is_gm else None,
                                "gmUserId": game_row["gm_user_id"],
                                "gmName": game_row["gm_name"],
                                "isGm": is_gm,
                                "createdAt": game_row["created_at"],
                            },
                            "roster": roster,
                            "logs": logs,
                            "dashboard": dashboard,
                        },
                    )
                    return

                self.send_json(404, {"error": "API endpoint not found"})
            finally:
                conn.close()

    # ----------------------------------------------------------------------
    # API: POST
    # ----------------------------------------------------------------------
    def handle_api_post(self, path: str):
        body = self.read_json_body()
        if body is None:
            self.send_json(400, {"error": "Invalid JSON body"})
            return

        with DB_LOCK:
            conn = get_conn()
            try:
                # Public auth endpoints
                if path == "/api/auth/register":
                    username = str(body.get("username", "")).strip().lower()
                    display_name = str(body.get("displayName", "")).strip() or username
                    password = str(body.get("password", ""))
                    role = str(body.get("role", "player")).strip().lower()
                    if role not in ("player", "gm"):
                        role = "player"
                    if not USERNAME_RE.match(username):
                        self.send_json(400, {"error": "Username must be 3–32 chars (letters, numbers, _, ., -)."})
                        return
                    if len(password) < 6:
                        self.send_json(400, {"error": "Password must be at least 6 characters."})
                        return
                    exists = conn.execute("SELECT 1 FROM users WHERE username = ?", (username,)).fetchone()
                    if exists:
                        self.send_json(409, {"error": "That username is already registered."})
                        return
                    uid = "usr_" + secrets.token_hex(8)
                    now = utc_now()
                    conn.execute(
                        "INSERT INTO users (id, username, display_name, password_hash, role, created_at) VALUES (?, ?, ?, ?, ?, ?)",
                        (uid, username, display_name[:48], hash_password(password), role, now),
                    )
                    tok = self.create_session_for_user(conn, uid)
                    conn.commit()
                    user_row = conn.execute("SELECT * FROM users WHERE id = ?", (uid,)).fetchone()
                    cookie = self.build_session_cookie(tok, SESSION_DAYS * 86400)
                    self.send_json(201, {"user": serialize_user(user_row)}, [("Set-Cookie", cookie)])
                    return

                if path == "/api/auth/login":
                    username = str(body.get("username", "")).strip().lower()
                    password = str(body.get("password", ""))
                    user_row = conn.execute("SELECT * FROM users WHERE username = ?", (username,)).fetchone()
                    if not user_row or not verify_password(password, user_row["password_hash"]):
                        self.send_json(401, {"error": "Invalid username or password."})
                        return
                    tok = self.create_session_for_user(conn, user_row["id"])
                    conn.commit()
                    cookie = self.build_session_cookie(tok, SESSION_DAYS * 86400)
                    self.send_json(200, {"user": serialize_user(user_row)}, [("Set-Cookie", cookie)])
                    return

                if path == "/api/auth/logout":
                    tok = self.get_session_token()
                    if tok:
                        conn.execute("DELETE FROM sessions WHERE token_hash = ?", (hash_token(tok),))
                        conn.commit()
                    cookie = self.build_session_cookie("", 0)
                    self.send_json(200, {"ok": True}, [("Set-Cookie", cookie)])
                    return

                # Authenticated endpoints below
                user = self.get_current_user(conn)
                if not user:
                    self.send_json(401, {"error": "Authentication required"})
                    return

                if path == "/api/characters":
                    if user["role"] != "player":
                        self.send_json(403, {"error": "Only Player accounts can create character sheets."})
                        return
                    st = body.get("state")
                    if not isinstance(st, dict):
                        self.send_json(400, {"error": "Character state object is required"})
                        return
                    cid = "chr_" + secrets.token_hex(8)
                    now = utc_now()
                    cname = str(body.get("name") or st.get("name") or "New Agent").strip() or "New Agent"
                    st["name"] = str(st.get("name") or "")
                    conn.execute(
                        """
                        INSERT INTO characters
                        (id, owner_id, game_id, name, anomaly_id, reality_id, competency_id, standing, state_json, version, created_at, updated_at)
                        VALUES (?, ?, NULL, ?, ?, ?, ?, ?, ?, 1, ?, ?)
                        """,
                        (
                            cid,
                            user["id"],
                            cname[:64],
                            str(st.get("anomalyId") or ""),
                            str(st.get("realityId") or ""),
                            str(st.get("competencyId") or ""),
                            str(st.get("standing") or "Trainee")[:48],
                            json.dumps(st),
                            now,
                            now,
                        ),
                    )
                    conn.commit()
                    row = conn.execute(
                        """
                        SELECT c.*, u.display_name AS owner_name, g.name AS game_name, g.invite_code AS game_invite_code
                        FROM characters c
                        JOIN users u ON u.id = c.owner_id
                        LEFT JOIN games g ON g.id = c.game_id
                        WHERE c.id = ?
                        """,
                        (cid,),
                    ).fetchone()
                    out = serialize_character_summary(row)
                    out["state"] = st
                    self.send_json(201, {"character": out})
                    return

                m_cgame = re.fullmatch(r"/api/characters/([A-Za-z0-9_-]+)/game", path)
                if m_cgame:
                    cid = m_cgame.group(1)
                    char_row = conn.execute("SELECT * FROM characters WHERE id = ?", (cid,)).fetchone()
                    if not char_row:
                        self.send_json(404, {"error": "Character not found"})
                        return
                    is_owner = char_row["owner_id"] == user["id"]
                    now = utc_now()

                    if body.get("leave"):
                        old_gid = char_row["game_id"]
                        old_game = conn.execute("SELECT * FROM games WHERE id = ?", (old_gid,)).fetchone() if old_gid else None
                        is_gm_old = bool(old_game and old_game["gm_user_id"] == user["id"])
                        if not is_owner and not is_gm_old:
                            self.send_json(403, {"error": "Only the owner or that game's GM can remove this character."})
                            return
                        conn.execute("UPDATE characters SET game_id = NULL, updated_at = ? WHERE id = ?", (now, cid))
                        if old_gid:
                            conn.execute(
                                """
                                INSERT INTO character_logs
                                (game_id, character_id, actor_user_id, actor_name, actor_role, character_name, category, summary, details_json, created_at)
                                VALUES (?, ?, ?, ?, ?, ?, 'game', ?, '[]', ?)
                                """,
                                (
                                    old_gid,
                                    cid,
                                    user["id"],
                                    user["display_name"],
                                    user["role"],
                                    char_row["name"] or "Unnamed Agent",
                                    f"Removed from game '{old_game['name'] if old_game else ''}'",
                                    now,
                                ),
                            )
                        conn.commit()
                        self.send_json(200, {"ok": True, "gameId": None})
                        return

                    if user["role"] != "player" or not is_owner:
                        self.send_json(403, {"error": "Only the character's Player owner can join a game using a game code."})
                        return

                    code = str(body.get("inviteCode") or "").strip().upper()
                    if not code:
                        self.send_json(400, {"error": "Provide a valid game invite code."})
                        return
                    target_game = conn.execute("SELECT * FROM games WHERE invite_code = ?", (code,)).fetchone()
                    if not target_game:
                        self.send_json(404, {"error": "Game invite code not found."})
                        return

                    conn.execute("UPDATE characters SET game_id = ?, updated_at = ? WHERE id = ?", (target_game["id"], now, cid))
                    conn.execute(
                        """
                        INSERT INTO character_logs
                        (game_id, character_id, actor_user_id, actor_name, actor_role, character_name, category, summary, details_json, created_at)
                        VALUES (?, ?, ?, ?, ?, ?, 'game', ?, '[]', ?)
                        """,
                        (
                            target_game["id"],
                            cid,
                            user["id"],
                            user["display_name"],
                            user["role"],
                            char_row["name"] or "Unnamed Agent",
                            f"Joined game '{target_game['name']}'",
                            now,
                        ),
                    )
                    conn.commit()
                    self.send_json(
                        200,
                        {
                            "ok": True,
                            "game": {
                                "id": target_game["id"],
                                "name": target_game["name"],
                            },
                        },
                    )
                    return

                m_ginvite = re.fullmatch(r"/api/games/([A-Za-z0-9_-]+)/invite-code", path)
                if m_ginvite:
                    gid = m_ginvite.group(1)
                    if user["role"] != "gm":
                        self.send_json(403, {"error": "Only GM accounts can generate game codes."})
                        return
                    game_row = conn.execute("SELECT * FROM games WHERE id = ?", (gid,)).fetchone()
                    if not game_row:
                        self.send_json(404, {"error": "Game not found."})
                        return
                    if game_row["gm_user_id"] != user["id"]:
                        self.send_json(403, {"error": "Access denied."})
                        return
                    new_code = generate_invite_code(conn)
                    conn.execute("UPDATE games SET invite_code = ? WHERE id = ?", (new_code, gid))
                    conn.commit()
                    self.send_json(200, {"inviteCode": new_code})
                    return

                if path == "/api/games":
                    if user["role"] != "gm":
                        self.send_json(403, {"error": "GM account required to create games."})
                        return
                    gname = str(body.get("name", "")).strip()
                    gdesc = str(body.get("description", "")).strip()
                    if not gname:
                        self.send_json(400, {"error": "Game name is required."})
                        return
                    gid = "gam_" + secrets.token_hex(8)
                    code = generate_invite_code(conn)
                    now = utc_now()
                    conn.execute(
                        "INSERT INTO games (id, name, description, invite_code, gm_user_id, dashboard_json, created_at) VALUES (?, ?, ?, ?, ?, '{}', ?)",
                        (gid, gname[:80], gdesc[:280], code, user["id"], now),
                    )
                    conn.commit()
                    self.send_json(
                        201,
                        {
                            "game": {
                                "id": gid,
                                "name": gname[:80],
                                "description": gdesc[:280],
                                "inviteCode": code,
                                "gmUserId": user["id"],
                                "gmName": user["display_name"],
                                "isGm": True,
                                "characterCount": 0,
                                "createdAt": now,
                            }
                        },
                    )
                    return

                self.send_json(404, {"error": "API endpoint not found"})
            finally:
                conn.close()

    # ----------------------------------------------------------------------
    # API: PUT
    # ----------------------------------------------------------------------
    def handle_api_put(self, path: str):
        body = self.read_json_body()
        if body is None:
            self.send_json(400, {"error": "Invalid JSON body"})
            return

        with DB_LOCK:
            conn = get_conn()
            try:
                user = self.get_current_user(conn)
                if not user:
                    self.send_json(401, {"error": "Authentication required"})
                    return

                m_char = re.fullmatch(r"/api/characters/([A-Za-z0-9_-]+)", path)
                if m_char:
                    cid = m_char.group(1)
                    row = conn.execute(
                        """
                        SELECT c.*, g.gm_user_id
                        FROM characters c
                        LEFT JOIN games g ON g.id = c.game_id
                        WHERE c.id = ?
                        """,
                        (cid,),
                    ).fetchone()
                    if not row:
                        self.send_json(404, {"error": "Character not found"})
                        return
                    is_owner = row["owner_id"] == user["id"]
                    is_gm_of = bool(row["gm_user_id"] and row["gm_user_id"] == user["id"])
                    if not is_owner and not is_gm_of:
                        self.send_json(403, {"error": "Access denied"})
                        return

                    new_state = body.get("state")
                    if not isinstance(new_state, dict):
                        self.send_json(400, {"error": "state object is required"})
                        return
                    old_state = json.loads(row["state_json"])
                    primary_cat, summary, details = diff_character_states(old_state, new_state)

                    now = utc_now()
                    char_name = str(new_state.get("name") or "").strip() or "Unnamed Agent"
                    conn.execute(
                        """
                        UPDATE characters
                        SET name = ?, anomaly_id = ?, reality_id = ?, competency_id = ?, standing = ?,
                            state_json = ?, version = version + 1, updated_at = ?
                        WHERE id = ?
                        """,
                        (
                            char_name[:64],
                            str(new_state.get("anomalyId") or ""),
                            str(new_state.get("realityId") or ""),
                            str(new_state.get("competencyId") or ""),
                            str(new_state.get("standing") or "Trainee")[:48],
                            json.dumps(new_state),
                            now,
                            cid,
                        ),
                    )
                    if details:
                        conn.execute(
                            """
                            INSERT INTO character_logs
                            (game_id, character_id, actor_user_id, actor_name, actor_role, character_name, category, summary, details_json, created_at)
                            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                            """,
                            (
                                row["game_id"],
                                cid,
                                user["id"],
                                user["display_name"],
                                "gm" if is_gm_of and not is_owner else "player",
                                char_name[:64],
                                primary_cat or "sheet",
                                summary,
                                json.dumps(details),
                                now,
                            ),
                        )
                    conn.commit()
                    updated = conn.execute(
                        """
                        SELECT c.*, u.display_name AS owner_name, g.name AS game_name, g.invite_code AS game_invite_code
                        FROM characters c
                        JOIN users u ON u.id = c.owner_id
                        LEFT JOIN games g ON g.id = c.game_id
                        WHERE c.id = ?
                        """,
                        (cid,),
                    ).fetchone()
                    out = serialize_character_summary(updated)
                    out["state"] = new_state
                    self.send_json(200, {"character": out, "logged": bool(details)})
                    return

                m_gdash = re.fullmatch(r"/api/games/([A-Za-z0-9_-]+)/dashboard", path)
                if m_gdash:
                    gid = m_gdash.group(1)
                    if user["role"] != "gm":
                        self.send_json(403, {"error": "Only GM accounts can update the GM dashboard."})
                        return
                    game_row = conn.execute("SELECT * FROM games WHERE id = ?", (gid,)).fetchone()
                    if not game_row:
                        self.send_json(404, {"error": "Game not found"})
                        return
                    if game_row["gm_user_id"] != user["id"]:
                        self.send_json(403, {"error": "Access denied"})
                        return
                    dash = body.get("dashboard")
                    if not isinstance(dash, dict):
                        self.send_json(400, {"error": "dashboard object is required"})
                        return
                    conn.execute("UPDATE games SET dashboard_json = ? WHERE id = ?", (json.dumps(dash), gid))
                    conn.commit()
                    self.send_json(200, {"ok": True, "dashboard": dash})
                    return

                self.send_json(404, {"error": "API endpoint not found"})
            finally:
                conn.close()

    # ----------------------------------------------------------------------
    # API: DELETE
    # ----------------------------------------------------------------------
    def handle_api_delete(self, path: str):
        with DB_LOCK:
            conn = get_conn()
            try:
                user = self.get_current_user(conn)
                if not user:
                    self.send_json(401, {"error": "Authentication required"})
                    return

                m_char = re.fullmatch(r"/api/characters/([A-Za-z0-9_-]+)", path)
                if m_char:
                    cid = m_char.group(1)
                    row = conn.execute("SELECT * FROM characters WHERE id = ?", (cid,)).fetchone()
                    if not row:
                        self.send_json(404, {"error": "Character not found"})
                        return
                    if row["owner_id"] != user["id"]:
                        self.send_json(403, {"error": "Only the owner can delete a character."})
                        return
                    conn.execute("DELETE FROM characters WHERE id = ?", (cid,))
                    conn.commit()
                    self.send_json(200, {"ok": True})
                    return

                m_game = re.fullmatch(r"/api/games/([A-Za-z0-9_-]+)", path)
                if m_game:
                    gid = m_game.group(1)
                    row = conn.execute("SELECT * FROM games WHERE id = ?", (gid,)).fetchone()
                    if not row:
                        self.send_json(404, {"error": "Game not found"})
                        return
                    if row["gm_user_id"] != user["id"]:
                        self.send_json(403, {"error": "Only the GM can delete a game."})
                        return
                    conn.execute("DELETE FROM games WHERE id = ?", (gid,))
                    conn.commit()
                    self.send_json(200, {"ok": True})
                    return

                self.send_json(404, {"error": "API endpoint not found"})
            finally:
                conn.close()


def main():
    init_db()
    server = ThreadingHTTPServer((HOST, PORT), AppHandler)
    print(f"Triangle Agency server listening on http://{HOST}:{PORT} (DB: {DB_PATH})", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
