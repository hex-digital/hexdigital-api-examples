"""Book a discovery call in Hex Digital's sandbox: list the times, request the
first, then read the call back. The sandbox holds, emails and books nothing.
Python 3.9 or later, standard library only."""

import json
import urllib.error
import urllib.parse
import urllib.request
import uuid

API = "https://www.hexdigital.com/api/v1/sandbox"


def call(path, body=None, headers=None):
    data = json.dumps(body).encode() if body is not None else None
    request = urllib.request.Request(
        API + path,
        data=data,
        method="POST" if body is not None else "GET",
        headers={"content-type": "application/json", **(headers or {})},
    )
    try:
        with urllib.request.urlopen(request) as response:
            return json.load(response)
    except urllib.error.HTTPError as error:
        problem = json.load(error)
        raise SystemExit(f"{error.code} {problem['code']}: {problem['detail']}")


def all_times():
    """Every time on offer, following nextCursor page by page."""
    times, cursor = [], None
    while True:
        query = "?" + urllib.parse.urlencode({"cursor": cursor}) if cursor else ""
        page = call("/discovery-calls/times" + query)
        times.extend(page["times"])
        cursor = page["nextCursor"]
        if not cursor:
            return times


times = all_times()
if not times:
    raise SystemExit("No times on offer.")
for time in times[:5]:
    print(time["label"])

held = call(
    "/discovery-calls",
    body={
        "start": times[0]["start"],
        "relationship": "prospective-client",
        "name": "Sam Example",
        "email": "confirms@example.com",
        "company": "Example Ltd",
        "role": "Head of Digital",
        "exploring": ["Website redesign"],
        "timing": "Want to start this quarter",
        "budget": "Being agreed",
        "summary": "We want to rebuild our marketing site on a headless CMS and would like to talk through the approach.",
    },
    headers={"Idempotency-Key": str(uuid.uuid4())},
)
print(held["status"], held["label"], held.get("message", ""))
print("Now:", call(f"/discovery-calls/{held['id']}")["status"])
