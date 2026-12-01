"""Rebuild both enumerators and compare every stored result through size 14."""
import csv
import io
import os
from pathlib import Path
import shlex
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parent
SOURCES = [("frontier", "burnside.csv"), ("breadth_order", "breadth_order.csv")]


def rows(text):
    return list(csv.DictReader(io.StringIO(text)))


def main():
    tables = []
    with tempfile.TemporaryDirectory() as folder:
        for source, expected in SOURCES:
            binary = Path(folder) / source
            compiler = shlex.split(os.environ.get("CXX", "c++"))
            subprocess.run([*compiler, "-O3", "-std=c++17", str(ROOT / (source + ".cpp")),
                            "-o", str(binary)], check=True)
            actual = rows(subprocess.check_output([str(binary), "14"], text=True))
            if actual != rows((ROOT / expected).read_text()):
                raise SystemExit(f"Computed table disagrees with {expected}")
            tables.append(actual)
    if len(tables[0]) != 14 or len(tables[1]) != 14:
        raise SystemExit("Expected fourteen sizes")
    for n, (burnside, direct) in enumerate(zip(*tables), 1):
        if direct != {key: burnside[key] for key in direct} or int(direct["n"]) != n:
            raise SystemExit(f"Enumerators disagree at size {n}")
        total = sum(int(v) for k, v in burnside.items() if k not in {"n", "free"})
        if total != 8 * int(direct["free"]):
            raise SystemExit(f"Orbit checksum failed at size {n}")
    print("Verified both exact enumerations for n = 1 through 14.")


if __name__ == "__main__":
    main()
