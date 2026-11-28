
#!/usr/bin/env python3

import json
import subprocess
from datetime import datetime, timezone
from pathlib import Path

# Paths are relative to the repository root.
COUNTS_FILE  = "data/satellite_counts.json"
HISTORY_FILE = "data/satellite_history.json"
DATA_REF     = "origin/data"

def git(*args):
    """Run a Git command and return its stdout."""
    return subprocess.run(
        ["git", *args],
        check=True,
        capture_output=True,
        text=True,
    ).stdout


from datetime import datetime, timezone, timedelta

from datetime import datetime, timezone, timedelta


def parse_timestamp(timestamp):
    """Parse ISO 8601 or legacy Eastern Time timestamps."""

    if not isinstance(timestamp, str) or not timestamp.strip():
        raise ValueError(
            f"Missing or invalid timestamp: {timestamp!r}"
        )

    timestamp = timestamp.strip()

    # Modern format:
    # 2026-10-17T22:43:41.126617+00:00
    try:
        dt = datetime.fromisoformat(
            timestamp.replace("Z", "+00:00")
        )

    except ValueError:
        # Legacy format:
        # 2026-03-07 08:21:17 PM EST
        if timestamp.endswith(" EST"):
            dt = datetime.strptime(
                timestamp[:-4],
                "%Y-%m-%d %I:%M:%S %p"
            )
            dt = dt.replace(
                tzinfo=timezone(timedelta(hours=-5))
            )

        elif timestamp.endswith(" EDT"):
            dt = datetime.strptime(
                timestamp[:-4],
                "%Y-%m-%d %I:%M:%S %p"
            )
            dt = dt.replace(
                tzinfo=timezone(timedelta(hours=-4))
            )

        else:
            raise ValueError(
                f"Unrecognized timestamp: {timestamp!r}"
            )

    # Treat a timezone-naive ISO timestamp as UTC.
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=timezone.utc)

    return dt.astimezone(timezone.utc)


def utc_date(timestamp):
    """Return the UTC calendar date for a timestamp."""
    return parse_timestamp(timestamp).date().isoformat()


def main():
    # Get all commits that changed the counts file.
    # No checkout or branch switching is required.
    log = git(
        "log",
        "--reverse",
        "--format=%H%x09%cI",
        DATA_REF,
        "--",
        COUNTS_FILE,
    )

    daily = {}

    for line in log.splitlines():
        commit, commit_time = line.split("\t", 1)
        print(f"Processing {commit} ({commit_time})...")

        # Read the file as it existed at this commit.
        raw = git("show", f"{commit}:{COUNTS_FILE}")
        try:
            data = json.loads(raw)
        except json.JSONDecodeError as e:
            print(
                f"Skipping commit {commit[:8]} ({commit_time}): "
                f"invalid JSON at line {e.lineno}, column {e.colno}"
            )
            continue

        constellations = data.get("constellations")

        if not isinstance(constellations, dict):
            raise ValueError(
                f"Invalid constellation data in {commit}"
            )

        counts = {}

        timestamp = data.get("last_updated_utc") or commit_time

        dt = parse_timestamp(timestamp)
        day = dt.date().isoformat()

        snapshot = {
            "date": day,
            "timestamp_utc": dt.isoformat(),
            "constellations": counts,
        }

        previous = daily.get(day)

        if (
            previous is None
            or dt > parse_timestamp(previous["timestamp_utc"])
        ):
            daily[day] = snapshot

        for name, values in constellations.items():
            if not isinstance(values, dict):
                continue

            count = values.get("total_in_orbit")

            # Missing data is not the same as zero.
            if (
                isinstance(count, (int, float))
                and not isinstance(count, bool)
                and count >= 0
                and int(count) == count
            ):
                counts[name] = int(count)

        if not counts:
            raise ValueError(
                f"No valid constellation counts in {commit}"
            )

        day = utc_date(timestamp)

        snapshot = {
            "date": day,
            "timestamp_utc": timestamp,
            "constellations": counts,
        }

        # Keep the latest snapshot for each UTC day.
        previous = daily.get(day)

        if (
            previous is None
            or parse_timestamp(timestamp)
            >= parse_timestamp(previous["timestamp_utc"])
        ):
            daily[day] = snapshot

    if not daily:
        raise RuntimeError(
            f"No Git history found for {COUNTS_FILE}. "
            "Check that the data branch has been fetched "
            "with its full history."
        )

    # Include the current working-tree counts.
    # These may not be committed yet.
    with open(COUNTS_FILE, "r", encoding="utf-8") as f:
        data = json.load(f)

    dt = parse_timestamp(data["last_updated_utc"])
    day = dt.date().isoformat()

    snapshot = {
        "date": day,
        "timestamp_utc": dt.isoformat(),
        "constellations": {
            name: values["total_in_orbit"]
            for name, values in data["constellations"].items()
            if "total_in_orbit" in values
        }
    }

    # Replace the historical snapshot for this day with
    # the latest working-tree counts.
    previous = daily.get(day)

    if (
        previous is None
        or dt >= parse_timestamp(previous["timestamp_utc"])
    ):
        daily[day] = snapshot

    history = {
        "schema_version": 1,
        "metric": "total_in_orbit",
        "cadence": "daily",
        "snapshots": [
            daily[day] for day in sorted(daily)
        ],
    }

    output = Path(HISTORY_FILE)
    output.parent.mkdir(parents=True, exist_ok=True)

    output.write_text(
        json.dumps(history, indent=2) + "\n",
        encoding="utf-8",
    )

    print(
        f"Wrote {len(daily)} daily snapshots "
        f"to {output}"
    )


if __name__ == "__main__":
    main()
