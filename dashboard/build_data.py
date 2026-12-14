#!/usr/bin/env python3
"""Build the dashboard data for ieee_software-appstore-acc-del.

Reads ../data/Supplement Data.zip (never extracted to disk) and writes
  site/data/*.json   – one record per app (50 apps) plus notes and documents
  site/files/*       – IRB PDFs and the original zip, served for download

The spreadsheets use two-row merged headers and summary rows (Count, Average, …),
so columns are mapped explicitly by letter below. Cached formula values are used.

Usage:  python dashboard/build_data.py
"""
from __future__ import annotations

import io
import json
import shutil
import zipfile
from pathlib import Path

import openpyxl
from openpyxl.utils import column_index_from_string as col

HERE = Path(__file__).resolve().parent
ZIP = HERE.parent / "data" / "Supplement Data.zip"
OUT = HERE / "site" / "data"
FILES = HERE / "site" / "files"
ROOT = "Supplemental Data/"
XL = ROOT + "App Analysis/"

ALIASES = {"Carvana": "Carvana Buy Cars", "Disney": "DisneyLand", "FlightAware": "FlightAware Flight Tracker",
           "Toca Boca Salon": "TocaBoca", "Rosetta": "Rosetta Stone"}

B = "bool"  # 1/0 flag → True/False/None
N = "num"
T = "text"

# sheet → {column letter: (field, kind)}
SPEC = {
    ("discovery", "feature-distance"): {"C": ("clicksToFind", N), "D": ("clicksRemark", T)},
    ("discovery", "feature-nav-paths"): {"C": ("navPath", T), "D": ("firstScreen", T), "E": ("afterFirstScreen", T), "F": ("uncommonLevel", T), "G": ("navRemark", T)},
    ("patterns", "granular-steps"): {
        "C": ("m_inApp", B), "D": ("m_emailLink", B), "E": ("m_sendEmail", B), "F": ("m_privacyForm", B), "G": ("privacyFormLabel", T),
        "H": ("m_privacyPolicy", B), "I": ("m_callSupport", B), "K": ("opensBrowser", B), "L": ("switchesApps", B), "M": ("mechanismRemark", T)},
    ("patterns", "pattern-classification"): {
        "D": ("flow", T), "E": ("verification", T), "F": ("mechanismNotes", T),
        "G": ("s_confirm", B), "H": ("confirmRemark", T), "I": ("s_verify", B), "J": ("verifyRemark", T),
        "K": ("s_reasons", B), "L": ("reasonRequired", B), "M": ("otherElaborate", B), "N": ("reasonRemark", T), "O": ("steps", N)},
    ("dark-patterns", "classification"): {
        "D": ("cs_visual", B), "E": ("cs_button", B), "F": ("dp_confirmshaming", B),
        "G": ("ng_aesthetic", B), "H": ("ng_spatial", B), "I": ("dp_nudging", B), "J": ("nudgingRemark", T),
        "K": ("dp_discrimination", B),
        "L": ("ar_noInApp", B), "M": ("ar_privacyPolicy", B), "N": ("ar_emailReply", B), "O": ("ar_emailConfirm", B), "P": ("ar_renamed", B), "Q": ("verifyMethod", T), "R": ("dp_redirection", B),
        "S": ("hf_clicks", B), "T": ("hf_location", B), "U": ("hf_name", B), "V": ("dp_hardToFind", B),
        "W": ("hi_generic", B), "X": ("hi_infoCount", N), "Y": ("dp_hiddenInfo", B), "Z": ("darkPatterns", N), "AA": ("darkRemark", T)},
    ("completion", "info-to-users"): {
        "C": ("i_steps", B), "D": ("stepsRemark", T), "E": ("i_recommendations", B), "F": ("recommendationsRemark", T),
        "G": ("i_consequences", B), "H": ("deletionKind", T), "I": ("consequencesRemark", T),
        "J": ("i_when", B), "K": ("completionPeriod", T), "L": ("whenRemark", T),
        "M": ("i_notify", B), "N": ("notifyRemark", T), "O": ("i_alternatives", B), "P": ("alternativesRemark", T),
        "Q": ("gracePeriod", B), "R": ("graceLength", T), "S": ("cancelWays", B), "T": ("cancelRemark", T),
        "U": ("i_links", B), "V": ("linksRemark", T), "AA": ("infoCount", N), "AB": ("i_undo", B), "AC": ("infoRemark", T)},
    ("completion", "completion-steps"): {
        "C": ("c_confirm", B), "D": ("consentUI", T), "E": ("consentCount", N), "G": ("consentRemark", T),
        "H": ("c_credentials", B), "I": ("credentialType", T), "L": ("c_reasons", B), "P": ("userActions", N)},
    ("completion", "in-app-deletion-ack"): {
        "C": ("a_logsOut", B), "D": ("a_toast", B), "E": ("a_relogin", B), "F": ("a_reactivates", B), "G": ("a_resignup", B),
        "H": ("a_reloginNewAccount", B), "J": ("reloginInterface", T), "K": ("ackRemark", T)},
    ("completion", "outside-the-app-deletion-ack"): {
        "C": ("e_receipt", B), "D": ("e_what", B), "E": ("e_when", B), "F": ("e_notify", B), "G": ("e_cancel", B),
        "H": ("e_contact", B), "I": ("e_links", B), "J": ("emailRemark", T)},
}


def clean(v, kind):
    if v is None:
        return None
    if kind == T:
        s = str(v).strip()
        return s or None
    if isinstance(v, str):
        s = v.strip()
        if s in ("", "n/a"):
            return None
        try:
            v = float(s)
        except ValueError:
            return s if kind == T else None
    if kind == B:
        return bool(v)
    return int(v) if float(v).is_integer() else round(float(v), 3)


def load(z, name):
    return openpyxl.load_workbook(io.BytesIO(z.read(XL + name + ".xlsx")), data_only=True)


def dump(name, obj):
    OUT.mkdir(parents=True, exist_ok=True)
    p = OUT / f"{name}.json"
    p.write_text(json.dumps(obj, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"  data/{name}.json  {p.stat().st_size / 1024:,.0f} KB")


def main():
    print(f"Reading {ZIP.relative_to(HERE.parent)}")
    with zipfile.ZipFile(ZIP) as z:
        books = {n: load(z, n) for n in ("discovery", "patterns", "dark-patterns", "completion")}

        # canonical app list + category + naming from feature-naming
        ws = books["discovery"]["feature-naming"]
        labels = [ws.cell(1, c).value.strip() for c in range(3, 11)]
        apps, by_name, category = [], {}, None
        for r in range(2, ws.max_row + 1):
            name = ws.cell(r, 2).value
            if ws.cell(r, 1).value:
                category = ws.cell(r, 1).value.strip()
            if not isinstance(name, str) or name.strip() == "Count":
                continue
            label = next((labels[c - 3] for c in range(3, 11) if ws.cell(r, c).value == 1), None)
            rec = {"name": name.strip(), "category": category, "label": label}
            apps.append(rec)
            by_name[rec["name"]] = rec

        for (book, sheet), cols in SPEC.items():
            ws = books[book][sheet]
            for r in range(1, ws.max_row + 1):
                name = ws.cell(r, 2).value
                if not isinstance(name, str) or name.strip() not in by_name:
                    continue
                rec = by_name[name.strip()]
                for letter, (field, kind) in cols.items():
                    rec[field] = clean(ws.cell(r, col(letter)).value, kind)

        # pattern-classification marks two apps "0/1" for entirely-in-app; keep the raw text
        ws = books["patterns"]["pattern-classification"]
        for r in range(3, ws.max_row + 1):
            name = ws.cell(r, 2).value
            if isinstance(name, str) and name.strip() in by_name:
                v = ws.cell(r, 3).value
                by_name[name.strip()]["inAppCoded"] = str(v) if v is not None else None

        def notes(sheet, header_row=1):
            ws = books["completion"][sheet]
            out, cat = [], None
            for r in range(header_row + 1, ws.max_row + 1):
                a, b, c = (ws.cell(r, i).value for i in (1, 2, 3))
                if a and str(a).strip().lower() not in ("categories", "category"):
                    cat = str(a).strip()
                if not b or str(b).strip().lower() in ("apps", "app") or not c:
                    continue
                n = str(b).strip()
                out.append({"category": cat, "app": ALIASES.get(n, n), "note": str(c).strip()})
            return out

        dump("apps", apps)
        dump("notes", {"issues": notes("deletion-issues"), "completion": notes("deletion-completion-notes")})
        readme = z.read(XL + "README.md").decode("utf-8-sig")
        top = z.read(ROOT + "ReadME.txt").decode("utf-8", errors="replace").replace("�", "'")
        dump("meta", {"readme": readme, "overview": top, "categories": sorted({a["category"] for a in apps}, key=[a["category"] for a in apps].index),
                      "builtFrom": ZIP.name, "zipBytes": ZIP.stat().st_size})

        if FILES.exists():
            shutil.rmtree(FILES)
        FILES.mkdir(parents=True)
        for src, dst in {"IRB/Interview.pdf": "interview-transcripts.pdf", "IRB/Consent_Form.pdf": "consent-form.pdf",
                         "IRB/Recruitment email.pdf": "recruitment-email.pdf"}.items():
            (FILES / dst).write_bytes(z.read(ROOT + src))
        shutil.copyfile(ZIP, FILES / "supplement-data.zip")
        print("  files/  4 files")
    print(f"Done. {len(apps)} apps.")


if __name__ == "__main__":
    main()
