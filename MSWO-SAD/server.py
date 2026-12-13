import json
import os
import sys
from datetime import datetime, timezone
from contextlib import closing
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse
import sqlite3


ROOT = Path(__file__).resolve().parent
DATA_DIR = ROOT / "data"
DEFAULT_DB_PATH = DATA_DIR / "mswdo_cares.sqlite3"
MAX_STATE_BYTES = 2 * 1024 * 1024


class StateStore:
    def __init__(self, path=DEFAULT_DB_PATH):
        self.path = Path(path)
        self.path.parent.mkdir(parents=True, exist_ok=True)
        with closing(self._connect()) as connection:
            connection.execute(
                """
                CREATE TABLE IF NOT EXISTS app_state (
                    id INTEGER PRIMARY KEY CHECK (id = 1),
                    payload TEXT NOT NULL,
                    updated_at TEXT NOT NULL
                )
                """
            )

    def _connect(self):
        return sqlite3.connect(self.path, timeout=5)

    def read(self):
        with closing(self._connect()) as connection:
            row = connection.execute(
                "SELECT payload FROM app_state WHERE id = 1"
            ).fetchone()
        return json.loads(row[0]) if row else None

    def write(self, payload):
        serialized = json.dumps(payload, ensure_ascii=False, allow_nan=False)
        updated_at = datetime.now(timezone.utc).isoformat()
        with closing(self._connect()) as connection:
            with connection:
                connection.execute(
                    """
                    INSERT INTO app_state (id, payload, updated_at)
                    VALUES (1, ?, ?)
                    ON CONFLICT(id) DO UPDATE SET
                        payload = excluded.payload,
                        updated_at = excluded.updated_at
                    """,
                    (serialized, updated_at),
                )


class AppRequestHandler(SimpleHTTPRequestHandler):
    server_version = "MSWDOCares/1.0"
    sys_version = ""

    def __init__(self, *args, store, **kwargs):
        self.store = store
        super().__init__(*args, **kwargs)

    def _send_json(self, status, payload):
        encoded = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(encoded)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(encoded)

    def do_GET(self):
        if urlparse(self.path).path == "/api/state":
            self._send_json(200, self.store.read())
            return
        super().do_GET()

    def do_PUT(self):
        if urlparse(self.path).path != "/api/state":
            self._send_json(404, {"error": "Not found"})
            return

        try:
            content_length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self._send_json(400, {"error": "Invalid Content-Length"})
            return

        if content_length <= 0 or content_length > MAX_STATE_BYTES:
            self._send_json(413, {"error": "State payload is empty or too large"})
            return

        try:
            payload = json.loads(self.rfile.read(content_length))
            if not isinstance(payload, dict):
                raise ValueError("State must be a JSON object")
            self.store.write(payload)
        except (UnicodeDecodeError, json.JSONDecodeError, ValueError, TypeError) as error:
            self._send_json(400, {"error": str(error)})
            return
        except sqlite3.Error:
            self.log_error("SQLite failed to store application state")
            self._send_json(500, {"error": "Unable to save application state"})
            return

        self._send_json(200, {"saved": True})

    def translate_path(self, path):
        candidate = Path(super().translate_path(path)).resolve()
        data_dir = DATA_DIR.resolve()
        if candidate == data_dir or data_dir in candidate.parents:
            return str(ROOT / "__private_data_not_found__")
        return str(candidate)


def main():
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    store = StateStore(Path(os.environ.get("MSWDO_DB_PATH", DEFAULT_DB_PATH)))
    handler = partial(
        AppRequestHandler,
        directory=str(ROOT),
        store=store,
    )
    server = ThreadingHTTPServer(("127.0.0.1", port), handler)
    print(f"MSWDO CARES running at http://127.0.0.1:{port}")
    print(f"SQLite database: {store.path}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping MSWDO CARES.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()


