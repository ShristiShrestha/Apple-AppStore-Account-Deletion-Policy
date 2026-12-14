/* ieee_software-appstore-acc-del dashboard */
(function () {
  const { h, fmt, card, tiles, barChart, columnChart, heatmap, table, chips, select, subtabs, markdown, plainToMarkdown, docList, countBy, mean, clear, icon, yesNo } = Kit;

  const yes = (a, k) => a[k] === true;
  const count = (apps, k) => apps.filter((a) => yes(a, k)).length;
  const ofN = (apps) => (v) => `${fmt(v)} of ${apps.length}`;
  const flag = (v) => yesNo(v);
  const titled = (ic, text, ...rest) => h("section", { class: "card" }, h("h3", { class: "card-title" }, icon(ic), text), ...rest);
  const flagCol = (key, label) => ({ key, label, center: true, render: (r) => flag(r[key]), format: flagText, sortValue: (r) => (r[key] === true ? 1 : r[key] === false ? 0 : null) });
  const flagText = (v) => (v === true ? "Yes" : v === false ? "No" : "");

  const MECHANISMS = [["m_inApp", "Entirely in the app"], ["m_privacyForm", "Privacy request form"], ["m_emailLink", "Email confirmation link"], ["m_sendEmail", "Send (or reply to) an email"], ["m_privacyPolicy", "Link to privacy policy"], ["m_callSupport", "Call customer support"]];
  const DARK = [["dp_hiddenInfo", "Hidden information"], ["dp_nudging", "Nudging (interface interference)"], ["dp_confirmshaming", "Confirmshaming"], ["dp_hardToFind", "Hard to find"], ["dp_discrimination", "Discrimination"], ["dp_redirection", "Attention redirection"]];
  const DARK_SUB = [
    ["hi_generic", "Hidden info: only generic consequences"], ["ng_aesthetic", "Nudging: aesthetic (font, colour, size)"], ["ng_spatial", "Nudging: spatial placement"],
    ["cs_button", "Confirmshaming: button text"], ["cs_visual", "Confirmshaming: visuals / emojis"], ["hf_location", "Hard to find: unexpected location"],
    ["hf_name", "Hard to find: unexpected name"], ["hf_clicks", "Hard to find: too many clicks"], ["ar_emailConfirm", "Redirection: email confirmation"],
    ["ar_renamed", "Redirection: renamed to data deletion"], ["ar_emailReply", "Redirection: email reply"], ["ar_noInApp", "Redirection: no in-app request"]];
  const INFO = [["i_consequences", "What will be deleted (consequences)"], ["i_when", "When it will be deleted"], ["i_recommendations", "Recommendations before deleting"], ["i_links", "Links to privacy policy / FAQs"], ["i_undo", "Grace period or ways to cancel"], ["i_steps", "Steps involved (instructions)"], ["i_alternatives", "Alternatives (deactivate, hide)"], ["i_notify", "How the user will be notified"]];
  const STEPS = [["s_confirm", "Confirm the action"], ["s_verify", "Verify the account (password, code, sign-in)"], ["s_reasons", "Give a reason for leaving"], ["reasonRequired", "Reason is required"], ["otherElaborate", "‘Other’ reason must be explained"]];
  const ACK_IN = [["a_logsOut", "Logs the user out automatically"], ["a_toast", "Shows a toast or confirmation page"], ["a_relogin", "Allows logging in again"], ["a_reactivates", "Logging in again reactivates the account"], ["a_resignup", "Allows signing up again after a failed login"]];
  const ACK_MAIL = [["e_receipt", "Sends an email receipt"], ["e_cancel", "Email offers a way to cancel"], ["e_contact", "Email gives contact information"], ["e_what", "Email says what will be deleted"], ["e_when", "Email says when it will be deleted"], ["e_links", "Email links to privacy policy / FAQs"], ["e_notify", "Email says how the user will be notified"]];

  function flagBars(el, apps, defs, o) {
    const sorted = o.keepOrder ? defs : defs.slice().sort((a, b) => count(apps, b[0]) - count(apps, a[0]));
    barChart(el, Object.assign({ categories: sorted.map((d) => d[1]), series: [{ name: "Apps", values: sorted.map((d) => count(apps, d[0])) }], max: apps.length, format: ofN(apps), tickFormat: (t) => fmt(t), categoryLabel: "Feature", labelWidth: 340 }, o));
  }
  function dist(apps, key) {
    const vals = apps.map((a) => a[key]).filter((v) => typeof v === "number");
    const max = Math.max(...vals);
    const cats = Array.from({ length: max + 1 }, (_, i) => String(i));
    return { cats, values: cats.map((c) => vals.filter((v) => v === +c).length) };
  }
  function grid2(el, cls = "cols-2") { const g = h("div", { class: "grid " + cls }); el.appendChild(g); return () => { const c = card(null); g.appendChild(c); return c; }; }
  const median = (arr) => { const v = arr.filter((x) => typeof x === "number").sort((a, b) => a - b); return v.length ? (v.length % 2 ? v[(v.length - 1) / 2] : (v[v.length / 2 - 1] + v[v.length / 2]) / 2) : null; };

  /* ---------------- Overview ---------------- */
  function overview(el, { apps, meta }) {
    const n = apps.length;
    tiles(el, [
      { icon: "apps", label: "Apps analyzed", value: n, note: `in ${meta.categories.length} categories` },
      { icon: "phone", label: "Request entirely in the app", value: count(apps, "m_inApp"), note: `of ${n}` },
      { icon: "tap", label: "Median taps to find the option", value: fmt(median(apps.map((a) => a.clicksToFind))), note: `mean ${fmt(mean(apps.map((a) => a.clicksToFind)), 1)}` },
      { icon: "alert", label: "Apps with ≥ 1 dark pattern", value: apps.filter((a) => (a.darkPatterns || 0) > 0).length, note: `of ${n}` },
      { icon: "mail", label: "Send an email receipt", value: count(apps, "e_receipt"), note: `of ${n}` },
    ]);
    const grid = h("div", { class: "grid side" });
    el.appendChild(grid);
    const charts = h("div", { class: "stack" });
    const readme = titled("info", "README", markdown(plainToMarkdown(meta.overview)), h("h3", { class: "card-title", style: { marginTop: "1em" } }, icon("folder"), "App analysis data"), markdown(meta.readme, { link: () => null }));
    grid.append(charts, readme);
    const add = () => { const c = card(null); charts.appendChild(c); return c; };
    flagBars(add(), apps, DARK, { title: "Dark patterns found in the deletion flow", subtitle: "Apps showing each pattern type. One app can show several." });
    flagBars(add(), apps, MECHANISMS, { title: "How users submit the deletion request", subtitle: "Mechanism used by each app. Some apps offer more than one." });
  }

  /* ---------------- Discovery ---------------- */
  function discovery(el, { apps, meta }) {
    const cats = meta.categories;
    subtabs(el, [
      { id: "charts", label: "Charts", icon: "bars", render(p) {
        const add = grid2(p);
        const labels = countBy(apps, (a) => a.label);
        barChart(add(), { title: "What the option is called", subtitle: "Label of the account deletion element.", categories: labels.map((x) => `“${x[0]}”`), series: [{ name: "Apps", values: labels.map((x) => x[1]) }], categoryLabel: "Label" });
        const d = dist(apps, "clicksToFind");
        columnChart(add(), { title: "Taps from the home screen to the option", subtitle: "Taps needed to reach the account deletion option.", categories: d.cats.slice(1), values: d.values.slice(1), xTitle: "Taps", valueLabel: "Apps", categoryLabel: "Taps" });
        const first = countBy(apps, (a) => a.firstScreen || "Not recorded");
        barChart(add(), { title: "First screen on the path", subtitle: "Where the path to the option starts.", categories: first.map((x) => x[0]), series: [{ name: "Apps", values: first.map((x) => x[1]) }] });
        barChart(add(), { title: "Mean taps by category", subtitle: "Mean taps to reach the option, 5 apps per category.", categories: cats, series: [{ name: "Mean taps", values: cats.map((c) => mean(apps.filter((a) => a.category === c).map((a) => a.clicksToFind))) }], format: (v) => fmt(v, 1), categoryLabel: "Category" });
      } },
      { id: "paths", label: "Navigation paths", icon: "compass", count: apps.length, render(p) {
        const c = card(null, h("p", { class: "muted small", text: "Breadcrumb from the entry point to the screen with the option. ‘Uncommon’ is how unusual the researchers found the location." }));
        p.appendChild(c);
        table(c, {
          caption: "Navigation paths", pageSize: 15,
          columns: [{ key: "name", label: "App" }, { key: "category", label: "Category" }, { key: "navPath", label: "Path (entry < … < option)", wrap: true }, { key: "clicksToFind", label: "Taps", num: true }, { key: "uncommonLevel", label: "Uncommon" }, { key: "navRemark", label: "Remark", wrap: true }],
          rows: apps, filters: [{ key: "category", label: "Category", options: cats }],
        });
      } },
    ], { key: "discovery" });
  }

  /* ---------------- Deletion flow ---------------- */
  function flow(el, { apps }) {
    const add = grid2(el, "cols-3");
    flagBars(add(), apps, MECHANISMS, { title: "Where the request is submitted", subtitle: "Apps using each mechanism." });
    const ver = countBy(apps, (a) => (a.verification || "not coded").replace(/\s+/g, " ").trim());
    barChart(add(), { title: "How the request is collected and verified", subtitle: "Classification from the pattern analysis.", categories: ver.map((x) => x[0]), series: [{ name: "Apps", values: ver.map((x) => x[1]) }] });
    flagBars(add(), apps, STEPS, { title: "Steps between the option and the request", subtitle: "Apps that include each step.", keepOrder: true });
    const d = dist(apps, "steps");
    columnChart(add(), { title: "Number of intermediate steps", subtitle: "Confirm + verify + give a reason.", categories: d.cats, values: d.values, xTitle: "Steps", valueLabel: "Apps", categoryLabel: "Steps" });
    const ui = countBy(apps, (a) => a.consentUI || null);
    barChart(add(), { title: "How users confirm the action", subtitle: "Consent interface (apps that ask for confirmation).", categories: ui.map((x) => x[0]), series: [{ name: "Apps", values: ui.map((x) => x[1]) }] });
    const cred = countBy(apps, (a) => (a.credentialType ? a.credentialType.toLowerCase().replace(/\s+/g, " ") : null)).slice(0, 10);
    barChart(add(), { title: "Credentials asked for", subtitle: "Most common forms of account verification.", categories: cred.map((x) => x[0]), series: [{ name: "Apps", values: cred.map((x) => x[1]) }] });
    flagBars(add(), apps, [["opensBrowser", "Opens the mobile browser"], ["switchesApps", "Requires switching apps"]], { title: "Leaving the app", subtitle: "Flows that send users out of the app." });
  }

  /* ---------------- Information ---------------- */
  function information(el, { apps }) {
    subtabs(el, [
      { id: "charts", label: "Charts", icon: "bars", render(p) {
        const add = grid2(p);
        flagBars(add(), apps, INFO, { title: "Information given before deleting", subtitle: "Apps that tell users each of the 8 types." });
        const d = dist(apps, "infoCount");
        columnChart(add(), { title: "Information types per app", subtitle: "How many of the 8 types each app gives.", categories: d.cats, values: d.values, xTitle: "Types given", valueLabel: "Apps", categoryLabel: "Types" });
        const kind = countBy(apps, (a) => a.deletionKind ? a.deletionKind.toLowerCase() : null);
        barChart(add(), { title: "How deletion is described", subtitle: "Kind of deletion stated by apps that explain the consequences.", categories: kind.map((x) => x[0]), series: [{ name: "Apps", values: kind.map((x) => x[1]) }] });
        const period = countBy(apps, (a) => a.completionPeriod || null);
        barChart(add(), { title: "Stated time to complete deletion", subtitle: "Apps that state when deletion will happen.", categories: period.map((x) => x[0]), series: [{ name: "Apps", values: period.map((x) => x[1]) }] });
      } },
      { id: "table", label: "What each app says", icon: "table", count: apps.length, render(p) {
        const c = card(null); p.appendChild(c);
        table(c, {
          caption: "Information given to users", pageSize: 10,
          columns: [{ key: "name", label: "App" }, { key: "infoCount", label: "Types", num: true }, { key: "deletionKind", label: "Kind" }, { key: "consequencesRemark", label: "Consequences shown", wrap: true }, { key: "completionPeriod", label: "Completion time" }, { key: "graceLength", label: "Grace period" }, { key: "cancelRemark", label: "How to cancel", wrap: true }],
          rows: apps,
        });
      } },
    ], { key: "information" });
  }

  /* ---------------- Acknowledgement ---------------- */
  function acknowledgement(el, { apps }) {
    subtabs(el, [
      { id: "charts", label: "Charts", icon: "bars", render(p) {
        const add = grid2(p);
        flagBars(add(), apps, ACK_IN, { title: "In the app, after the request", subtitle: "Apps showing each behaviour.", keepOrder: true });
        flagBars(add(), apps, ACK_MAIL, { title: "Email acknowledgement", subtitle: "Receipts sent outside the app, and what they include.", keepOrder: true });
      } },
      { id: "table", label: "Per app", icon: "table", count: apps.length, render(p) {
        const c = card(null, h("p", { class: "muted small" }, icon("check", { class: "yn yes" }), " yes  ", icon("cross", { class: "yn no" }), " no  – not recorded")); p.appendChild(c);
        table(c, {
          caption: "Acknowledgement per app", pageSize: 12,
          columns: [{ key: "name", label: "App" }, flagCol("a_logsOut", "Logs out"), flagCol("a_toast", "Toast"), flagCol("a_relogin", "Re-login"), flagCol("a_reactivates", "Reactivates"), flagCol("e_receipt", "Email"),
            { key: "reloginInterface", label: "Re-login interface", wrap: true }, { key: "ackRemark", label: "Remark", wrap: true }],
          rows: apps,
        });
      } },
    ], { key: "ack" });
  }

  /* ---------------- Dark patterns ---------------- */
  function dark(el, { apps, meta }) {
    const cats = meta.categories;
    subtabs(el, [
      { id: "charts", label: "Charts", icon: "bars", render(p) {
        const add = grid2(p);
        flagBars(add(), apps, DARK, { title: "Dark pattern types", subtitle: "Apps showing each type." });
        flagBars(add(), apps, DARK_SUB, { title: "Specific tactics", subtitle: "Sub-codes under each type." });
        const d = dist(apps, "darkPatterns");
        columnChart(add(), { title: "Number of pattern types per app", subtitle: "How many of the 6 types each app shows.", categories: d.cats, values: d.values, xTitle: "Pattern types in the app", valueLabel: "Apps", categoryLabel: "Types" });
        const byCat = cats.map((c) => apps.filter((a) => a.category === c));
        const hm = add(); hm.classList.add("span-all");
        heatmap(hm, {
          title: "Dark pattern types by category",
          subtitle: "Each cell: how many of the category's 5 apps show that pattern type. Last column: apps with at least one.",
          rows: cats, rowLabel: "Category", cols: DARK.map((x) => x[1].replace(" (interface interference)", "")),
          values: byCat.map((list) => DARK.map(([k]) => count(list, k))), max: 5, unit: "of 5 apps",
          rowTotals: { label: "Any pattern", values: byCat.map((list) => list.filter((a) => (a.darkPatterns || 0) > 0).length), format: (v) => `${v} of 5` },
          legendLabel: "Apps:", legendLabelHigh: "",
        });
      } },
      { id: "table", label: "Researcher descriptions", icon: "list", count: apps.filter((a) => (a.darkPatterns || 0) > 0 || a.darkRemark).length, render(p) {
        const c = card(null, h("p", { class: "muted small", text: "How each pattern showed up in the interface." })); p.appendChild(c);
        table(c, {
          caption: "Dark pattern descriptions", pageSize: 10,
          columns: [{ key: "name", label: "App" }, { key: "category", label: "Category" }, { key: "darkPatterns", label: "Types", num: true },
            { key: "types", label: "Patterns", sortable: false, render: (r) => chips(DARK.filter((x) => yes(r, x[0])).map((x) => x[1])), text: (r) => DARK.filter((x) => yes(r, x[0])).map((x) => x[1]).join(" ") },
            { key: "darkRemark", label: "Description", wrap: true }],
          rows: apps.filter((a) => (a.darkPatterns || 0) > 0 || a.darkRemark), filters: [{ key: "category", label: "Category", options: cats }],
        });
      } },
    ], { key: "dark" });
  }

  /* ---------------- App explorer: list on the left, record on the right ---------------- */
  function explorer(el, { apps, meta, notes }) {
    const state = { name: (location.hash.split("/")[1] && decodeURIComponent(location.hash.split("/")[1])) || apps[0].name };
    const grid = h("div", { class: "grid side" });
    el.appendChild(grid);
    const c = card(null);
    const detail = h("div", { class: "stack" });
    grid.append(c, detail);
    const pick = (name) => { state.name = name; history.replaceState(null, "", `#apps/${encodeURIComponent(name)}`); list.refresh(); draw(); };
    const list = table(c, {
      caption: "Apps", pageSize: 15,
      columns: [{ key: "name", label: "App" }, { key: "category", label: "Category" }, { key: "darkPatterns", label: "Dark patterns", num: true }],
      rows: apps, filters: [{ key: "category", label: "Category", options: meta.categories }],
      isSelected: (r) => r.name === state.name,
      onRowClick: (r) => pick(r.name),
    });
    function kv(pairs) {
      return h("dl", { class: "kv" }, pairs.filter(([, v]) => v !== null && v !== undefined && v !== "").map(([k, v]) => [h("dt", { text: k }), h("dd", null, typeof v === "boolean" ? flag(v) : v instanceof Node ? v : String(v))]));
    }
    function draw() {
      clear(detail);
      const a = apps.find((x) => x.name === state.name) || apps[0];
      detail.appendChild(h("h3", { class: "card-title", style: { fontSize: "1.25rem", margin: 0 } }, icon("phone"), a.name, h("span", { class: "chip", text: a.category })));
      tiles(detail, [{ icon: "tap", label: "Taps to find", value: a.clicksToFind ?? "–" }, { icon: "list", label: "Intermediate steps", value: a.steps ?? "–" }, { icon: "info", label: "Info types given", value: a.infoCount ?? "–", note: "of 8" }, { icon: "alert", label: "Dark pattern types", value: a.darkPatterns ?? "–", note: "of 6" }]);
      const own = notes.issues.filter((n) => n.app === a.name).concat(notes.completion.filter((n) => n.app === a.name).map((n) => Object.assign({}, n, { note: "Completion email: " + n.note })));
      subtabs(detail, [
        { id: "discovery", label: "Discovery & request", icon: "compass", render(p) {
          const g = h("div", { class: "grid cols-2" }); p.appendChild(g);
          g.appendChild(titled("compass", "Discovery", kv([["Option label", a.label], ["Path", a.navPath], ["First screen", a.firstScreen], ["Uncommon level", a.uncommonLevel], ["Remark", a.navRemark]])));
          g.appendChild(titled("trash", "Submitting the request", kv([["Mechanisms", chips(MECHANISMS.filter((m) => yes(a, m[0])).map((m) => m[1]))], ["Flow", a.flow], ["Collection / verification", a.verification], ["Opens browser", a.opensBrowser], ["Confirm step", a.s_confirm], ["Confirmation", a.confirmRemark], ["Account verification", a.s_verify], ["Verification detail", a.verifyRemark], ["Asks for reason", a.s_reasons], ["Reason required", a.reasonRequired], ["Reason remark", a.reasonRemark], ["Notes", a.mechanismRemark || a.mechanismNotes]])));
        } },
        { id: "info", label: "Information & acknowledgement", icon: "info", render(p) {
          const g = h("div", { class: "grid cols-2" }); p.appendChild(g);
          g.appendChild(titled("info", "Information given", kv(INFO.map(([k, l]) => [l, a[k]]).concat([["Kind of deletion", a.deletionKind], ["Consequences shown", a.consequencesRemark], ["Completion time", a.completionPeriod], ["Grace period", a.graceLength], ["How to cancel", a.cancelRemark], ["Recommendations", a.recommendationsRemark], ["Alternatives", a.alternativesRemark], ["Why little info", a.infoRemark]]))));
          g.appendChild(titled("bell", "Acknowledgement", kv(ACK_IN.concat(ACK_MAIL).map(([k, l]) => [l, a[k]]).concat([["Re-login interface", a.reloginInterface], ["Remark", a.ackRemark], ["Email remark", a.emailRemark]]))));
        } },
        { id: "dark", label: "Dark patterns & notes", icon: "alert", render(p) {
          const g = h("div", { class: "grid cols-2" }); p.appendChild(g);
          g.appendChild(titled("alert", "Dark patterns", kv(DARK.map(([k, l]) => [l, a[k]]).concat([["Tactics", chips(DARK_SUB.filter((x) => yes(a, x[0])).map((x) => x[1]))], ["Verification method", a.verifyMethod], ["Description", a.darkRemark]]))));
          g.appendChild(titled("clipboard", "Notes", own.length ? h("ul", null, own.map((n) => h("li", { text: n.note }))) : h("p", { class: "empty", text: "No notes for this app." })));
        } },
      ], { key: "app-detail" });
    }
    draw();
  }

  /* ---------------- Notes & documents ---------------- */
  function documents(el, { notes }) {
    subtabs(el, [
      { id: "issues", label: "Deletion issues", icon: "alert", count: notes.issues.length, render(p) {
        const c1 = card(null); p.appendChild(c1);
        table(c1, { caption: "Deletion issues", search: false, columns: [{ key: "app", label: "App" }, { key: "category", label: "Category" }, { key: "note", label: "Issue", wrap: true }], rows: notes.issues });
      } },
      { id: "completion", label: "Completion messages", icon: "mail", count: notes.completion.length, render(p) {
        const c2 = card(null); p.appendChild(c2);
        table(c2, { caption: "Completion messages", search: false, columns: [{ key: "app", label: "App" }, { key: "category", label: "Category" }, { key: "note", label: "Message received", wrap: true }], rows: notes.completion });
      } },
      { id: "docs", label: "Documents", icon: "docs", render(p) {
        p.appendChild(card(null, h("p", { class: "muted small", text: "The interview transcripts are condensed: the consent section is removed and app-domain details are left out to keep apps anonymous." }),
          docList([["Interview transcripts (PDF)", "files/interview-transcripts.pdf"], ["Consent form (PDF)", "files/consent-form.pdf"], ["Recruitment email (PDF)", "files/recruitment-email.pdf"], ["Complete supplementary data (.zip)", "files/supplement-data.zip"]])));
      } },
    ], { key: "documents" });
  }

  Kit.boot({
    title: "Account deletion in the App Store",
    sections: [
      { id: "overview", label: "Overview", icon: "home", data: ["apps", "meta"], render: overview },
      { id: "discovery", label: "Discovery", icon: "compass", data: ["apps", "meta"], render: discovery },
      { id: "flow", label: "Deletion flow", icon: "trash", data: ["apps"], render: flow },
      { id: "information", label: "Information", icon: "info", data: ["apps"], render: information },
      { id: "acknowledgement", label: "Acknowledgement", icon: "bell", data: ["apps"], render: acknowledgement },
      { id: "dark", label: "Dark patterns", icon: "alert", data: ["apps", "meta"], render: dark },
      { id: "apps", label: "App explorer", icon: "phone", data: ["apps", "meta", "notes"], render: explorer, keepOnSubroute: true },
      { id: "documents", label: "Notes & documents", icon: "docs", data: ["notes", "meta"], render: documents },
    ],
  });
})();
