import os
import sys
import time
import shutil
import signal
import webbrowser
import subprocess
from pathlib import Path
from urllib.request import urlopen
from urllib.error import URLError, HTTPError

ROOT = Path(__file__).resolve().parent
BACKEND_DIR = ROOT / "backend"
FRONTEND_DIR = ROOT / "frontend"

BACKEND_HEALTH_URL = "http://127.0.0.1:5000/api/credits/"
FRONTEND_URL = "http://127.0.0.1:3000"

backend_process = None
frontend_process = None


def find_python():
    candidates = []

    if os.name == "nt":
        candidates.extend([
            ROOT / "venv" / "Scripts" / "python.exe",
            ROOT / ".venv" / "Scripts" / "python.exe",
        ])
    else:
        candidates.extend([
            ROOT / "venv" / "bin" / "python",
            ROOT / ".venv" / "bin" / "python",
        ])

    for candidate in candidates:
        if candidate.exists():
            return str(candidate)

    return sys.executable


def find_npm():
    npm_path = shutil.which("npm")
    if npm_path:
        return npm_path

    if os.name == "nt":
        for path in [
            Path(os.environ.get("ProgramFiles", "")) / "nodejs" / "npm.cmd",
            Path(os.environ.get("ProgramFiles(x86)", "")) / "nodejs" / "npm.cmd",
        ]:
            if path.exists():
                return str(path)

    return None


def wait_for_url(url, timeout=60):
    start = time.time()

    while time.time() - start < timeout:
        try:
            with urlopen(url, timeout=3) as response:
                if 200 <= response.status < 400:
                    return True
        except HTTPError as e:
            if 200 <= e.code < 500:
                return True
        except URLError:
            pass
        except Exception:
            pass

        time.sleep(1)

    return False


def validate_structure():
    required = [
        BACKEND_DIR / "app.py",
        BACKEND_DIR / "__init__.py",
        FRONTEND_DIR / "package.json",
        FRONTEND_DIR / "src",
    ]

    missing = [str(p) for p in required if not p.exists()]
    if missing:
        raise FileNotFoundError(
            "Missing required project files/folders:\n- " + "\n- ".join(missing)
        )


def start_backend():
    python_exec = find_python()

    if not Path(python_exec).exists():
        raise FileNotFoundError(f"Python executable not found: {python_exec}")

    env = os.environ.copy()
    env["PYTHONUNBUFFERED"] = "1"

    if os.name == "nt":
        return subprocess.Popen(
            [python_exec, "app.py"],
            cwd=str(BACKEND_DIR),
            env=env,
            creationflags=subprocess.CREATE_NEW_CONSOLE,
        )

    return subprocess.Popen(
        [python_exec, "app.py"],
        cwd=str(BACKEND_DIR),
        env=env,
    )


def start_frontend():
    npm_exec = find_npm()
    if not npm_exec:
        raise FileNotFoundError(
            "npm was not found. Install Node.js and npm, then try again."
        )

    env = os.environ.copy()
    env["BROWSER"] = "none"

    if os.name == "nt":
        return subprocess.Popen(
            [npm_exec, "start"],
            cwd=str(FRONTEND_DIR),
            env=env,
            creationflags=subprocess.CREATE_NEW_CONSOLE,
            shell=False,
        )

    return subprocess.Popen(
        [npm_exec, "start"],
        cwd=str(FRONTEND_DIR),
        env=env,
        shell=False,
    )


def terminate_process(proc):
    if not proc:
        return

    if proc.poll() is not None:
        return

    try:
        proc.terminate()
        proc.wait(timeout=5)
    except Exception:
        try:
            proc.kill()
        except Exception:
            pass


def main():
    global backend_process, frontend_process

    try:
        validate_structure()

        print("Starting backend...")
        backend_process = start_backend()

        print("Waiting for backend...")
        if not wait_for_url(BACKEND_HEALTH_URL, timeout=30):
            raise RuntimeError(
                f"Backend did not start correctly.\n"
                f"Tried: {BACKEND_HEALTH_URL}"
            )

        print("Starting frontend...")
        frontend_process = start_frontend()

        print("Waiting for frontend...")
        if not wait_for_url(FRONTEND_URL, timeout=120):
            raise RuntimeError(
                f"Frontend did not start correctly.\n"
                f"Tried: {FRONTEND_URL}"
            )

        print("\nQuantum Quest is running.")
        print(f"Use this link: {FRONTEND_URL}\n")

        webbrowser.open(FRONTEND_URL)

        while True:
            if backend_process.poll() is not None:
                raise RuntimeError("Backend stopped unexpectedly.")
            if frontend_process.poll() is not None:
                raise RuntimeError("Frontend stopped unexpectedly.")
            time.sleep(1)

    except KeyboardInterrupt:
        print("\nStopping Quantum Quest...")
    except Exception as exc:
        print(f"\nLauncher error: {exc}")
    finally:
        terminate_process(frontend_process)
        terminate_process(backend_process)


if __name__ == "__main__":
    main()