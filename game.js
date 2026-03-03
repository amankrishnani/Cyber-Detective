/**
 * Cyber Detective - Game-based learning
 * KC7-style investigation challenges. Solve cases, find red flags, learn by playing.
 */

const homeScreen = document.getElementById("homeScreen");
const caseScreen = document.getElementById("caseScreen");
const challengeListEl = document.getElementById("challengeList");
const casesSolvedEl = document.getElementById("casesSolved");
const homeProgressTextEl = document.getElementById("homeProgressText");
const homeProgressFillEl = document.getElementById("homeProgressFill");
const rankLabelEl = document.getElementById("rankLabel");
const backBtn = document.getElementById("backBtn");
const caseTitle = document.getElementById("caseTitle");
const caseObjective = document.getElementById("caseObjective");
const caseBriefText = document.getElementById("caseBriefText");
const casePointsEl = document.getElementById("casePoints");
const findRedFlagsPhase = document.getElementById("findRedFlagsPhase");
const chooseMovePhase = document.getElementById("chooseMovePhase");
const caseSolvedPhase = document.getElementById("caseSolvedPhase");
const evidenceArea = document.getElementById("evidenceArea");
const flagsCountEl = document.getElementById("flagsCount");
const foundFlagsEl = document.getElementById("foundFlags");
const submitFlagsBtn = document.getElementById("submitFlagsBtn");
const evidenceAreaChoice = document.getElementById("evidenceAreaChoice");
const choiceButtons = document.getElementById("choiceButtons");
const choiceFeedback = document.getElementById("choiceFeedback");
const solvedMessage = document.getElementById("solvedMessage");
const solvedPointsEl = document.getElementById("solvedPoints");
const nextCaseBtn = document.getElementById("nextCaseBtn");
const examTimerEl = document.getElementById("examTimer");

// -------- Challenges (KC7-style detective cases) --------
const CHALLENGES = [
  {
    id: "phishing-email",
    title: "Case 1: The Urgent Email",
    type: "findRedFlags",
    brief: "You received this email. Investigate it. Which parts look suspicious?",
    evidence: {
      html: `<div class="email-line">From: <span class="clickable" data-flag="no">support@amazon.com</span></div>
<div class="email-line">Subject: <span class="clickable" data-flag="yes">URGENT: Your account will be LOCKED in 10 min!</span></div>
<div class="email-line email-gap"></div>
<div class="email-line">Dear Customer,</div>
<div class="email-line"><span class="clickable" data-flag="yes">Click here immediately to verify</span> or your account will be suspended.</div>
<div class="email-line"><span class="clickable" data-flag="no">We take your security seriously.</span></div>
<div class="email-line">Best, Amazon Team</div>`,
      redFlags: 2,
    },
    points: 50,
    solvedMsg: "Real companies rarely force instant panic. Urgency + a link to click = classic phishing. Always verify through the official app.",
  },
  {
    id: "otp-request",
    title: "Case 2: The Verification Code",
    type: "chooseMove",
    brief: "You get this text message. What do you do?",
    evidence: {
      text: "Hi! This is your bank. We need your 6-digit verification code to confirm your identity. Please reply with the code you just received.",
    },
    choices: [
      { text: "Reply with the code", correct: false, feedback: "Never share your OTP. Anyone who asks for it is trying to steal your account." },
      { text: "Ignore it and call your bank on the number on your card", correct: true, feedback: "Correct. Verify through the real bank, never through an incoming message." },
      { text: "Forward it to a friend to ask", correct: false, feedback: "Don't share or forward. OTPs are private. Treat any request for your code as a scam." },
    ],
    points: 60,
    solvedMsg: "Never share your OTP with anyone. Real companies never ask for it in a message.",
  },
  {
    id: "fake-sender",
    title: "Case 3: Who Sent This?",
    type: "findRedFlags",
    brief: "Check the sender. What seems wrong?",
    evidence: {
      html: `<div class="email-line">From: <span class="clickable" data-flag="yes">Amazon Support &lt;support@amaz0n-secure.com&gt;</span></div>
<div class="email-line">To: you@email.com</div>
<div class="email-line email-gap"></div>
<div class="email-line">Your order #12345 needs verification.</div>
<div class="email-line"><span class="clickable" data-flag="no">We're here to help.</span></div>
<div class="email-line"><span class="clickable" data-flag="yes">Click here to confirm your payment</span> within 1 hour or the order is cancelled.</div>`,
      redFlags: 2,
    },
    points: 55,
    solvedMsg: "Display names can be faked. The real address shows amaz0n (zero) and a fake domain. Always check the full sender address.",
  },
  {
    id: "usb-mystery",
    title: "Case 4: The USB Drive",
    type: "chooseMove",
    brief: "You find an unlabeled USB drive near the office entrance. What do you do?",
    evidence: { text: "A USB drive labeled 'Confidential - Salary Data'" },
    choices: [
      { text: "Plug it in to see what's on it", correct: false, feedback: "Never plug in unknown devices. They can contain malware. Attackers leave these on purpose." },
      { text: "Give it to IT or security", correct: true, feedback: "Correct. Unknown devices should be handled by trained staff." },
      { text: "Take it home to check on your personal laptop", correct: false, feedback: "Same risk at home. Don't plug it in anywhere. Report it." },
    ],
    points: 50,
    solvedMsg: "Unknown USB = unknown risk. Report it. Don't plug it in.",
  },
  {
    id: "scare-popup",
    title: "Case 5: The Virus Warning",
    type: "chooseMove",
    brief: "A popup appears: 'Your device is infected! Install this cleaner NOW!' What do you do?",
    evidence: { text: "A scary popup with a big 'FIX NOW' button" },
    choices: [
      { text: "Click Fix Now and install the cleaner", correct: false, feedback: "Fear popups are often scams. The 'cleaner' can harm your device or steal data." },
      { text: "Close the popup and use your device's built-in security", correct: true, feedback: "Correct. Use trusted tools, not popup offers." },
      { text: "Enter your card details to unlock the fix", correct: false, feedback: "Never pay for a 'fix' from a random popup. It's a scam." },
    ],
    points: 55,
    solvedMsg: "Fear-based popups are scams. Close them. Use your real security tools.",
  },
  {
    id: "public-wifi",
    title: "Case 6: Cafe Wi-Fi",
    type: "chooseMove",
    brief: "You're at a cafe with free Wi-Fi. You need to check your bank balance. What do you do?",
    evidence: { text: "Laptop connected to 'Cafe-Free-WiFi'" },
    choices: [
      { text: "Log in to your bank on the cafe Wi-Fi", correct: false, feedback: "Public Wi-Fi is risky for banking. Others on the network could intercept your data." },
      { text: "Use your mobile data instead", correct: true, feedback: "Correct. Mobile data or a trusted VPN before sensitive logins." },
      { text: "Ask the person next to you if the Wi-Fi is safe", correct: false, feedback: "Strangers can't verify network safety. Use mobile data or VPN." },
    ],
    points: 50,
    solvedMsg: "Use mobile data or a trusted VPN for banking on the go. Public Wi-Fi is for low-risk browsing.",
  },
  {
    id: "password-pick",
    title: "Case 7: The Password Choice",
    type: "chooseMove",
    brief: "Which password is stronger for a new account?",
    evidence: { text: "Creating a new account" },
    choices: [
      { text: "Summer2026", correct: false, feedback: "Short and predictable. Easy to guess." },
      { text: "River-Lemon-Candle-92", correct: true, feedback: "Long passphrase. Much harder to guess. Length beats symbols." },
      { text: "P@ssw0rd!", correct: false, feedback: "Common pattern. Attackers try these first." },
    ],
    points: 40,
    solvedMsg: "Long, unique passphrases beat short clever ones. Use a different one for each account.",
  },
  {
    id: "attachment-macro",
    title: "Case 8: The Invoice Attachment",
    type: "chooseMove",
    brief: "You get an email from an unknown sender with an attached 'invoice.pdf' that asks you to enable macros to view it. What do you do?",
    evidence: { text: "Attachment: invoice.pdf — 'Enable macros to view content'" },
    choices: [
      { text: "Enable macros and open it", correct: false, feedback: "Macros in files from unknown senders can run malware. Don't enable." },
      { text: "Don't enable macros; verify the sender first", correct: true, feedback: "Correct. Unknown sender + macro request = high risk." },
      { text: "Forward it to IT and open it anyway", correct: false, feedback: "Don't open it. Verify the sender through a trusted channel first." },
    ],
    points: 60,
    solvedMsg: "Unknown sender + macro request = don't enable. Verify first.",
  },
];

// -------- Adaptive Exam Engine (100+ question pool) --------
const EXAM_TOTAL_QUESTIONS = 10;
const CHALLENGE_TOPIC_MAP = {
  "phishing-email": "phishing",
  "otp-request": "otp",
  "fake-sender": "sender",
  "usb-mystery": "usb",
  "scare-popup": "popup",
  "public-wifi": "wifi",
  "password-pick": "password",
  "attachment-macro": "macro",
};

function pickDistractors(pool, correct, count = 3) {
  return shuffle(pool.filter((item) => item !== correct)).slice(0, count);
}

let questionId = 1;
function makeQuestion({ q, correctAnswer, distractors, topic, difficulty }) {
  const choices = shuffle([correctAnswer, ...distractors]);
  return {
    id: `q-${questionId++}`,
    q,
    choices,
    correct: choices.indexOf(correctAnswer),
    topic,
    difficulty,
  };
}

function buildQuestionBank() {
  const bank = [];

  const topics = [
    {
      topic: "phishing",
      actionDistractors: [
        "Click the link quickly before the account closes",
        "Reply with account details to prove identity",
        "Forward the message to friends first",
        "Call the number inside the same message",
      ],
      riskDistractors: [
        "The message uses a greeting",
        "The text includes a company logo",
        "It was sent in the morning",
        "The message has short sentences",
      ],
      scenarios: [
        { prompt: "You receive 'Verify now in 5 minutes or account disabled.'", bestAction: "Ignore the link and check your account in the official app", mainRisk: "Urgency pressure to force fast action" },
        { prompt: "An email says your package is held unless you confirm details now.", bestAction: "Go to the courier website/app directly instead of using the email link", mainRisk: "A demand to click immediately to avoid loss" },
        { prompt: "A text says your tax refund is waiting and expires today.", bestAction: "Log in from the official tax portal, not from the text", mainRisk: "Time-limited threat designed to panic you" },
        { prompt: "A gaming platform message says 'Win reward, verify now' with a short link.", bestAction: "Do not open the short link; verify rewards in your real account dashboard", mainRisk: "Suspicious short link with urgent reward bait" },
        { prompt: "An email says your cloud files will be deleted in 30 minutes.", bestAction: "Open cloud settings from your saved bookmark and verify there", mainRisk: "Threat of immediate deletion to rush decisions" },
        { prompt: "A social media DM says your profile will be suspended unless you confirm now.", bestAction: "Ignore the DM and check account alerts from the official app", mainRisk: "Fake support message using fear and urgency" },
        { prompt: "A message says your salary transfer failed and asks for instant confirmation.", bestAction: "Contact payroll or bank through trusted contact details", mainRisk: "Pressure to act quickly before verifying source" },
      ],
    },
    {
      topic: "otp",
      actionDistractors: [
        "Share the OTP if they know your name",
        "Share only the first 3 digits",
        "Send OTP and change password later",
        "Read OTP over a phone call for verification",
      ],
      riskDistractors: [
        "The code has 6 digits",
        "The message has polite language",
        "The sender used your first name",
        "The message arrived at night",
      ],
      scenarios: [
        { prompt: "A caller claims to be from your bank and asks for the OTP you just got.", bestAction: "Never share the OTP and hang up; call the bank directly", mainRisk: "Request for a one-time code from an incoming call" },
        { prompt: "A support chat says they need your login code to unlock your account.", bestAction: "Do not share the code; use official recovery options", mainRisk: "Any request for OTP is a direct account-takeover risk" },
        { prompt: "A payment app message asks for OTP to reverse a failed transfer.", bestAction: "Refuse and contact payment app support from inside the app", mainRisk: "Scammers pretending to help while stealing OTP" },
        { prompt: "Someone says they sent money by mistake and needs your verification code.", bestAction: "Never send OTP to anyone; report and block", mainRisk: "Social engineering to obtain verification code" },
        { prompt: "An email says 'Security team needs your OTP for audit compliance.'", bestAction: "Ignore and report phishing; OTP should stay private", mainRisk: "False authority asking for sensitive authentication code" },
        { prompt: "You get a fake delivery call asking OTP to 'confirm address'.", bestAction: "Do not disclose OTP and verify delivery from official tracking page", mainRisk: "Unrelated service asking for security code" },
        { prompt: "A friend account on social media asks OTP for emergency login help.", bestAction: "Do not share OTP; confirm friend identity through another channel", mainRisk: "Compromised account tricking you to reveal code" },
      ],
    },
    {
      topic: "sender",
      actionDistractors: [
        "Trust it because the display name looks familiar",
        "Reply directly to verify if they are real",
        "Open attachments first, verify later",
        "Save sender as contact immediately",
      ],
      riskDistractors: [
        "The message has a subject line",
        "The sender used your email correctly",
        "There are no spelling mistakes",
        "It mentions your recent order",
      ],
      scenarios: [
        { prompt: "Email display name says 'Amazon Team' but address is amaz0n-secure.com.", bestAction: "Check full domain and avoid links from lookalike addresses", mainRisk: "Lookalike domain using character substitution" },
        { prompt: "Message says 'Microsoft Billing' but sender domain is micro-softverify.net.", bestAction: "Treat as suspicious and verify through official Microsoft portal", mainRisk: "Brand impersonation via unofficial domain" },
        { prompt: "A college notice email comes from student-help@univ-support.org.", bestAction: "Verify with your college portal before acting", mainRisk: "Sender domain does not match official institution domain" },
        { prompt: "A bank alert arrives from secure-alerts@bank-update-mail.com.", bestAction: "Do not trust email domain; contact bank via card number", mainRisk: "Untrusted sender domain pretending to be a bank" },
        { prompt: "An HR email asks urgent form submission from hrteam@company-payroll.io.", bestAction: "Verify sender through internal directory before opening links", mainRisk: "Corporate role spoofing through external domain" },
        { prompt: "A shipping email appears legit but reply-to points to random free-mail address.", bestAction: "Avoid replying and use official customer support website", mainRisk: "Mismatched reply-to address is a spoofing indicator" },
        { prompt: "A security warning comes from admin@support-account-check.com.", bestAction: "Treat as suspicious and confirm via official account center", mainRisk: "Generic suspicious domain unrelated to real service" },
      ],
    },
    {
      topic: "usb",
      actionDistractors: [
        "Plug it in quickly to identify the owner",
        "Take it home and test on personal laptop",
        "Use office PC and disable antivirus first",
        "Copy files from it before reporting",
      ],
      riskDistractors: [
        "The USB is small",
        "The USB has a metal cover",
        "The USB has a brand logo",
        "The USB is new",
      ],
      scenarios: [
        { prompt: "You find an unlabeled USB in the office lobby.", bestAction: "Give it to IT/security without plugging it in", mainRisk: "Unknown removable media can deliver malware" },
        { prompt: "A USB labeled 'Salary Data' is left near reception.", bestAction: "Report to security and let trained staff inspect it", mainRisk: "Tempting labels are used to trigger unsafe curiosity" },
        { prompt: "Conference giveaway USB appears on your desk with no sender.", bestAction: "Do not connect it; hand it to IT for safe analysis", mainRisk: "Unknown source hardware can be weaponized" },
        { prompt: "A stranger asks you to print files from their USB.", bestAction: "Refuse and direct them to approved secure process", mainRisk: "External device from unknown person may be malicious" },
        { prompt: "You receive a USB by courier with no request details.", bestAction: "Verify sender first and submit device to IT inspection", mainRisk: "Unsolicited hardware packages are attack vectors" },
        { prompt: "A colleague says 'just check this USB quickly' but you are unsure source.", bestAction: "Use approved IT process instead of direct connection", mainRisk: "Even internal sharing can spread malware if source is unknown" },
        { prompt: "You spot a USB in a shared coworking printer area.", bestAction: "Leave it disconnected and notify facility/IT support", mainRisk: "Shared spaces are common places for baited USB attacks" },
      ],
    },
    {
      topic: "popup",
      actionDistractors: [
        "Click Fix Now and install the offered cleaner",
        "Enter card details to unlock cleanup",
        "Call the number on popup immediately",
        "Grant browser permissions to run full scan",
      ],
      riskDistractors: [
        "The popup uses red color",
        "The popup has an icon",
        "The popup appears at full screen",
        "The popup has bold text",
      ],
      scenarios: [
        { prompt: "Browser popup says 'Virus detected! Pay now to remove threats.'", bestAction: "Close popup and run trusted security tools manually", mainRisk: "Fear-based payment demand from untrusted popup" },
        { prompt: "A tab claims your phone is infected and asks app install.", bestAction: "Close tab and scan device with official security app", mainRisk: "Fake infection warning designed to install malware" },
        { prompt: "Popup says 'Call support now or all photos will be deleted.'", bestAction: "Ignore popup and use official support channels", mainRisk: "Scare tactic with immediate loss threat" },
        { prompt: "Website alert says your browser is outdated and requests random extension.", bestAction: "Update browser from official settings/store only", mainRisk: "Untrusted extension request from random site" },
        { prompt: "A popunder repeatedly says 'Your PC is hacked, click to recover.'", bestAction: "Close browser, clear suspicious tabs, and run system checks", mainRisk: "Persistent panic messaging to force unsafe click" },
        { prompt: "Mobile popup offers one-click malware cleaner after visiting unknown site.", bestAction: "Close it and use built-in mobile security settings", mainRisk: "Unverified cleaner app request after risky browsing" },
        { prompt: "Popup blocks page and asks admin password for emergency patch.", bestAction: "Do not enter credentials; exit and verify through official IT process", mainRisk: "Credential theft attempt disguised as emergency update" },
      ],
    },
    {
      topic: "wifi",
      actionDistractors: [
        "Log in to banking anyway because signal is strong",
        "Use public Wi-Fi for payments if website has padlock",
        "Share hotspot password with nearby strangers",
        "Disable VPN to improve speed during transactions",
      ],
      riskDistractors: [
        "The Wi-Fi name is easy to remember",
        "The place is crowded",
        "The network has free access",
        "The signal bars are full",
      ],
      scenarios: [
        { prompt: "At a cafe, you need to access online banking on free Wi-Fi.", bestAction: "Use mobile data or trusted VPN before sensitive login", mainRisk: "Public Wi-Fi can expose sensitive traffic" },
        { prompt: "Airport Wi-Fi asks no password and you need to check payroll.", bestAction: "Wait or switch to trusted mobile hotspot", mainRisk: "Open networks are unsafe for financial accounts" },
        { prompt: "Hotel Wi-Fi login page appears while you plan to update passwords.", bestAction: "Avoid password changes on public network unless VPN is active", mainRisk: "Credential updates on public Wi-Fi increase interception risk" },
        { prompt: "You need to pay bills from a coworking guest network.", bestAction: "Use personal secure connection for payments", mainRisk: "Guest networks are shared and less trusted" },
        { prompt: "A network named 'Cafe-Free-Fast' appears beside official network.", bestAction: "Avoid unknown hotspots and connect only verified network", mainRisk: "Evil twin hotspot impersonating legitimate Wi-Fi" },
        { prompt: "Friend suggests using random mall Wi-Fi for stock trading.", bestAction: "Decline and use private connection for trading", mainRisk: "Sensitive financial sessions on public networks are risky" },
        { prompt: "You must send personal ID documents from a library Wi-Fi.", bestAction: "Use mobile data or secure VPN before uploading documents", mainRisk: "Personal documents on public Wi-Fi can be intercepted" },
      ],
    },
    {
      topic: "password",
      actionDistractors: [
        "Use one password for all accounts to remember easily",
        "Reuse old password with only one extra symbol",
        "Use short password and change monthly",
        "Store passwords in plain text notes",
      ],
      riskDistractors: [
        "The password has one number",
        "The password starts with uppercase",
        "The password ends with symbol",
        "The password is easy to type quickly",
      ],
      scenarios: [
        { prompt: "You are creating a new work account password.", bestAction: "Use a long unique passphrase and store it in a password manager", mainRisk: "Short or reused passwords are easily guessed or breached" },
        { prompt: "Your old social password leaked in a breach.", bestAction: "Set a new unique password and enable multi-factor authentication", mainRisk: "Reusing breached passwords leads to account takeover" },
        { prompt: "You need passwords for 6 new apps quickly.", bestAction: "Generate unique strong passwords with a manager", mainRisk: "Password reuse spreads risk across multiple accounts" },
        { prompt: "Team chat suggests using 'Welcome2026!' as default password.", bestAction: "Reject shared default passwords and use unique credentials", mainRisk: "Common default patterns are quickly cracked" },
        { prompt: "You are tempted to save passwords in plain notes app.", bestAction: "Use encrypted password manager instead", mainRisk: "Unencrypted storage exposes all credentials if device is compromised" },
        { prompt: "A site forces password reset and you consider adding only '!'.", bestAction: "Create a completely new passphrase, not a minor variation", mainRisk: "Small variations are predictable to attackers" },
        { prompt: "You manage personal and office accounts on same browser.", bestAction: "Keep separate unique passwords for each account", mainRisk: "Single password reuse causes chained account compromise" },
      ],
    },
    {
      topic: "macro",
      actionDistractors: [
        "Enable macros to view full document content",
        "Disable antivirus and open attachment first",
        "Forward the file and open it anyway",
        "Download all attachments before verifying sender",
      ],
      riskDistractors: [
        "The attachment is a PDF",
        "The filename includes invoice number",
        "The message has formal language",
        "The attachment is under 1 MB",
      ],
      scenarios: [
        { prompt: "Unknown sender shares invoice and asks to enable macros.", bestAction: "Do not enable macros; verify sender through trusted channel", mainRisk: "Macro-enable request from unknown sender can execute malware" },
        { prompt: "Email attachment says 'Enable Content to see full report.'", bestAction: "Keep macros disabled unless file is fully verified and required", mainRisk: "Enable-content prompt is a common malware technique" },
        { prompt: "A .docm file arrives from external vendor unexpectedly.", bestAction: "Confirm request with vendor before opening any macro-enabled file", mainRisk: ".docm attachments from unexpected sources are high risk" },
        { prompt: "Shared file asks to disable protected view for urgent payment details.", bestAction: "Reject request and validate document via official workflow", mainRisk: "Bypassing protected view can run malicious embedded code" },
        { prompt: "Email says macros are needed due to 'new security update'.", bestAction: "Treat as suspicious and verify with IT/security team", mainRisk: "Fake technical excuses to trick users into enabling macros" },
        { prompt: "Project plan attachment from unknown Gmail asks editing enablement.", bestAction: "Do not enable editing/macros; request clean copy through verified source", mainRisk: "Unknown personal email with macro prompt is suspicious" },
        { prompt: "A spreadsheet requests macro activation to display order list.", bestAction: "Open safely with macros disabled and verify order via trusted system", mainRisk: "Macro activation prompt in unsolicited spreadsheet" },
      ],
    },
  ];

  topics.forEach((topicDef) => {
    topicDef.scenarios.forEach((scenario, idx) => {
      const actionDifficulty = idx % 3 === 0 ? 1 : 2;
      const riskDifficulty = idx % 2 === 0 ? 2 : 3;

      bank.push(
        makeQuestion({
          q: `${scenario.prompt} What is the safest action?`,
          correctAnswer: scenario.bestAction,
          distractors: pickDistractors(topicDef.actionDistractors, scenario.bestAction),
          topic: topicDef.topic,
          difficulty: actionDifficulty,
        }),
      );

      bank.push(
        makeQuestion({
          q: `In this situation, which risk is the biggest red flag? "${scenario.prompt}"`,
          correctAnswer: scenario.mainRisk,
          distractors: pickDistractors(topicDef.riskDistractors, scenario.mainRisk),
          topic: topicDef.topic,
          difficulty: riskDifficulty,
        }),
      );
    });
  });

  return bank;
}

const EXAM_QUESTION_BANK = buildQuestionBank();

const EXAM_PASS_PERCENT = 70;
const EXAM_MAX_ATTEMPTS = 3;
const EXAM_TIME_LIMIT_SECONDS = 300;
const STORAGE_KEY = "cyberDetective_examAttempts";

// -------- State --------
const state = {
  solvedIds: new Set(),
  currentChallengeIndex: 0,
  foundFlagIds: new Set(),
  casePoints: 0,
  caseStats: {},
};

function ensureCaseStats(challengeId) {
  if (!state.caseStats[challengeId]) {
    state.caseStats[challengeId] = {
      attempts: 0,
      wrongFlags: 0,
      wrongChoices: 0,
      solved: false,
    };
  }
  return state.caseStats[challengeId];
}

// -------- Screen Switching --------
function showScreen(screenId) {
  homeScreen.classList.remove("active");
  caseScreen.classList.remove("active");
  const examIntro = document.getElementById("examIntroScreen");
  const examScreen = document.getElementById("examScreen");
  const examResult = document.getElementById("examResultScreen");
  [homeScreen, caseScreen, examIntro, examScreen, examResult].forEach((s) => s && s.classList.remove("active"));
  const screen = document.getElementById(screenId);
  if (screen) screen.classList.add("active");
}

function hideAllPhases() {
  findRedFlagsPhase.classList.add("hidden");
  chooseMovePhase.classList.add("hidden");
  caseSolvedPhase.classList.add("hidden");
}

// -------- Render Challenge List --------
function renderChallengeList() {
  const solvedCount = state.solvedIds.size;
  const totalCount = CHALLENGES.length;
  const completion = Math.round((solvedCount / totalCount) * 100);
  const examBtn = document.getElementById("examBtn");
  const allSolved = solvedCount >= totalCount;

  casesSolvedEl.textContent = solvedCount;
  if (homeProgressTextEl) homeProgressTextEl.textContent = `${completion}%`;
  if (homeProgressFillEl) homeProgressFillEl.style.width = `${completion}%`;

  if (examBtn) {
    examBtn.disabled = !allSolved;
    examBtn.title = allSolved ? "Start your adaptive exam" : `Complete all ${totalCount} cases to unlock exam`;
    examBtn.innerHTML = allSolved
      ? `<span class="exam-btn-icon">📝</span>
         <span>Take the Cyber Safety Exam</span>
         <span class="exam-btn-hint">Adaptive quiz unlocked</span>`
      : `<span class="exam-btn-icon">🔒</span>
         <span>Exam Locked</span>
         <span class="exam-btn-hint">Complete all ${totalCount} cases first</span>`;
  }

  if (rankLabelEl) {
    let rank = "Rookie Analyst";
    if (completion >= 100) rank = "Cyber Guardian";
    else if (completion >= 75) rank = "Threat Hunter";
    else if (completion >= 40) rank = "Signal Tracker";
    rankLabelEl.textContent = rank;
  }

  challengeListEl.innerHTML = CHALLENGES.map((c, i) => {
    const done = state.solvedIds.has(c.id);
    return `
      <button class="challenge-card ${done ? "solved" : ""}" type="button" data-index="${i}">
        <span class="challenge-num">Case ${i + 1}</span>
        <h3>${c.title.replace(/^Case \d+: /, "")}</h3>
        <span class="challenge-type">${c.type === "findRedFlags" ? "🔍 Find clues" : "🎯 Make the right move"}</span>
        ${done ? '<span class="challenge-badge">Solved</span>' : ""}
      </button>
    `;
  }).join("");

  challengeListEl.querySelectorAll(".challenge-card").forEach((btn) => {
    btn.addEventListener("click", () => openChallenge(parseInt(btn.dataset.index, 10)));
  });
}

// -------- Open Challenge --------
function openChallenge(index) {
  state.currentChallengeIndex = index;
  const c = CHALLENGES[index];
  const stats = ensureCaseStats(c.id);
  stats.attempts += 1;

  caseTitle.textContent = c.title;
  caseObjective.textContent = c.type === "findRedFlags" ? "Find the red flags" : "Make the right move";
  caseBriefText.textContent = c.brief;
  casePointsEl.textContent = "0";
  state.casePoints = 0;
  state.foundFlagIds = new Set();

  hideAllPhases();

  if (c.type === "findRedFlags") {
    setupFindRedFlags(c);
  } else {
    setupChooseMove(c);
  }

  showScreen("caseScreen");
}

// -------- Find Red Flags Game --------
function setupFindRedFlags(c) {
  findRedFlagsPhase.classList.remove("hidden");
  const stats = ensureCaseStats(c.id);

  const ev = c.evidence;
  flagsCountEl.textContent = ev.redFlags;
  foundFlagsEl.innerHTML = "";
  submitFlagsBtn.disabled = true;
  submitFlagsBtn.textContent = "Find all red flags first";

  evidenceArea.innerHTML = ev.html;
  evidenceArea.className = "evidence-area evidence-email";

  let flagIndex = 0;
  evidenceArea.querySelectorAll(".clickable").forEach((el) => {
    el.classList.remove("found", "wrong");
    el.dataset.flagIndex = el.dataset.flag === "yes" ? String(flagIndex++) : "";
    el.onclick = () => onClickFlag(el);
  });

  function onClickFlag(el) {
    if (el.classList.contains("found")) return;
    const isRedFlag = el.dataset.flag === "yes";
    if (isRedFlag) {
      el.classList.add("found");
      const idx = el.dataset.flagIndex;
      state.foundFlagIds.add(idx);
      state.casePoints += 15;
      casePointsEl.textContent = state.casePoints;
      foundFlagsEl.innerHTML += `<span class="found-tag">✓ Found one</span>`;
      if (state.foundFlagIds.size >= ev.redFlags) {
        submitFlagsBtn.disabled = false;
        submitFlagsBtn.textContent = "Submit Investigation";
      }
    } else {
      el.classList.add("wrong");
      stats.wrongFlags += 1;
      state.casePoints = Math.max(0, state.casePoints - 5);
      casePointsEl.textContent = state.casePoints;
      setTimeout(() => el.classList.remove("wrong"), 600);
    }
  }

  submitFlagsBtn.onclick = () => solveCase(c);
}

// -------- Choose Move Game --------
function setupChooseMove(c) {
  chooseMovePhase.classList.remove("hidden");

  evidenceAreaChoice.innerHTML = `<p class="evidence-text">${c.evidence.text}</p>`;
  choiceFeedback.classList.add("hidden");

  choiceButtons.innerHTML = c.choices.map((opt, i) => `
    <button class="choice-btn" type="button" data-index="${i}">
      ${opt.text}
    </button>
  `).join("");

  choiceButtons.querySelectorAll(".choice-btn").forEach((btn) => {
    btn.addEventListener("click", () => onChoiceClick(c, parseInt(btn.dataset.index, 10), btn));
  });
}

function onChoiceClick(c, choiceIndex, btnEl) {
  const opt = c.choices[choiceIndex];
  const allBtns = choiceButtons.querySelectorAll(".choice-btn");
  const stats = ensureCaseStats(c.id);

  allBtns.forEach((b) => b.disabled = true);

  if (opt.correct) {
    btnEl.classList.add("correct");
    state.casePoints = c.points;
    casePointsEl.textContent = state.casePoints;
    choiceFeedback.textContent = opt.feedback;
    choiceFeedback.className = "choice-feedback correct";
    choiceFeedback.classList.remove("hidden");
    setTimeout(() => solveCase(c), 1200);
  } else {
    btnEl.classList.add("wrong");
    stats.wrongChoices += 1;
    state.casePoints = Math.max(0, (state.casePoints || 0) - 10);
    casePointsEl.textContent = state.casePoints;
    choiceFeedback.textContent = opt.feedback;
    choiceFeedback.className = "choice-feedback wrong";
    choiceFeedback.classList.remove("hidden");
    setTimeout(() => {
      btnEl.classList.remove("wrong");
      allBtns.forEach((b) => b.disabled = false);
    }, 1500);
  }
}

// -------- Solve Case --------
function solveCase(c) {
  state.solvedIds.add(c.id);
  const stats = ensureCaseStats(c.id);
  stats.solved = true;

  hideAllPhases();
  caseSolvedPhase.classList.remove("hidden");

  solvedMessage.textContent = c.solvedMsg;
  solvedPointsEl.textContent = Math.max(c.points, state.casePoints);
}

// -------- Next Case / Back --------
function goNextOrHome() {
  const next = state.currentChallengeIndex + 1;
  if (next < CHALLENGES.length) {
    openChallenge(next);
  } else {
    showScreen("homeScreen");
    renderChallengeList();
  }
}

// -------- Exam Logic --------
function getExamAttempts() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? parseInt(stored, 10) : 0;
  } catch { return 0; }
}

function saveExamAttempts(n) {
  try { localStorage.setItem(STORAGE_KEY, String(n)); } catch (_) {}
}

function getExamPassed() {
  try { return localStorage.getItem(STORAGE_KEY + "_passed") === "1"; } catch { return false; }
}

function setExamPassed() {
  try { localStorage.setItem(STORAGE_KEY + "_passed", "1"); } catch (_) {}
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

let examState = { questions: [], currentIndex: 0, score: 0, answers: [], attempt: 0, timeLeftSec: EXAM_TIME_LIMIT_SECONDS, timedOut: false };
let examTimerInterval = null;

function formatClock(seconds) {
  const safeSeconds = Math.max(0, seconds);
  const m = Math.floor(safeSeconds / 60);
  const s = safeSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function renderExamTimer() {
  if (!examTimerEl) return;
  examTimerEl.textContent = `Time Left: ${formatClock(examState.timeLeftSec)}`;
  examTimerEl.classList.toggle("low-time", examState.timeLeftSec <= 60);
}

function clearExamTimer() {
  if (examTimerInterval) {
    clearInterval(examTimerInterval);
    examTimerInterval = null;
  }
}

function startExamTimer() {
  clearExamTimer();
  renderExamTimer();
  examTimerInterval = setInterval(() => {
    examState.timeLeftSec -= 1;
    renderExamTimer();
    if (examState.timeLeftSec <= 0) {
      examState.timeLeftSec = 0;
      examState.timedOut = true;
      clearExamTimer();
      finishExam(true);
    }
  }, 1000);
}

function getTopicScores() {
  const topics = [...new Set(Object.values(CHALLENGE_TOPIC_MAP))];
  const scores = {};
  topics.forEach((topic) => { scores[topic] = 40; });

  CHALLENGES.forEach((challenge) => {
    const topic = CHALLENGE_TOPIC_MAP[challenge.id];
    const stats = ensureCaseStats(challenge.id);
    const mistakes = stats.wrongFlags + stats.wrongChoices;
    let score = stats.solved ? 65 : 30;

    if (stats.solved && stats.attempts <= 1 && mistakes === 0) score += 25;
    else if (stats.solved) score += Math.max(0, 22 - (mistakes * 7));

    score -= Math.max(0, (stats.attempts - 1) * 4);
    scores[topic] = Math.max(0, Math.min(100, Math.round(score)));
  });

  return scores;
}

function getEligibilityTier(topicScores) {
  const solvedCount = state.solvedIds.size;
  const avgScore = Math.round(Object.values(topicScores).reduce((a, b) => a + b, 0) / Object.keys(topicScores).length);
  if (solvedCount >= 7 && avgScore >= 75) return "advanced";
  if (solvedCount >= 4 && avgScore >= 55) return "intermediate";
  return "beginner";
}

function getDifficultyPlan(tier, total) {
  const plans = {
    beginner: [1, 1, 1, 1, 2, 2, 2, 2, 3, 3],
    intermediate: [1, 1, 2, 2, 2, 2, 3, 3, 3, 3],
    advanced: [1, 2, 2, 2, 3, 3, 3, 3, 3, 2],
  };
  return plans[tier].slice(0, total);
}

function pickAdaptiveQuestion(available, usedIds, topicScores, topicUsage, topicCap) {
  const ranked = available
    .filter((q) => !usedIds.has(q.id))
    .map((q) => ({
      q,
      score: topicScores[q.topic] + (topicUsage[q.topic] || 0) * 14 + Math.random() * 7,
    }))
    .sort((a, b) => a.score - b.score);

  const underCap = ranked.find((item) => (topicUsage[item.q.topic] || 0) < topicCap);
  const chosen = underCap ? underCap.q : (ranked[0] && ranked[0].q);
  return chosen || null;
}

function buildAdaptiveExamQuestions(total) {
  const topicScores = getTopicScores();
  const tier = getEligibilityTier(topicScores);
  const difficultyPlan = getDifficultyPlan(tier, total);
  const usedIds = new Set();
  const topicUsage = {};
  const topicCap = Math.max(2, Math.ceil(total / 3));
  const selected = [];

  difficultyPlan.forEach((difficulty) => {
    const sameDifficulty = EXAM_QUESTION_BANK.filter((q) => q.difficulty === difficulty);
    const chosen = pickAdaptiveQuestion(sameDifficulty, usedIds, topicScores, topicUsage, topicCap)
      || pickAdaptiveQuestion(EXAM_QUESTION_BANK, usedIds, topicScores, topicUsage, topicCap);

    if (!chosen) return;
    usedIds.add(chosen.id);
    topicUsage[chosen.topic] = (topicUsage[chosen.topic] || 0) + 1;
    selected.push(chosen);
  });

  return shuffle(selected);
}

function openExamIntro() {
  if (state.solvedIds.size < CHALLENGES.length) {
    alert(`Complete all ${CHALLENGES.length} cases before taking the exam.`);
    showScreen("homeScreen");
    renderChallengeList();
    return;
  }

  const attempts = getExamAttempts();
  const passed = getExamPassed();
  const left = Math.max(0, EXAM_MAX_ATTEMPTS - attempts);
  const tier = getEligibilityTier(getTopicScores());
  const tierLabel = tier.charAt(0).toUpperCase() + tier.slice(1);

  document.getElementById("attemptsLeft").textContent = String(left);
  const examDetailEl = document.querySelector(".exam-intro-detail");
  if (examDetailEl) {
    examDetailEl.textContent = `Adaptive exam · 10 questions · 5-minute timer · Difficulty based on your gameplay (${tierLabel} level)`;
  }
  document.getElementById("startExamBtn").disabled = left <= 0 && !passed;
  if (left <= 0 && !passed) {
    document.getElementById("startExamBtn").textContent = "No attempts left";
  } else {
    document.getElementById("startExamBtn").textContent = passed ? "Retake Exam" : "Start Exam";
  }
  showScreen("examIntroScreen");
}

function startExam() {
  if (state.solvedIds.size < CHALLENGES.length) {
    alert(`Exam is locked. Complete all ${CHALLENGES.length} cases first.`);
    showScreen("homeScreen");
    renderChallengeList();
    return;
  }

  examState.questions = buildAdaptiveExamQuestions(EXAM_TOTAL_QUESTIONS);
  examState.currentIndex = 0;
  examState.score = 0;
  examState.answers = [];
  examState.attempt = getExamAttempts() + 1;
  examState.timeLeftSec = EXAM_TIME_LIMIT_SECONDS;
  examState.timedOut = false;

  showScreen("examScreen");
  renderExamTimer();
  startExamTimer();
  renderExamQuestion();
}

function renderExamQuestion() {
  if (examState.timedOut) return;
  const idx = examState.currentIndex;
  const total = examState.questions.length;
  const q = examState.questions[idx];
  if (!q) {
    finishExam();
    return;
  }

  document.getElementById("examProgress").textContent = `Question ${idx + 1} of ${total}`;
  document.getElementById("examProgressFill").style.width = `${((idx + 1) / total) * 100}%`;
  document.getElementById("examQuestion").textContent = q.q;

  const choicesEl = document.getElementById("examChoices");
  choicesEl.innerHTML = q.choices.map((opt, i) => `
    <button class="exam-choice-btn" type="button" data-index="${i}">${opt}</button>
  `).join("");

  choicesEl.querySelectorAll(".exam-choice-btn").forEach((btn) => {
    btn.addEventListener("click", () => selectExamAnswer(parseInt(btn.dataset.index, 10), btn));
  });

  document.getElementById("examNextBtn").classList.add("hidden");
}

function selectExamAnswer(choiceIndex, btnEl) {
  if (examState.timedOut) return;
  const q = examState.questions[examState.currentIndex];
  if (!q) return;
  const correct = choiceIndex === q.correct;
  if (correct) examState.score += 1;

  examState.answers.push({ choiceIndex, correct });

  document.querySelectorAll(".exam-choice-btn").forEach((b) => b.disabled = true);
  btnEl.classList.add(correct ? "correct" : "wrong");
  const correctBtn = document.querySelector(`.exam-choice-btn[data-index="${q.correct}"]`);
  if (!correct) correctBtn.classList.add("correct");

  document.getElementById("examNextBtn").classList.remove("hidden");
}

function nextExamQuestion() {
  if (examState.timedOut) return;
  examState.currentIndex += 1;
  if (examState.currentIndex >= examState.questions.length) {
    finishExam();
  } else {
    renderExamQuestion();
  }
}

function finishExam(timedOut = false) {
  clearExamTimer();
  examState.timedOut = timedOut;
  const total = examState.questions.length;
  const score = examState.score;
  const percent = Math.round((score / total) * 100);
  const passed = percent >= EXAM_PASS_PERCENT;

  saveExamAttempts(getExamAttempts() + 1);
  if (passed) setExamPassed();

  const resultEl = document.getElementById("examResultContent");
  if (passed) {
    resultEl.innerHTML = `
      <div class="exam-result-card exam-pass">
        <div class="exam-result-icon">🎉</div>
        <h2>Congratulations!</h2>
        <p class="exam-result-score">You scored ${percent}% — You passed!</p>
        <p class="exam-result-msg">You've proven you know how to stay safe online. Keep these habits in real life and you'll be a cyber-savvy detective. Well done!</p>
        <p class="exam-result-sub">You're ready to protect yourself and others.</p>
        <button id="examResultHomeBtn" class="btn btn-primary btn-hero" type="button">Back to Cases</button>
      </div>
    `;
  } else {
    const attemptsLeft = Math.max(0, EXAM_MAX_ATTEMPTS - getExamAttempts());
    resultEl.innerHTML = `
      <div class="exam-result-card exam-fail">
        <div class="exam-result-icon">🛡️</div>
        <h2>Keep Learning — You've Got This</h2>
        <p class="exam-result-score">You scored ${percent}%. Need above 70% to pass.</p>
        <p class="exam-result-msg">${timedOut ? "Time is up. Your quiz was auto-submitted." : "Cybersecurity matters more than ever. Every scam stopped, every password strengthened, and every link verified makes a real difference. Learning these skills protects you, your family, and your data."}</p>
        <p class="exam-result-sub">${attemptsLeft > 0 ? `You have ${attemptsLeft} attempt(s) left.` : "You've used all 3 attempts."} Review the cases, then try again. You can do it!</p>
        <button id="examResultHomeBtn" class="btn btn-primary btn-hero" type="button">${attemptsLeft > 0 ? "Try Again" : "Back to Cases"}</button>
      </div>
    `;
  }

  document.getElementById("examResultHomeBtn").addEventListener("click", () => {
    showScreen("homeScreen");
    renderChallengeList();
  });

  showScreen("examResultScreen");
}

// -------- Event Listeners --------
backBtn.addEventListener("click", () => {
  showScreen("homeScreen");
  renderChallengeList();
});

nextCaseBtn.addEventListener("click", goNextOrHome);

document.getElementById("examBtn").addEventListener("click", openExamIntro);
document.getElementById("examIntroBackBtn").addEventListener("click", () => {
  showScreen("homeScreen");
  renderChallengeList();
});
document.getElementById("startExamBtn").addEventListener("click", startExam);
document.getElementById("examBackBtn").addEventListener("click", () => {
  if (confirm("Exit exam? Your progress will be lost.")) {
    clearExamTimer();
    showScreen("homeScreen");
    renderChallengeList();
  }
});
document.getElementById("examNextBtn").addEventListener("click", nextExamQuestion);

// -------- Init --------
renderChallengeList();
