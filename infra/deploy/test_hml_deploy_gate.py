"""Exercise the forced command in a disposable sandbox, never against VPS."""
import fcntl
import os
from pathlib import Path
import subprocess
import tempfile
import unittest

SOURCE = Path(__file__).with_name("mso-hml-deploy-landing")


class LandingGateTest(unittest.TestCase):
    def test_gate_refuses_before_git_or_compose_and_after_lock(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "app").mkdir()
            lock = root / "app/deploy.lock"
            lock.touch()
            fake_bin = root / "bin"
            fake_bin.mkdir()
            gate = root / "gate.py"
            gate.write_text(
                "import fcntl,sys\n"
                f"f=open({str(lock)!r})\n"
                "try: fcntl.flock(f,fcntl.LOCK_EX|fcntl.LOCK_NB)\n"
                "except BlockingIOError: sys.exit(42)\n"
                "sys.exit(99)\n")
            for tool in ("git", "docker", "curl"):
                stub = fake_bin / tool
                stub.write_text(f"#!/bin/sh\ntouch '{root / 'unexpected'}'\nexit 99\n")
                stub.chmod(0o755)
            script = root / "receiver"
            # Substitute only external endpoints; preserve forced-command/lock/gate flow.
            content = SOURCE.read_text().replace("export HOME=/home/mso-landpage", f"export HOME='{root}'")
            content = content.replace("export PATH=/usr/bin:/bin", f"export PATH='{fake_bin}:/usr/bin:/bin'")
            content = content.replace("/usr/bin/docker info --format '{{json .SecurityOptions}}'", "printf rootless")
            content = content.replace("/usr/local/libexec/mso-maintenance/deploy-allowed.py", str(gate))
            script.write_text(content)
            env = dict(os.environ, SSH_ORIGINAL_COMMAND="deploy-landing " + "a"*64)
            self.assertEqual(subprocess.run(["bash", str(script)], env=env).returncode, 42)
            self.assertFalse((root / "unexpected").exists())
            with lock.open() as f:
                fcntl.flock(f, fcntl.LOCK_EX | fcntl.LOCK_NB)
                self.assertNotEqual(subprocess.run(["bash", str(script)], env=env).returncode, 0)
            self.assertFalse((root / "unexpected").exists())


if __name__ == "__main__":
    unittest.main()
