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
            healthy_gate = root / "gate-healthy.py"
            healthy_gate.write_text(
                "import fcntl,sys\n"
                f"f=open({str(lock)!r})\n"
                "try: fcntl.flock(f,fcntl.LOCK_EX|fcntl.LOCK_NB)\n"
                "except BlockingIOError: sys.exit(0)\n"
                "sys.exit(99)\n")
            for tool in ("git", "docker", "curl"):
                stub = fake_bin / tool
                stub.write_text(f"#!/bin/sh\ntouch '{root / 'unexpected'}'\nexit 73\n")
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
            self.assertEqual((lock).read_bytes(), b"")
            with lock.open() as f:
                fcntl.flock(f, fcntl.LOCK_EX | fcntl.LOCK_NB)
                self.assertNotEqual(subprocess.run(["bash", str(script)], env=env).returncode, 0)
            self.assertFalse((root / "unexpected").exists())

            healthy = script.with_name("receiver-healthy")
            healthy.write_text(content.replace(str(gate), str(healthy_gate)))
            self.assertEqual(subprocess.run(["bash", str(healthy)], env=env).returncode, 73)
            self.assertTrue((root / "unexpected").exists())

            (root / "unexpected").unlink()
            lock.unlink()
            self.assertNotEqual(subprocess.run(["bash", str(healthy)], env=env).returncode, 0)
            self.assertFalse(lock.exists())
            target = root / "app/real-lock"
            target.write_bytes(b"preserve this lock\n")
            lock.symlink_to(target.name)
            self.assertNotEqual(subprocess.run(["bash", str(healthy)], env=env).returncode, 0)
            self.assertEqual(target.read_bytes(), b"preserve this lock\n")

    def test_failed_candidate_restores_previous_image_and_health(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            app = root / "app"
            app.mkdir()
            (app / "deploy.lock").touch()
            (app / "source/.git").mkdir(parents=True)
            fake_bin = root / "bin"
            fake_bin.mkdir()
            gate = root / "gate.py"
            gate.write_text("import sys; sys.exit(0)\n")
            revision = "a" * 64
            git = fake_bin / "git"
            git.write_text(
                "#!/bin/bash\ncase \" $* \" in\n"
                "  *' remote get-url origin '*) echo https://github.com/lucasmichel/mso-landpage.git ;;\n"
                f"  *' rev-parse FETCH_HEAD '*) echo {revision} ;;\n"
                f"  *' rev-parse HEAD '*) echo {revision} ;;\n"
                "  *) exit 0 ;;\nesac\n")
            git.chmod(0o755)
            docker = fake_bin / "docker"
            docker.write_text(
                "#!/bin/bash\nlog='" + str(root / "docker.log") + "'\n"
                "case \"$1 $2\" in\n"
                "  'compose --file')\n"
                "    case \"$*\" in\n"
                "      *' ps -q web'*) echo container-id ;;\n"
                "      *' up -d --no-build'*) count=$(($(cat '" + str(root / "up.count") + "' 2>/dev/null || echo 0) + 1)); echo $count > '" + str(root / "up.count") + "'; echo up-$count >> \"$log\"; [[ $count -ne 1 ]] ;;\n"
                "      *) exit 0 ;;\n    esac ;;\n"
                "  'inspect --type=container') if [[ ${FAKE_ROLLBACK_MISMATCH:-0} == 1 && -f '" + str(root / "up.count") + "' && $(cat '" + str(root / "up.count") + "') -ge 2 ]]; then echo sha256:bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb; else echo sha256:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa; fi ;;\n"
                "  'image tag'|'image rm') echo \"$*\" >> \"$log\" ;;\n"
                "  *) exit 0 ;;\nesac\n")
            docker.chmod(0o755)
            curl = fake_bin / "curl"
            curl.write_text(
                "#!/bin/bash\nfor ((i=1;i<=$#;i++)); do if [[ ${!i} == -o ]]; then j=$((i+1)); printf '<html>noindex</html>' > \"${!j}\"; fi; done\n"
                "if [[ \" $* \" == *' -w '%{http_code}' '* ]]; then echo 404; fi\nexit 0\n")
            curl.chmod(0o755)
            script = root / "receiver"
            content = SOURCE.read_text().replace("export HOME=/home/mso-landpage", f"export HOME='{root}'")
            content = content.replace("export PATH=/usr/bin:/bin", f"export PATH='{fake_bin}:/usr/bin:/bin'")
            content = content.replace("/usr/bin/docker info --format '{{json .SecurityOptions}}'", "printf rootless")
            content = content.replace("/usr/local/libexec/mso-maintenance/deploy-allowed.py", str(gate))
            script.write_text(content)
            env = dict(os.environ, SSH_ORIGINAL_COMMAND="deploy-landing " + "a"*64)
            result = subprocess.run(["bash", str(script)], env=env, text=True, capture_output=True)
            self.assertNotEqual(result.returncode, 0)
            self.assertIn("MSO_LANDING_ROLLBACK_OK", result.stderr)
            self.assertEqual((root / "docker.log").read_text().splitlines().count("up-2"), 1)
            self.assertTrue(any(line.startswith("image tag mso-landpage-web:rollback-") and line.endswith("mso-landpage-web:local")
                                for line in (root / "docker.log").read_text().splitlines()),
                            (root / "docker.log").read_text())
            (root / "docker.log").unlink()
            (root / "up.count").unlink()
            env["FAKE_ROLLBACK_MISMATCH"] = "1"
            mismatch = subprocess.run(["bash", str(script)], env=env, text=True, capture_output=True)
            self.assertNotEqual(mismatch.returncode, 0)
            self.assertIn("MSO_LANDING_ROLLBACK_FAILED", mismatch.stderr)
            self.assertNotIn("MSO_LANDING_ROLLBACK_OK", mismatch.stderr)
            self.assertIn("tag preservada mso-landpage-web:rollback-", mismatch.stderr)
            self.assertFalse(any(line.startswith("image rm mso-landpage-web:rollback-")
                                 for line in (root / "docker.log").read_text().splitlines()))


if __name__ == "__main__":
    unittest.main()
