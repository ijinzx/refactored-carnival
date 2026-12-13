import json
import tempfile
import threading
import unittest
from functools import partial
from http.server import ThreadingHTTPServer
from pathlib import Path
from urllib.error import HTTPError
from urllib.request import Request, urlopen

from server import AppRequestHandler, ROOT, StateStore


class StateApiTests(unittest.TestCase):
    def setUp(self):
        self.temp_dir = tempfile.TemporaryDirectory()
        self.store = StateStore(Path(self.temp_dir.name) / "test.sqlite3")
        handler = partial(
            AppRequestHandler,
            directory=str(ROOT),
            store=self.store,
        )
        self.server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
        self.thread = threading.Thread(target=self.server.serve_forever)
        self.thread.start()
        self.base_url = f"http://127.0.0.1:{self.server.server_port}"

    def tearDown(self):
        self.server.shutdown()
        self.server.server_close()
        self.thread.join()
        self.temp_dir.cleanup()

    def test_state_round_trips_through_sqlite(self):
        with urlopen(f"{self.base_url}/api/state") as response:
            self.assertIsNone(json.load(response))

        payload = {"clients": [{"id": "CL-TEST"}], "currentScreen": "clients"}
        request = Request(
            f"{self.base_url}/api/state",
            data=json.dumps(payload).encode("utf-8"),
            headers={"Content-Type": "application/json"},
            method="PUT",
        )
        with urlopen(request) as response:
            self.assertEqual(json.load(response), {"saved": True})

        with urlopen(f"{self.base_url}/api/state") as response:
            self.assertEqual(json.load(response), payload)

    def test_rejects_non_object_state(self):
        request = Request(
            f"{self.base_url}/api/state",
            data=b"[]",
            headers={"Content-Type": "application/json"},
            method="PUT",
        )
        with self.assertRaises(HTTPError) as error:
            urlopen(request)
        self.assertEqual(error.exception.code, 400)

    def test_database_folder_is_not_served_as_static_content(self):
        with self.assertRaises(HTTPError) as error:
            urlopen(f"{self.base_url}/data/mswdo_cares.sqlite3")
        self.assertEqual(error.exception.code, 404)


if __name__ == "__main__":
    unittest.main()
