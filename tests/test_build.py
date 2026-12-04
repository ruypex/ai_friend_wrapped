"""Test budowania: zbuduj.py z wyłączonym i włączonym zapisem krótkich linków.

Uruchom: python3 -m unittest discover -s tests -v
Buduje w kopii repozytorium, więc nie rusza plików w repo.
"""
import json, os, re, shutil, subprocess, sys, tempfile, unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
API = "https://api.example.test"


def build(api):
    tmp = tempfile.mkdtemp()
    dst = os.path.join(tmp, "r")
    shutil.copytree(ROOT, dst, ignore=shutil.ignore_patterns(".git", "worker", "node_modules"))
    cfg = json.loads(read(dst, "ustawienia.json"))
    cfg["zapis"] = {"api": api, "dni": 30, "max_bajtow": 262144}
    with open(os.path.join(dst, "ustawienia.json"), "w", encoding="utf-8") as f:
        json.dump(cfg, f)
    r = subprocess.run([sys.executable, os.path.join(dst, "zbuduj.py")], capture_output=True, text=True)
    assert r.returncode == 0, r.stderr
    return dst


def read(d, *p):
    with open(os.path.join(d, *p), encoding="utf-8") as f:
        return f.read()


class Build(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.off, cls.on = build(""), build(API)

    @classmethod
    def tearDownClass(cls):
        for d in (cls.off, cls.on):
            shutil.rmtree(os.path.dirname(d), ignore_errors=True)

    def test_wylaczony_zapis_nie_zmienia_instrukcji(self):
        for f in ("docs/instrukcja.txt", "docs/instructions-en.txt", "docs/przewodnik.txt", "docs/guide-en.txt", "jeden-prompt-gotowy.txt", "prompt-en-ready.txt"):
            t = read(self.off, f)
            self.assertNotIn("/v1/wraps", t, f)
            self.assertNotIn("{{", t, f)
            self.assertNotIn("SHORT LINK", t, f)

    def test_wlaczony_zapis_dodaje_zgode_i_wymaga_201(self):
        t = read(self.on, "docs/instrukcja.txt")
        self.assertIn(f"POST {API}/v1/wraps", t)
        self.assertIn("Anyone who has the link can play your cards", t)
        self.assertIn("30 days", t)
        self.assertIn("Only on a 201 answer", t)
        self.assertIn("never pretend you saved anything", t)
        self.assertEqual(t, read(self.on, "docs/instructions-en.txt"))
        pl = read(self.on, "jeden-prompt-gotowy.txt")
        self.assertIn("Każdy, kto ma link, może odtworzyć Twoje karty", pl)
        self.assertIn("Dopiero po odpowiedzi 201", pl)
        self.assertNotIn("{{", pl)

    def test_instrukcje_zachowuja_publiczne_adresy(self):
        for d in (self.off, self.on):
            for f in ("docs/instrukcja.txt", "docs/instructions-en.txt", "docs/przewodnik.txt", "docs/guide-en.txt", "docs/index.html", "dist/player.js"):
                self.assertTrue(os.path.exists(os.path.join(d, f)), f)

    def test_player_ma_obsluge_w_i_adres_api_tylko_gdy_wlaczony(self):
        off, on = read(self.off, "dist/player.js"), read(self.on, "dist/player.js")
        for t in (off, on):
            self.assertIn("[?&]w=", t)
            self.assertIn("/v1/wraps/", t)
            self.assertIn("wrapped-data", t)
            self.assertIn("#karta-", t)
        self.assertNotIn(API, off)
        self.assertIn(API, on)
        self.assertEqual(len(re.findall(r'const API=String\(window\.__afwApi\|\|"[^"]*"\)', on)), 1)

    def test_brak_sekretow_w_artefaktach(self):
        for d in (self.off, self.on):
            for f in ("dist/player.js", "docs/index.html", "docs/instrukcja.txt"):
                t = read(d, f)
                self.assertIsNone(re.search(r"(?i)(secret|token|api[_-]?key|authorization: bearer)\s*[:=]\s*[\"'][A-Za-z0-9_-]{16,}", t), f)

    def test_wersja_i_pakiet(self):
        pkg = json.loads(read(self.on, "package.json"))
        self.assertEqual(pkg["files"], ["dist/"])
        self.assertEqual(pkg["version"], json.loads(read(ROOT, "ustawienia.json"))["version"])

    def test_bledny_adres_api_jest_odrzucany(self):
        tmp = tempfile.mkdtemp()
        dst = os.path.join(tmp, "r")
        shutil.copytree(ROOT, dst, ignore=shutil.ignore_patterns(".git", "worker"))
        cfg = json.loads(read(dst, "ustawienia.json"))
        cfg["zapis"]["api"] = "http://nie-https.example/"
        with open(os.path.join(dst, "ustawienia.json"), "w", encoding="utf-8") as f:
            json.dump(cfg, f)
        r = subprocess.run([sys.executable, os.path.join(dst, "zbuduj.py")], capture_output=True, text=True)
        shutil.rmtree(tmp, ignore_errors=True)
        self.assertNotEqual(r.returncode, 0)


if __name__ == "__main__":
    unittest.main()
