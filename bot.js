/* MSU Controller's Office - Deterministic FAQ Bot
   Rule-based, no LLM. Public-facing, formal tone.
   Handoff: mailto:controller@msstate.edu
*/

const chatBody = document.getElementById('chatBody');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');

/* ---------- keyword helpers ---------- */
function kw(q) {
  return q.toLowerCase()
           .replace(/[^a-z0-9 ]/g, ' ')
           .split(/\s+/)
           .filter(w => w.length > 1);
}
function has(q, arr) {
  const words = kw(q);
  return arr.some(a => words.includes(a));
}
function hasPhrase(q, ph) {
  return q.toLowerCase().indexOf(ph) !== -1;
}
function regex(q, re) {
  return re.test(q.toLowerCase());
}

/* ---------- UI helpers ---------- */
function addBot(html, chips) {
  const div = document.createElement('div');
  div.className = 'msg bot-msg';
  div.innerHTML = html;
  chatBody.appendChild(div);
  if (chips && chips.length) {
    const chipRow = document.createElement('div');
    chipRow.className = 'quick-chips';
    chips.forEach(text => {
      const btn = document.createElement('button');
      btn.className = 'chip';
      btn.textContent = text;
      btn.onclick = () => userAsk(text);
      chipRow.appendChild(btn);
    });
    chatBody.appendChild(chipRow);
  }
  scrollBottom();
}
function addUser(text) {
  const div = document.createElement('div');
  div.className = 'msg user-msg';
  div.textContent = text;
  chatBody.appendChild(div);
  scrollBottom();
}
function scrollBottom() {
  chatBody.scrollTop = chatBody.scrollHeight;
}
function showTyping() {
  const div = document.createElement('div');
  div.className = 'msg bot-msg typing';
  div.id = 'typingIndicator';
  div.innerHTML = '<span></span><span></span><span></span>';
  chatBody.appendChild(div);
  scrollBottom();
}
function hideTyping() {
  const el = document.getElementById('typingIndicator');
  if (el) el.remove();
}

/* ---------- FAQ response builders ---------- */
const c = {
  email: 'controller@msstate.edu',
  phone: '(662) 325-2082',
  fax: '(662) 325-8628',
  address: 'McArthur Hall (temporarily Rice Hall, 6th floor until Sept 2026)<br>75 B. S. Hood Rd, Mississippi State, MS 39762',
  hours: 'Monday – Friday, 8:00 AM – 5:00 PM CST',
  eRefundEmail: 'erefund@controller.msstate.edu',
  payrollEmail: 'payroll@controller.msstate.edu',
  payrollPhone: '(662) 325-2753',
  payrollFax: '(662) 325-2874',
  payrollAddress: '329 McArthur Hall, Room 329 (temporarily Rice Hall, 6th floor)<br>245 Barr Avenue, Mississippi State, MS 39762',
  payrollMailstop: '9602',
  taxEmail: 'taxcompliance@controller.msstate.edu',
  vendorEmail: 'vendors@controller.msstate.edu',
  formsUrl: 'https://www.controller.msstate.edu/forms/',
  policiesUrl: 'https://www.policies.msstate.edu/current',
  quikpayUrl: 'https://quikpay.msstate.edu',
  mystateUrl: 'https://mystate.msstate.edu',
  mystateLoginUrl: 'https://my.msstate.edu/cp/home/displaylogin',
  payrollPaymentOptionsUrl: 'https://www.controller.msstate.edu/payroll/paymentoptions/',
};

function faqGreeting() {
  return `Good day! Welcome to the Mississippi State University Controller's Office Virtual Assistant.<br><br>
I can help you with questions about <strong>tuition & billing</strong>, <strong>payroll & tax forms</strong>, <strong>refunds & e-Refund</strong>, <strong>vendor setup</strong>, <strong>travel reimbursement</strong>, <strong>budget & purchasing</strong>, and <strong>office contacts & hours</strong>.<br><br>
Please select a topic below or type your question.`;
}

function faqTuition() {
  return `Tuition and fees are assessed by the <strong>Bursar / Account Services</strong> office.<br><br>
<strong>Summer 2026 Key Dates:</strong><br>
• May 2, 2026 – Summer tuition & fees assessed to student accounts<br>
• May 15, 2026 – May billing statement available in <strong>QuikPay®</strong><br>
• July 1, 2026 – Summer due date for all parts of term<br><br>
<strong>Payment Options:</strong><br>
• Online via <a href="${c.quikpayUrl}" target="_blank">QuikPay®</a><br>
• Check or money order in person<br>
• Wire transfer (contact Account Services for routing instructions)<br><br>
View full details: <a href="https://www.controller.msstate.edu/account-services/tuition/" target="_blank">Tuition Information</a>`;
}

function faqBilling() {
  return `Billing statements are generated monthly and are available through <strong>QuikPay®</strong>.<br><br>
<strong>Accessing Your Bill:</strong><br>
• Log in to <a href="${c.mystateUrl}" target="_blank">myState</a> → Student Account → QuikPay®<br>
• Statements include tuition, fees, housing, meal plans, and other campus charges<br><br>
<strong>Past Due Accounts:</strong><br>
Accounts with unpaid balances may be subject to holds on registration, transcripts, and graduation. Contact Account Services immediately if you need payment arrangements.<br><br>
<strong>Need help?</strong> <a href="mailto:${c.email}">Email Account Services</a>`;
}

function faqPaymentOptions() {
  return `MSU accepts several payment methods for student accounts:<br><br>
<strong>1. QuikPay® (Online)</strong><br>
Pay securely online via checking/savings account or credit/debit card. <a href="${c.quikpayUrl}" target="_blank">Access QuikPay®</a><br><br>
<strong>2. Check / Money Order</strong><br>
Payable to "Mississippi State University." Mail or deliver to:<br>
${c.address}<br><br>
<strong>3. Wire Transfer</strong><br>
Contact Account Services for bank routing details: <a href="mailto:${c.email}">${c.email}</a><br><br>
<strong>4. Payment Plan</strong><br>
Available through QuikPay® for eligible semesters. Setup early to avoid late fees.`;
}

function faqRefunds() {
  return `Refunds are processed automatically when a credit balance exists on your student account.<br><br>
<strong>e-Refund (Direct Deposit) — Fastest Method:</strong><br>
• Sign up in <a href="${c.mystateUrl}" target="_blank">myState</a> → Student Account → e-Refund Setup<br>
• Requires U.S. checking or savings account<br>
• Refunds typically process within <strong>3–5 business days</strong><br><br>
<strong>Paper Check:</strong><br>
• Mailed to your permanent address on file<br>
• Allow 7–10 business days for delivery<br><br>
<strong>Parent PLUS Loan Refunds:</strong><br>
By law, these are mailed to the parent borrower unless authorized otherwise.<br><br>
<strong>Need help?</strong> <a href="mailto:${c.eRefundEmail}">${c.eRefundEmail}</a>`;
}

function faqTaxInfo() {
  return `The Controller's Office issues tax forms for students and employees.<br><br>
<strong>1098-T (Tuition Statement):</strong><br>
• Available by January 31 each year<br>
• Access via <a href="${c.mystateUrl}" target="_blank">myState</a> or consent to electronic delivery in QuikPay®<br>
• Used to claim education tax credits (IRS Form 8863)<br><br>
<strong>1099 Forms:</strong><br>
• 1099-MISC, 1099-NEC, and 1099-INT issued as required by IRS regulations<br>
• Mailed to the address on file by January 31<br><br>
<strong>W-2 (Employee Wage Statement):</strong><br>
• See <strong>Payroll</strong> section for W-2 questions<br><br>
<strong>Questions?</strong> <a href="mailto:${c.taxEmail}">${c.taxEmail}</a>`;
}

function faqPayroll() {
  return `The <strong>Office of Payroll</strong> provides payroll services for all MSU employees.<br><br>

<strong>Payroll Contact Information:</strong><br>
📍 ${c.payrollAddress}<br>
📞 ${c.payrollPhone}<br>
📠 Fax: ${c.payrollFax}<br>
📧 <a href="mailto:${c.payrollEmail}">${c.payrollEmail}</a><br>
Mailstop: ${c.payrollMailstop}<br><br>

<strong>W-2 (Wage & Tax Statement):</strong><br>
• Available by January 31 each year<br>
• <strong>Self-printed copy:</strong> Log in to <a href="${c.mystateLoginUrl}" target="_blank">myState Portal</a> with your NetID & password → Banner → Tax Forms → W-2 Year End Earnings Statement.<br>
  <em>Note: Self-printed copies are NOT accepted by the IRS; they may be used for electronic filing only.</em><br>
• <strong>IRS-accepted replacement:</strong> Contact the Payroll Office at ${c.payrollPhone} to request a replacement. We will fax or email you an authorization form. You may receive either a photocopy accepted by the IRS or a new original W-2. Proof of identification is required for pickup.<br><br>

<strong>Direct Deposit:</strong><br>
• Enroll online: <a href="${c.payrollPaymentOptionsUrl}" target="_blank">MSU Direct Deposit Online Enrollment</a><br>
• Or download the enrollment form from the <a href="${c.payrollPaymentOptionsUrl}" target="_blank">Payroll Payment Options</a> page and submit to the Payroll Office<br><br>

<strong>Pay Schedules:</strong><br>
• Monthly (salaried): Last working day of the month<br>
• Semimonthly (hourly / student workers): 15th and last working day<br><br>
<strong>Payroll Calendar:</strong> <a href="https://www.controller.msstate.edu/payroll/payroll-calendars/" target="_blank">View Calendars</a><br><br>

<strong>Pay Stub & Leave Balance:</strong><br>
Access these through <a href="${c.mystateUrl}" target="_blank">myState</a> → Employee Self-Service. Quick reference guides are available on the <a href="${c.payrollPaymentOptionsUrl}" target="_blank">Payroll Payment Options</a> page.<br><br>

<strong>Tax Withholding Changes:</strong><br>
• Federal: Complete an updated <strong>W-4</strong> from <a href="https://www.irs.gov/pub/irs-pdf/fw4.pdf" target="_blank">IRS.gov</a><br>
• State: Complete the <strong>Mississippi State Withholding Exemption Certificate</strong><br>
• Forms must include your name, Social Security number, date, and signature to be valid.<br>
• Submit in person at the Payroll Office (Room 329 McArthur Hall) or mail to mail stop ${c.payrollMailstop}.<br><br>

<strong>International Employees — Tax Treaty (Form 8233):</strong><br>
Complete <strong>Form 8233</strong> and the Payroll Affidavit at the Payroll Office. Bring your visa and passport information. Please call ahead for an appointment with Donna Switzer at 662-325-2856.<br><br>

<strong>1042S Tax Treaty Replacement:</strong><br>
Call 662-325-2573 for a replacement. You will receive a copy of the original already submitted to the IRS. Proof of identification is required for pickup.<br><br>

<strong>MAR (Accounts Receivable Balance) Deductions:</strong><br>
For questions about MAR deductions from your paycheck, contact <strong>Account Services</strong> at 662-325-2073.<br><br>

<strong>Job Labor Redistribution Status:</strong><br>
In Banner Direct Access, enter <strong>PWREBFY</strong>. Enter your printer name, page down, then enter the four-digit fiscal year, your org number, beginning and ending months (January = 01, etc.), fund (optional), sequence number “2”, position number (optional), and MSU ID (optional). Page down and save. For assistance, call the Payroll Office at ${c.payrollPhone}.<br><br>

<strong>Payroll Voucher Reprint:</strong><br>
In Banner Direct Access, enter <strong>PWRVOCC</strong>. Enter your printer name, page down, then enter the four-digit payroll year, payroll number, and your org number. Page down and save to print your voucher.<br><br>

<strong>PHAHOUR Time Entry Help:</strong><br>
If you become stuck in the time distribution block of PHAHOUR, click “Edit” then “Correct Labor Distribution Dollars,” and save. You should then be able to roll back to the MSU ID block. If this does not resolve the issue, contact the ITS Helpdesk.<br><br>

<strong>Faculty Deferred Pay:</strong><br>
Information about faculty deferred pay options is available on the <a href="https://www.controller.msstate.edu/payroll/" target="_blank">Payroll</a> page under Faculty Deferred Pay FAQ.<br><br>

<strong>More Forms & Guides:</strong> <a href="${c.formsUrl}" target="_blank">Controller Forms</a>`;
}

function faqBudget() {
  return `The <strong>Budget Office</strong> prepares the university's operating budget and assists departments with budget management.<br><br>
<strong>Services:</strong><br>
• Operating Budget Analysis and printed Operating Budget<br>
• Budget transfers between accounts<br>
• Lapsed salary processing<br>
• Non-sufficient fund (NSF) checking<br>
• Employment Action Form (EAF) processing<br>
• Position number assignment<br><br>
<strong>Budget Transfers:</strong><br>
Submit via the <strong>Budget Transfer Form</strong> available on the <a href="${c.formsUrl}" target="_blank">Controller Forms</a> page. Allow 3–5 business days for processing.<br><br>
<strong>Contact:</strong> <a href="mailto:${c.email}">${c.email}</a> (Budget Office)`;
}

function faqSponsoredPrograms() {
  return `The <strong>Sponsored Programs Accounting</strong> office manages restricted funds (grants & contracts).<br><br>
<strong>Services:</strong><br>
• Grant & contract account setup<br>
• Effort reporting (EFFORT system)<br>
• Grant invoicing & cash drawdowns<br>
• Budget monitoring & compliance<br>
• Grant closeout processing<br><br>
<strong>Principal Investigators (PIs):</strong><br>
Monitor your grant activity via <a href="${c.mystateUrl}" target="_blank">myState</a> → Financials → Grants & Contracts.<br><br>
<strong>Contact:</strong> <a href="mailto:spa@controller.msstate.edu">spa@controller.msstate.edu</a>`;
}

function faqTreasury() {
  return `The <strong>Treasury Services</strong> office manages university cash and credit card processing.<br><br>
<strong>Services:</strong><br>
• Cash management & banking relationships<br>
• Credit card merchant services (setup & compliance)<br>
• PCI-DSS security compliance<br>
• Petty cash fund administration<br>
• Wire transfer coordination<br>
• Investment portfolio oversight<br><br>
<strong>Credit Card Processing:</strong><br>
Departments wishing to accept credit cards must complete a merchant request form and comply with PCI-DSS standards. Contact Treasury Services before purchasing any card processing equipment.<br><br>
<strong>Contact:</strong> <a href="mailto:treasury@controller.msstate.edu">treasury@controller.msstate.edu</a>`;
}

function faqTaxCompliance() {
  return `The <strong>Tax & Compliance</strong> office ensures MSU meets all federal and state tax obligations.<br><br>
<strong>Responsibilities:</strong><br>
• Federal & state tax compliance reviews<br>
• Unrelated Business Income Tax (UBIT) analysis<br>
• Sales tax compliance for taxable sales<br>
• 1099 & 1098-T reporting coordination<br>
• IRS and state audit liaison<br><br>
<strong>Common Questions:</strong><br>
• <strong>Tax-exempt status:</strong> MSU is a 501(c)(3) organization. Exemption certificates are available upon request.<br>
• <strong>Independent contractors:</strong> Complete the <strong>Worker Classification Checklist</strong> before engaging services.<br><br>
<strong>Forms:</strong> <a href="${c.formsUrl}" target="_blank">Controller Forms</a><br>
<strong>Contact:</strong> <a href="mailto:${c.taxEmail}">${c.taxEmail}</a>`;
}

function faqVendor() {
  return `Vendors must be set up in the MSU system before payments can be issued.<br><br>
<strong>New Vendor Setup:</strong><br>
• Complete a <strong>W-9 Form</strong> (U.S. vendors) or <strong>W-8BEN</strong> (international)<br>
• Submit via the <strong>Vendor Request Form</strong> on <a href="${c.formsUrl}" target="_blank">Controller Forms</a><br>
• Allow 5–7 business days for setup<br><br>
<strong>Required Information:</strong><br>
• Legal business name & DBA (if applicable)<br>
• Federal Tax ID (EIN or SSN)<br>
• Remittance address<br>
• Contact name, phone, and email<br>
• Banking details for ACH payments (optional but recommended)<br><br>
<strong>Questions?</strong> <a href="mailto:${c.vendorEmail}">${c.vendorEmail}</a>`;
}

function faqTravel() {
  return `The Controller's Office processes travel reimbursements in accordance with <strong>MSU Policy</strong>.<br><br>
<strong>Before You Travel:</strong><br>
• Complete a <strong>Travel Authorization</strong> form if required by your department<br>
• Review per diem rates: <a href="https://www.gsa.gov/travel/plan-book/per-diem-rates" target="_blank">GSA Per Diem Rates</a><br><br>
<strong>After Travel — Reimbursement:</strong><br>
• Submit <strong>Travel Expense Report</strong> within 30 days<br>
• Attach all original receipts (airfare, lodging, meals, rental car, parking)<br>
• Mileage reimbursed at the current IRS standard rate<br>
• Personal vehicle use requires justification if airfare was available<br><br>
<strong>Forms:</strong> <a href="${c.formsUrl}" target="_blank">Controller Forms</a><br>
<strong>Policy:</strong> <a href="${c.policiesUrl}" target="_blank">MSU Policies</a>`;
}

function faqContact() {
  return `You can reach the Controller's Office using the information below.<br><br>
<strong>Main Office:</strong><br>
📍 ${c.address}<br>
📞 ${c.phone}<br>
📠 ${c.fax}<br>
📧 <a href="mailto:${c.email}">${c.email}</a><br><br>
<strong>Office Hours:</strong><br>
${c.hours}<br><br>
<strong>Department-Specific Contacts:</strong><br>
• Account Services / Billing: <a href="mailto:${c.email}">${c.email}</a><br>
• e-Refund: <a href="mailto:${c.eRefundEmail}">${c.eRefundEmail}</a><br>
• Payroll: <a href="mailto:${c.payrollEmail}">${c.payrollEmail}</a><br>
• Tax & Compliance: <a href="mailto:${c.taxEmail}">${c.taxEmail}</a><br>
• Vendor Setup: <a href="mailto:${c.vendorEmail}">${c.vendorEmail}</a><br>
• Sponsored Programs: <a href="mailto:spa@controller.msstate.edu">spa@controller.msstate.edu</a><br>
• Treasury Services: <a href="mailto:treasury@controller.msstate.edu">treasury@controller.msstate.edu</a><br><br>
<strong>Full Directory:</strong> <a href="https://www.controller.msstate.edu/directory/" target="_blank">View Staff Directory</a>`;
}

function faqForms() {
  return `All Controller's Office forms are available on our <strong>Forms Portal</strong>.<br><br>
<strong>Commonly Requested Forms:</strong><br>
• <strong>W-9</strong> – Vendor Taxpayer Identification<br>
• <strong>Direct Deposit</strong> – Payroll or e-Refund enrollment<br>
• <strong>Budget Transfer</strong> – Inter-departmental fund transfers<br>
• <strong>Travel Authorization</strong> – Pre-travel approval<br>
• <strong>Travel Expense Report</strong> – Post-travel reimbursement<br>
• <strong>Petty Cash Request</strong> – Small cash advance<br>
• <strong>Employment Action Form (EAF)</strong> – Position & salary changes<br>
• <strong>Vendor Request</strong> – New vendor onboarding<br><br>
<strong>Access all forms:</strong> <a href="${c.formsUrl}" target="_blank">Controller Forms Portal</a>`;
}

function faqPolicy() {
  return `MSU policies governing financial and administrative matters are maintained by the <strong>University Policy Office</strong>.<br><br>
<strong>Key Policy Areas:</strong><br>
• Procurement & Purchasing<br>
• Travel & Reimbursement<br>
• Grants & Contracts Administration<br>
• Budget & Fiscal Management<br>
• Records & Data Management<br>
• Ethics & Compliance<br><br>
<strong>Search Current Policies:</strong><br>
<a href="${c.policiesUrl}" target="_blank"> policies.msstate.edu/current</a><br><br>
For policy interpretation or waiver requests, contact the Controller's Office at <a href="mailto:${c.email}">${c.email}</a>.`;
}

function faqSponsoredStudents() {
  return `Sponsored students have their tuition and fees paid by an external organization (employer, government agency, embassy, etc.).<br><br>
<strong>Process:</strong><br>
• Your sponsor must submit an official <strong>Financial Guarantee Letter</strong> to Account Services<br>
• The letter must specify the term, amount, and charges covered<br>
• Account Services will place a <strong>sponsor hold</strong> on your account to prevent late fees<br><br>
<strong>Third-Party Billing:</strong><br>
MSU invoices the sponsor directly after the add/drop period. You are responsible for any charges not covered by the sponsor.<br><br>
<strong>Contact:</strong> <a href="mailto:${c.email}">${c.email}</a> (Account Services — Sponsored Billing)`;
}

function faqAccountTips() {
  return `Tips for managing your student account effectively:<br><br>
<strong>1. Monitor Your Account Weekly</strong><br>
Log in to <a href="${c.mystateUrl}" target="_blank">myState</a> to review charges and payments.<br><br>
<strong>2. Set Up e-Refund</strong><br>
Faster than paper checks. Update your bank info if it changes.<br><br>
<strong>3. Know Your Due Dates</strong><br>
• Fall: August 15<br>
• Spring: January 15<br>
• Summer: July 1<br><br>
<strong>4. Understand Holds</strong><br>
Past-due balances trigger registration, transcript, and graduation holds. Pay early to avoid disruptions.<br><br>
<strong>5. Financial Aid First</strong><br>
Aid disburses after the add/drop period. If aid exceeds charges, the surplus is refunded via e-Refund.<br><br>
<strong>6. Contact Us Early</strong><br>
If you anticipate payment difficulty, contact Account Services before the due date.`;
}

function faqNewStudent() {
  return `Welcome to Mississippi State! Here's what new students need to know about their account:<br><br>
<strong>New Student Checklist:</strong><br>
1. ✅ Accept financial aid in <a href="${c.mystateUrl}" target="_blank">myState</a><br>
2. ✅ Set up <strong>e-Refund</strong> for fastest refunds<br>
3. ✅ Review tuition & fees on the <a href="https://www.controller.msstate.edu/account-services/tuition/" target="_blank">Tuition page</a><br>
4. ✅ Authorize <strong>1098-T electronic delivery</strong> in QuikPay®<br>
5. ✅ Add authorized users (parents) if they will pay on your behalf<br>
6. ✅ Understand your <strong>billing statement</strong> and due dates<br><br>
<strong>Questions?</strong> <a href="mailto:${c.email}">${c.email}</a>`;
}

function faqHandoff() {
  return `I apologize, but I do not have a specific answer for that question. Let me connect you with a human representative.<br><br>
<strong>Contact the Controller's Office:</strong><br>
📧 <a href="mailto:${c.email}">${c.email}</a><br>
📞 ${c.phone}<br>
📍 ${c.address}<br>
🕐 ${c.hours}<br><br>
<strong>Or, if you prefer, I can help you find the right department:</strong><br>
• Account Services / Billing<br>
• Payroll<br>
• Tax & Compliance<br>
• Sponsored Programs<br>
• Treasury Services<br>
• Budget Office<br><br>
Please let me know which department you need, or email us directly.`;
}

/* ---------- routing engine ---------- */
function answer(q) {
  const l = q.toLowerCase().trim();

  /* greetings */
  if (regex(l, /\b(hello|hi|hey|greetings|good morning|good afternoon|good evening)\b/)) return faqGreeting();

  /* specific forms / IDs */
  if (regex(l, /\b1098[-\s]?t\b/)) return faqTaxInfo();
  if (regex(l, /\b1099\b/)) return faqTaxInfo();
  if (regex(l, /\bw[-\s]?2\b/)) return faqPayroll();
  if (regex(l, /\b1042s\b/)) return faqPayroll();
  if (regex(l, /\b8233\b/)) return faqPayroll();
  if (regex(l, /\bw[-\s]?9\b/)) return faqVendor();
  if (regex(l, /\bw[-\s]?8\b/)) return faqVendor();

  /* specific topics — order matters (most specific first) */
  if (has(l, ['erefund', 'e-refund', 'direct', 'deposit', 'ach']) && (has(l, ['student', 'refund', 'financial', 'aid']) || !has(l, ['payroll', 'employee', 'wage']))) {
    return faqRefunds();
  }
  if (has(l, ['direct', 'deposit']) && has(l, ['payroll', 'employee', 'wage', 'paycheck'])) return faqPayroll();

  if (has(l, ['sponsored', 'third', 'party', 'external', 'guarantee', 'embassy', 'employer']) && has(l, ['student', 'billing', 'tuition'])) return faqSponsoredStudents();

  if (has(l, ['travel', 'reimburse', 'per diem', 'mileage', 'hotel', 'airfare', 'lodging'])) return faqTravel();

  if (has(l, ['vendor', 'supplier', 'contractor', 'w9', 'w-9', 'payment', 'invoice', 'purchase order', 'po'])) return faqVendor();

  if (has(l, ['mar', 'accounts receivable', 'deduct', 'withheld', 'garnish'])) return faqPayroll();

  if (has(l, ['phahour', 'time entry', 'time distribution', 'labor distribution', 'keying time', 'stuck', 'edit'])) return faqPayroll();

  if (has(l, ['job labor', 'redistribution', 'pwrebfy'])) return faqPayroll();

  if (has(l, ['payroll voucher', 'voucher', 'pwrvocc', 'print voucher'])) return faqPayroll();

  if (has(l, ['withholding', 'exemption', 'allowance', 'w4', 'w-4', 'tax withholding', 'withhold'])) return faqPayroll();

  if (has(l, ['pay stub', 'leave balance', 'paycheck', 'earnings statement'])) return faqPayroll();

  if (has(l, ['deferred pay', 'faculty deferred', 'annualized'])) return faqPayroll();

  if (has(l, ['tax treaty', '1042s', '1042-s', 'non-resident', 'nonresident', 'alien', 'international employee', 'visa', 'form 8233'])) return faqPayroll();

  if (has(l, ['payroll', 'paycheck', 'wage', 'salary', 'hourly', 'semimonthly', 'w2', 'w-2', 'employee'])) return faqPayroll();

  if (has(l, ['tax', 'irs', 'compliance', '1098', '1099', 'w2', 'w-2', 'w9', 'w-9', 'ubit', 'sales tax'])) return faqTaxCompliance();

  if (has(l, ['budget', 'transfer', 'lapsed', 'salary', 'nsf', 'eaf', 'employment action', 'position number'])) return faqBudget();

  if (has(l, ['grant', 'contract', 'sponsored', 'research', 'effort', 'pi', 'principal investigator', 'funding', 'award'])) return faqSponsoredPrograms();

  if (has(l, ['treasury', 'cash', 'credit card', 'merchant', 'pci', 'petty cash', 'wire', 'investment'])) return faqTreasury();

  if (has(l, ['tuition', 'fee', 'cost', 'price', 'semester', 'hour', 'credit', 'due date', 'assess'])) return faqTuition();

  if (has(l, ['bill', 'billing', 'statement', 'quikpay', 'charge', 'balance', 'past due', 'hold', 'delinquent'])) return faqBilling();

  if (has(l, ['refund', 'overpayment', 'credit balance', 'money back', 'return'])) return faqRefunds();

  if (has(l, ['payment', 'pay', 'online', 'check', 'money order', 'wire', 'plan', 'installment', 'how do i pay'])) return faqPaymentOptions();

  if (has(l, ['form', 'download', 'pdf', 'application'])) return faqForms();

  if (has(l, ['policy', 'rule', 'regulation', 'procedure', 'guideline', 'msu policy'])) return faqPolicy();

  if (has(l, ['contact', 'phone', 'email', 'address', 'location', 'hours', 'where', 'reach', 'call', 'talk to human', 'representative'])) return faqContact();

  if (has(l, ['new student', 'freshman', 'incoming', 'enroll', 'orientation', 'checklist', 'first time'])) return faqNewStudent();

  if (has(l, ['tip', 'manage', 'advice', 'help', 'how to', 'student account'])) return faqAccountTips();

  /* fallback handoff */
  return faqHandoff();
}

/* ---------- conversation flow ---------- */
function userAsk(text) {
  addUser(text);
  showTyping();

  const delay = Math.min(800 + text.length * 15, 1800);

  setTimeout(() => {
    hideTyping();
    const reply = answer(text);

    let chips = [];
    if (reply === faqGreeting()) {
      chips = ['Tuition', 'Billing', 'Refunds', 'Payroll', 'Tax Forms', 'Contact'];
    } else if (reply === faqTuition() || reply === faqBilling() || reply === faqPaymentOptions()) {
      chips = ['Refunds', 'QuikPay Login', 'Contact Account Services'];
    } else if (reply === faqRefunds()) {
      chips = ['e-Refund Setup', 'Billing', 'Contact'];
    } else if (reply === faqPayroll()) {
      chips = ['W-2 Access', 'Direct Deposit', 'Payroll Calendar'];
    } else if (reply === faqTaxCompliance() || reply === faqTaxInfo()) {
      chips = ['1098-T', '1099', 'W-2', 'Tax Contact'];
    } else if (reply === faqVendor() || reply === faqTravel()) {
      chips = ['Forms Portal', 'Policy', 'Contact'];
    } else if (reply === faqBudget() || reply === faqSponsoredPrograms() || reply === faqTreasury()) {
      chips = ['Forms', 'Contact'];
    } else if (reply === faqHandoff()) {
      chips = ['Contact Us', 'Account Services', 'Payroll', 'Tax & Compliance'];
    }

    addBot(reply, chips);
  }, delay);
}

/* ---------- init ---------- */
sendBtn.addEventListener('click', () => {
  const text = userInput.value.trim();
  if (!text) return;
  userInput.value = '';
  userAsk(text);
});

userInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') sendBtn.click();
});

/* welcome message */
setTimeout(() => {
  addBot(faqGreeting(), ['Tuition', 'Billing', 'Refunds', 'Payroll', 'Tax Forms', 'Contact']);
}, 400);
