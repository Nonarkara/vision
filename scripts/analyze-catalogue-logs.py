"""Summarize retained catalogue events without reading camera images."""

import argparse
import collections
import hashlib
import json
from pathlib import Path

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("log_directory", type=Path)
parser.add_argument("output", type=Path)
args = parser.parse_args()

rows = []
inputs = {}
success_message = "catalogue refreshed"
failure_message = "catalogue refresh failed; keeping last good copy"
for name in ("org.nonarkara.vision.out.log", "org.nonarkara.vision.err.log"):
    raw = (args.log_directory / name).read_bytes()
    inputs[name] = {"bytes": len(raw), "sha256": hashlib.sha256(raw).hexdigest()}
    for line in raw.splitlines():
        try:
            record = json.loads(line)
        except (json.JSONDecodeError, UnicodeDecodeError):
            continue
        if record.get("msg") in (success_message, failure_message):
            rows.append(record)

rows.sort(key=lambda record: record["t"])
success = [record for record in rows if record["msg"] == success_message]
failed = [record for record in rows if record["msg"] == failure_message]
days = {}
for record in rows:
    day = days.setdefault(record["t"][:10], {"success": 0, "failure": 0})
    day["success" if record["msg"] == success_message else "failure"] += 1

result = {
    "scope": (
        "Retained runtime catalogue log events; not uptime, independent samples, "
        "camera images, detection accuracy or learning outcomes. UTC days. "
        "Restarts/development iterations and missing log events affect denominators. "
        "No inference about unlogged intervals."
    ),
    "inputs": inputs,
    "period": [rows[0]["t"], rows[-1]["t"]],
    "successful": len(success),
    "failed": len(failed),
    "logged_attempt_success_percent": round(100 * len(success) / len(rows), 3),
    "catalogue_count_range": [
        min(record["cameras"] for record in success),
        max(record["cameras"] for record in success),
    ],
    "failures_by_error": dict(collections.Counter(
        record.get("error", "unknown") for record in failed
    )),
    "daily": days,
}
args.output.parent.mkdir(exist_ok=True, parents=True)
args.output.write_text(json.dumps(result, indent=2) + "\n")
print(json.dumps({
    key: value for key, value in result.items()
    if key not in ("daily", "inputs", "failures_by_error", "scope")
}, indent=2))
