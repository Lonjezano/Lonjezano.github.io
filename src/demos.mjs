// Markup for the small working demonstrations. All data in them is made up.
export const demos = {
  queue: `
<div class="dm q" data-demo="queue">
<div class="dm-h"><b>Waiting for you</b><span class="ct" aria-live="polite">4 requests</span></div>
<ul>
<li data-to="Finance">
<div class="ro">
<div><b>Toner for the print room</b><span>Procurement, waiting 9 days</span></div><button type="button" class="bt">Approve</button></div>
<div class="fl" aria-hidden="true"><span>You</span><i><u></u></i><span>Finance</span></div></li>
<li data-to="Transport">
<div class="ro">
<div><b>Field visit, two people</b><span>Travel, waiting 6 days</span></div><button type="button" class="bt">Approve</button></div>
<div class="fl" aria-hidden="true"><span>You</span><i><u></u></i><span>Transport</span></div></li>
<li data-to="Finance" data-block="1">
<div class="ro">
<div><b>Laboratory gloves</b><span>Procurement, waiting 4 days</span><em class="why">Attach a quotation first</em></div><button type="button" class="bt">Attach</button></div>
<div class="fl" aria-hidden="true"><span>You</span><i><u></u></i><span>Finance</span></div></li>
<li data-to="Finance">
<div class="ro">
<div><b>Guest lecture, 6 hours</b><span>Claim, waiting 1 day</span></div><button type="button" class="bt">Approve</button></div>
<div class="fl" aria-hidden="true"><span>You</span><i><u></u></i><span>Finance</span></div></li></ul>
<div class="dn" hidden>
<p>Nothing is waiting for you.</p><button type="button" class="bt rs">Start again</button></div></div>`,

  conflict: `
<div class="dm cf" data-demo="conflict">
<div class="dm-h"><b>Who worked on this document?</b></div>
<div class="sg" role="group" aria-label="Who worked on this document?"><button type="button" aria-pressed="true" data-v="0">Someone else</button><button type="button" aria-pressed="false" data-v="1">The manager</button><button type="button" aria-pressed="false" data-v="2">The director</button></div>
<div class="tk" aria-hidden="true"><i class="ln"></i><span class="nd"><i></i>Team</span><span class="nd"><i></i>Manager</span><span class="nd"><i></i>Director</span><span class="nd"><i></i>Board</span><u class="to"></u></div>
<ol class="lg" aria-live="polite">
<li><b>Manager</b> Approved</li>
<li><b>Director</b> Approved</li>
<li><b>Board</b> Approved and kept as version 1</li></ol></div>`,

  signin: `
<div class="dm si" data-demo="signin">
<div class="dm-h"><b>One account, three applications</b><span class="ct" aria-live="polite">Signed out</span></div>
<div class="ap"><button type="button" data-ok="1"><b>Finance</b><span class="stt">Open</span><i class="br" aria-hidden="true"></i></button><button type="button" data-ok="1"><b>Projects</b><span class="stt">Open</span><i class="br" aria-hidden="true"></i></button><button type="button" data-ok="0"><b>Reports</b><span class="stt">Open</span><i class="br" aria-hidden="true"></i></button></div>
<p class="ms" aria-live="polite">Open an application. You will be asked to sign in once.</p><button type="button" class="bt rs" hidden>Sign out everywhere</button></div>`,

  version: `
<div class="dm vs" data-demo="version">
<div class="dm-h"><b>Grants in progress</b><span class="ct" aria-live="polite">Process version 1</span></div>
<ul>
<li><b>Malaria survey</b><span>Version 1</span>
<div class="sp" role="img" aria-label="Step 1 of 3"><i class="on"></i><i></i><i></i></div></li>
<li><b>Nursing outreach</b><span>Version 1</span>
<div class="sp" role="img" aria-label="Step 2 of 3"><i class="on"></i><i class="on"></i><i></i></div></li></ul>
<div class="ac"><button type="button" class="bt ch">Add a legal review</button><button type="button" class="bt nw">Start a new grant</button></div>
<p class="ms" aria-live="polite">Change the process and see who it affects.</p></div>`,

  cert: `
<div class="dm ce" data-demo="cert">
<div class="dm-h"><b>Check a certificate</b></div>
<form><label for="cn-ID">Certificate number</label>
<div class="fr"><input id="cn-ID" inputmode="numeric" autocomplete="off" value="1000412"><button type="submit" class="bt">Check</button></div></form>
<div class="sm"><span>Try</span><button type="button">1000412</button><button type="button">1000388</button><button type="button">1000275</button><button type="button">1000999</button></div>
<div class="rs-c" aria-live="polite" data-s="idle">
<p><b>Ready to check</b><span>Four numbers, four different answers.</span></p></div></div>`,

  offer: `
<div class="dm of" data-demo="offer">
<div class="dm-h"><b>Application 0417, Nursing</b><span class="ct" aria-live="polite">Step 1 of 5</span></div>
<ol>
<li class="now"><i aria-hidden="true"><svg class="ic" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9" pathLength="1"/></svg></i><b>Review</b><span>Documents complete</span></li>
<li><i aria-hidden="true"><svg class="ic" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9" pathLength="1"/></svg></i><b>Shortlist</b><span>Added</span></li>
<li><i aria-hidden="true"><svg class="ic" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9" pathLength="1"/></svg></i><b>Interview</b><span>Score recorded</span></li>
<li><i aria-hidden="true"><svg class="ic" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9" pathLength="1"/></svg></i><b>Decision</b><span>Accepted</span></li>
<li><i aria-hidden="true"><svg class="ic" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9" pathLength="1"/></svg></i><b>Offer letter</b><span>Sent once</span></li></ol>
<div class="ot">
<div class="lt" aria-hidden="true"><b>Offer of a place</b><u></u><u></u><u></u></div></div>
<div class="ac"><button type="button" class="bt nx1">Pass the review</button></div>
<p class="ms" aria-live="polite">Take one applicant from review to an offer.</p></div>`,
};
