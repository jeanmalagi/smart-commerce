import json
import sys
from pathlib import Path


def main() -> None:
    project_root = Path(__file__).resolve().parents[1]
    expected_venv = project_root / "backend" / ".venv"

    checks = {
        "python_version": sys.version_info[:2] == (3, 12),
        "virtual_environment": sys.prefix != sys.base_prefix,
        "expected_environment": (
            Path(sys.prefix).resolve() == expected_venv.resolve()
        ),
        "basic_calculation": sum([10, 20, 30]) == 60,
        "json_serialization": (
            json.loads(json.dumps({"status": "PASS"}))
            == {"status": "PASS"}
        ),
    }

    print("SMART COMMERCE - PYTHON SMOKE TEST")
    print(f"Python: {sys.version.split()[0]}")
    print(f"Interpreter: {sys.executable}")

    for name, passed in checks.items():
        print(f"{name}: {'PASS' if passed else 'FAIL'}")

    success = all(checks.values())

    print(f"RESULT: {'PASS' if success else 'FAIL'}")

    sys.exit(0 if success else 1)


if __name__ == "__main__":
    main()
