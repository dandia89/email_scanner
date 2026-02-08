const EMAILS = [
  {
    subject: "Re: Your late response",
    from: "Alex <alex@example.com>",
    date: "Feb 5, 2026",
    body:
`This is ridiculous.

You never respond on time and it's getting really frustrating.
If you can't handle basic communication then maybe you're not the right person for this.

Fix this ASAP and stop wasting my time.`
  },
  {
    subject: "Project update needed",
    from: "Morgan <morgan@example.com>",
    date: "Feb 4, 2026",
    body:
`I'm frustrated this is still not done.

I asked for a clear update last week. What is going on?
This keeps slipping and it makes us look bad.

Send me the real status and what you're doing to prevent this again.`
  },
  {
    subject: "Invoice issue",
    from: "Taylor <taylor@example.com>",
    date: "Feb 2, 2026",
    body:
`You messed this up again.

The invoice is incorrect and now accounting is blocked.
This is unacceptable. I need it corrected today.

Don't let this happen again.`
  }
];

const els = {
  subject: document.getElementById("subject"),
  meta: document.getElementById("meta"),
  body: document.getElementById("emailBody"),
  overlay: document.getElementById("overlay"),
  summary: document.getElementById("summary"),
  rewrite: document.getElementById("rewrite"),
  btnReveal: document.getElementById("btnReveal"),
  btnRewrite: document.getElementById("btnRewrite"),
  btnSummarize: document.getElementById("btnSummarize"),
  autoCover: document.getElementById("autoCover"),
  autoGenerate: document.getElementById("autoGenerate"),
};

let currentEmailIndex = 0;

function setActiveEmail(i) {
  currentEmailIndex = i;
  const email = EMAILS[i];

  // Update list UI
  document.querySelectorAll(".email-item").forEach(btn => {
    btn.classList.toggle("active", Number(btn.dataset.email) === i);
  });

  // Render email
  els.subject.textContent = email.subject;
  els.meta.textContent = `${email.from} • ${email.date}`;
  els.body.textContent = email.body;

  // Reset panel
  els.summary.textContent = "—";
  els.rewrite.textContent = "—";

  // Cover by default (if enabled)
  if (els.autoCover.checked) {
    els.overlay.style.display = "flex";
  } else {
    els.overlay.style.display = "none";
  }

  if (els.autoGenerate.checked) {
    generateAll();
  }
}

function revealOriginal() {
  els.overlay.style.display = "none";
}

function generateAll() {
  const text = EMAILS[currentEmailIndex].body;
  els.summary.textContent = mockSummarize(text);
  els.rewrite.textContent = mockRewrite(text);
}

function mockSummarize(text) {
  // Ultra-simple “facts only” approach: strip emotion words and shorten.
  const lines = text.split("\n").map(l => l.trim()).filter(Boolean);
  const key = lines
    .filter(l => !/ridiculous|unacceptable|wasting my time|messed up|frustrat/i.test(l))
    .slice(0, 3);

  const asks = lines.filter(l => /need|send|fix|correct|update|asap|today/i.test(l)).slice(0, 2);

  const summaryParts = [];
  if (key.length) summaryParts.push("Context: " + key.join(" "));
  if (asks.length) summaryParts.push("Request: " + asks.join(" "));

  return summaryParts.join("\n\n") || "Context: (No clear facts detected)\n\nRequest: (No clear ask detected)";
}

function mockRewrite(text) {
  // Simple tone transformer: remove insults/threats, convert to firm + polite.
  let t = text;

  const replacements = [
    [/This is ridiculous\.?/gi, "I’m concerned about the situation."],
    [/You never respond on time/gi, "Response times have been slower than expected"],
    [/stop wasting my time\.?/gi, "and I’d like us to use time efficiently."],
    [/If you can't handle basic communication then maybe you're not the right person for this\.?/gi,
      "Reliable communication is important for this work, and I need clarity on whether you can meet that expectation."],
    [/You messed this up again\.?/gi, "It looks like there’s an issue again."],
    [/This is unacceptable\.?/gi, "This is causing a problem on our side."],
    [/Don't let this happen again\.?/gi, "Please also share what you’ll change to prevent a repeat."],
    [/Fix this ASAP/gi, "Please address this as soon as possible"],
    [/today/gi, "by end of day if possible"],
    [/Send me the real status/gi, "Please send me the current status"],
    [/What is going on\?/gi, "Can you clarify what’s causing the delay?"],
  ];

  for (const [r, s] of replacements) t = t.replace(r, s);

  // Clean up: remove extra blank aggression lines, add a polite close
  t = t.trim();
  if (!/thank(s| you)/i.test(t)) {
    t += "\n\nThank you.";
  }
  return t;
}

// Wire events
document.querySelectorAll(".email-item").forEach(btn => {
  btn.addEventListener("click", () => setActiveEmail(Number(btn.dataset.email)));
});

els.btnReveal.addEventListener("click", revealOriginal);
els.btnRewrite.addEventListener("click", () => {
  els.rewrite.textContent = mockRewrite(EMAILS[currentEmailIndex].body);
});
els.btnSummarize.addEventListener("click", () => {
  els.summary.textContent = mockSummarize(EMAILS[currentEmailIndex].body);
});

// Start
setActiveEmail(0);
