#!/usr/bin/env python3
"""Create compact state snapshots from the documented public health directories."""
import argparse
from collections import defaultdict
import hashlib
from html.parser import HTMLParser
import json
from pathlib import Path
import re

import duckdb

STATES = {
    "Andaman and Nicobar Islands": "AN", "Andhra Pradesh": "AP", "Arunachal Pradesh": "AR",
    "Assam": "AS", "Bihar": "BR", "Chandigarh": "CH", "Chhattisgarh": "CG",
    "Dadra & Nagar Haveli": "DH", "Daman & Diu": "DH", "Delhi": "DL", "Goa": "GA",
    "Gujarat": "GJ", "Haryana": "HR", "Himachal Pradesh": "HP", "Jammu & Kashmir": "JK",
    "Jharkhand": "JH", "Karnataka": "KA", "Kerala": "KL", "Ladakh": "LA", "Lakshadweep": "LD",
    "Madhya Pradesh": "MP", "Maharashtra": "MH", "Manipur": "MN", "Meghalaya": "ML",
    "Mizoram": "MZ", "Nagaland": "NL", "Odisha": "OD", "Punjab": "PB", "Puducherry": "PY",
    "Rajasthan": "RJ", "Sikkim": "SK", "Tamil Nadu": "TN", "Telengana": "TS",
    "Tripura": "TR", "Uttar Pradesh": "UP", "Uttarakhand": "UK", "West Bengal": "WB",
}
STATE_LABELS = {"DH": "Dadra and Nagar Haveli and Daman and Diu", "TS": "Telangana"}
KARNATAKA_DISTRICTS = {
    "Bangalore": "Bengaluru Urban", "Bangalore Rural": "Bengaluru Rural",
    "Bangalore Urban": "Bengaluru Urban", "Belgaum": "Belagavi", "Bellary": "Ballari",
    "Bijapur": "Vijayapura", "Chikmagalur": "Chikkamagaluru", "Gulbarga": "Kalaburagi",
    "Mysore": "Mysuru", "Shimoga": "Shivamogga", "Tumkur": "Tumakuru",
}
KINDS = {
    "SubCentre": "Sub-centre", "Community Health Center": "Community Health Centre",
    "Medical Colleges Hospital": "Medical College Hospital", "Others": "Other facility",
    "Dispensaries": "Dispensary", "Ayush Dispensaries": "AYUSH dispensary",
    "Civil Hospital/General Hospital": "General Hospital",
    "Urban Health Posts": "Urban Health Post",
}
NIC_KINDS = {
    "SCE": "Sub-centre", "PHC": "Primary Health Centre", "CHC": "Community Health Centre",
    "THO": "Taluk Hospital", "DHO": "District Hospital",
}
SOURCES = [
    {"id": "nin", "label": "MoHFW NIN registry · 2025 snapshot", "url": "https://data.gov.in/catalog/hospital-directory-national-health-portal"},
    {"id": "kerala", "label": "Government of Kerala · eHealth facility list", "url": "https://dashboard.ehealth.kerala.gov.in/index.php/Init"},
    {"id": "nic", "label": "NIC HealthGIS · snapshot date unspecified", "url": "https://healthgis.in/"},
    {"id": "vijayanagara", "label": "Vijayanagara district administration", "url": "https://vijayanagara.nic.in/en/public-utility-category/hospitals/"},
    {"id": "leh", "label": "Leh district health department", "url": "https://leh.nic.in/departments/health/"},
    {"id": "kargil", "label": "Kargil district administration", "url": "https://kargil.nic.in/public-utility-category/hospitals/"},
    {"id": "ladakh-hmis", "label": "Ladakh administration · HMIS facility list", "url": "https://ladakh.gov.in/cec-kargil-hands-over-it-equipment-to-health-department-for-hmis-implementation/"},
    {"id": "ladakh-sham", "label": "Ladakh administration · Khaltse health centre", "url": "https://ladakh.gov.in/intensified-pulse-polio-immunisation-prog-commences-at-sub-divisional-levels-in-leh/"},
    {"id": "ladakh-nyoma", "label": "Ladakh administration · Nyoma health centre", "url": "https://ladakh.gov.in/category/press-release/page/153/"},
]


# Facility names from the official local pages above. Ladakh district assignments follow
# the 2026 reorganisation, which places Diskit, Khaltse, Nyoma, Padum and Drass in
# Nubra, Sham, Changthang, Zanskar and Drass respectively.
LOCAL_ROWS = [
    ("KA", "Vijayanagara", "CHC Ittigi", "Community Health Centre", "Ittigi", "vijayanagara"),
    ("KA", "Vijayanagara", "Community Health Center Kottur", "Community Health Centre", "Kottur", "vijayanagara"),
    ("KA", "Vijayanagara", "Govt General THC Hospital Hospete", "Taluk Hospital", "Hosapete", "vijayanagara"),
    ("KA", "Vijayanagara", "Taluka General Hospital Kudligi", "Taluk Hospital", "Kudligi", "vijayanagara"),
    ("KA", "Vijayanagara", "Taluka Hospital Huvina Hadagali", "Taluk Hospital", "Huvina Hadagali", "vijayanagara"),
    ("KA", "Vijayanagara", "THC Hagaribommanahalli", "Taluk Hospital", "Hagaribommanahalli", "vijayanagara"),
    ("LA", "Leh", "Sonam Nurboo Memorial Hospital", "District Hospital", "Leh", "leh"),
    ("LA", "Nubra", "Sub-District Hospital Diskit", "Sub-District Hospital", "Diskit", "leh"),
    ("LA", "Kargil", "District Hospital Kargil", "District Hospital", "Kargil", "kargil"),
    ("LA", "Drass", "Sub-District Hospital Drass", "Sub-District Hospital", "Drass", "ladakh-hmis"),
    ("LA", "Zanskar", "Community Health Centre Padum", "Community Health Centre", "Padum", "ladakh-hmis"),
    ("LA", "Sham", "Community Health Centre Khaltse", "Community Health Centre", "Khaltse", "ladakh-sham"),
    ("LA", "Changthang", "Primary Health Centre Nyoma", "Primary Health Centre", "Nyoma", "ladakh-nyoma"),
]


def clean(value):
    text = " ".join((value or "").split())
    return "" if text.lower() in {"na", "n/a", "null", "nil", "not available", "-", r"\n"} else text


class KeralaTable(HTMLParser):
    """Read the named live-institution table and ignore the unrelated tables."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.table = False
        self.cell = None
        self.row = []
        self.rows = []

    def handle_starttag(self, tag, attrs):
        if tag == "table":
            self.table = dict(attrs).get("id") == "inst_live_table"
        if self.table and tag == "tr":
            self.row = []
        if self.table and tag == "td":
            self.cell = []

    def handle_data(self, data):
        if self.cell is not None:
            self.cell.append(data)

    def handle_endtag(self, tag):
        if not self.table:
            return
        if tag == "td" and self.cell is not None:
            self.row.append(clean("".join(self.cell)))
            self.cell = None
        if tag == "tr" and len(self.row) == 4 and re.fullmatch(r"\d{2}-\d{2}-\d{4}", self.row[3]):
            self.rows.append(self.row[:3])
        if tag == "table":
            self.table = False


def write_json(path, value):
    path.write_text(json.dumps(value, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("nin", type=Path)
    parser.add_argument("kerala", type=Path)
    parser.add_argument("nic", type=Path)
    parser.add_argument("--out", type=Path, default=Path(__file__).resolve().parents[1] / "public" / "district-facilities")
    parser.add_argument("--kerala-retrieved", required=True)
    args = parser.parse_args()
    records = defaultdict(lambda: defaultdict(set))

    def add(code, district, name, kind, locality, source):
        district, name, kind, locality = map(clean, (district, name, kind, locality))
        if district and name and kind:
            if code == "KA":
                district = KARNATAKA_DISTRICTS.get(district, district)
            records[code][district].add((name, KINDS.get(kind, kind), locality, source))

    with duckdb.connect() as db:
        national_rows = db.execute(
            "SELECT state_name, district_name, health_facility_name, facility_type, taluka_name FROM read_parquet(?)",
            [str(args.nin)],
        ).fetchall()
    for state, district, name, kind, taluka in national_rows:
        add(STATES[state], district, name, kind, taluka, 0)

    kerala = KeralaTable()
    kerala.feed(args.kerala.read_text(encoding="utf-8"))
    if len(kerala.rows) < 1000:
        raise ValueError("Unexpected Kerala institution table. Check the downloaded source.")
    for name, kind, district in kerala.rows:
        add("KL", district.title(), name, kind, "", 1)

    island_codes = {"ANDAMAN & NICOBAR": "AN", "LAKSHADWEEP": "LD"}
    for feature in json.loads(args.nic.read_text(encoding="utf-8"))["features"]:
        row = feature["properties"]
        if row["state"] in island_codes:
            add(island_codes[row["state"]], row["district"], row["name"], NIC_KINDS[row["type"]], row["place"], 2)

    source_ids = {source["id"]: index for index, source in enumerate(SOURCES)}
    for code, district, name, kind, locality, source in LOCAL_ROWS:
        add(code, district, name, kind, locality, source_ids[source])

    args.out.mkdir(parents=True, exist_ok=True)
    types = sorted({row[1] for state in records.values() for group in state.values() for row in group})
    type_ids = {kind: index for index, kind in enumerate(types)}
    states = []
    for code, districts in sorted(records.items()):
        count = sum(map(len, districts.values()))
        label = STATE_LABELS.get(code) or next(name for name, key in STATES.items() if key == code)
        states.append({"code": code, "name": label, "count": count, "districts": len(districts)})
        payload = [[district, [[name, type_ids[kind], locality, source] for name, kind, locality, source in sorted(rows)]]
                   for district, rows in sorted(districts.items())]
        write_json(args.out / f"{code}.json", payload)

    checksums = {key: hashlib.sha256(path.read_bytes()).hexdigest()
                 for key, path in (("nin", args.nin), ("kerala", args.kerala), ("nic", args.nic))}
    write_json(args.out / "index.json", {
        "types": types, "sources": SOURCES, "checksums": checksums,
        "keralaRetrieved": args.kerala_retrieved, "states": states,
    })
    print(f"{sum(state['count'] for state in states):,} records across {len(states)} states/UTs")


if __name__ == "__main__":
    main()
