(() => {
  const $ = (id) => document.getElementById(id);
  const config = window.FIREBASE_CONFIG;
  $("year").textContent = new Date().getFullYear();
  const date = new Date(); $("issue-date").value = date.toISOString().slice(0,10);
  if (!config || !config.apiKey || config.apiKey.startsWith("YOUR_")) {
    $("auth-message").textContent = "Setup required: add your Firebase web configuration in firebase-config.js. Public verification and issuer tools activate after setup.";
    $("verify-form").addEventListener("submit", e => { e.preventDefault(); showError("Firebase is not configured yet. Complete the setup guide first."); });
    $("login-form").addEventListener("submit", e => e.preventDefault());
    return;
  }
  firebase.initializeApp(config);
  const auth = firebase.auth();
  const functions = firebase.app().functions("us-central1");
  const issueCertificate = functions.httpsCallable("issueCertificate");
  const verifyCertificate = functions.httpsCallable("verifyCertificate");
  const revokeCertificate = functions.httpsCallable("revokeCertificate");
  const listCertificates = functions.httpsCallable("listCertificates");
  let currentUser = null;
  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function showError(message) { $("verify-result").innerHTML = '<div class="result-card invalid"><p>' + escapeHtml(message) + '</p></div>'; }
  $("verify-form").addEventListener("submit", async e => {
    e.preventDefault(); const id = $("certificate-id").value.trim();
    $("verify-result").textContent = "Checking certificate…";
    try {
      const {data} = await verifyCertificate({certificateId:id});
      if (!data.found) return showError("No certificate was found for that ID. Check the ID and try again.");
      const c = data.certificate;
      const state = c.status === "revoked" ? "revoked" : (c.expiryDate && c.expiryDate < new Date().toISOString().slice(0,10) ? "expired" : "valid");
      const card = document.createElement("div"); card.className = "result-card " + (state === "valid" ? "valid" : "invalid");
      card.innerHTML = '<h3>Certificate record</h3><p><b>Recipient:</b> '+escapeHtml(c.recipientName)+'</p><p><b>Achievement:</b> '+escapeHtml(c.courseTitle)+'</p><p><b>Issuer:</b> '+escapeHtml(c.issuerName)+'</p><p><b>Issued:</b> '+escapeHtml(c.issueDate)+'</p><p><b>Certificate ID:</b> '+escapeHtml(c.certificateId)+'</p><p class="status '+state+'">● '+state.toUpperCase()+'</p>'+(state==="revoked"?'<p>This certificate has been revoked by its issuer.</p>':state==="expired"?'<p>This certificate has passed its expiry date.</p>':'<p>This certificate record is present and currently valid according to the issuer database.</p>');
      $("verify-result").replaceChildren(card);
    } catch (err) { showError(err.message || "Verification failed. Please try again."); }
  });
  $("login-form").addEventListener("submit", async e => {
    e.preventDefault(); $("auth-message").textContent = "Signing in…";
    try { await auth.signInWithEmailAndPassword($("email").value.trim(), $("password").value); }
    catch(err) { $("auth-message").textContent = err.message; }
  });
  auth.onAuthStateChanged(async user => {
    currentUser = user;
    if (!user) { $("dashboard").hidden = true; $("auth-panel").hidden = false; $("auth-message").textContent = "Sign in with an authorised issuer account."; return; }
    const token = await user.getIdTokenResult(true);
    if (token.claims.admin !== true) { await auth.signOut(); $("auth-message").textContent = "This account is not authorised to issue certificates. Ask the system owner to grant issuer access."; return; }
    $("auth-panel").hidden = true; $("dashboard").hidden = false; await refreshList();
  });
  $("signout").addEventListener("click", () => auth.signOut());
  async function refreshList() {
    $("certificate-list").innerHTML = '<tr><td colspan="5">Loading…</td></tr>';
    try {
      const {data} = await listCertificates({});
      $("certificate-list").innerHTML = data.certificates.map(c => '<tr><td>'+escapeHtml(c.recipientName)+'</td><td>'+escapeHtml(c.courseTitle)+'<br><small>'+escapeHtml(c.certificateId)+'</small></td><td>'+escapeHtml(c.issueDate)+'</td><td>'+escapeHtml(c.status)+'</td><td>'+(c.status==="revoked"?'—':'<button class="table-action" data-revoke="'+escapeHtml(c.certificateId)+'">Revoke</button>')+'</td></tr>').join("") || '<tr><td colspan="5">No certificates issued yet.</td></tr>';
      $("certificate-list").querySelectorAll("[data-revoke]").forEach(btn => btn.addEventListener("click", async () => {
        if (!confirm("Revoke certificate "+btn.dataset.revoke+"? This cannot be undone from this dashboard.")) return;
        try { await revokeCertificate({certificateId:btn.dataset.revoke}); await refreshList(); } catch(err) { alert(err.message); }
      }));
    } catch(err) { $("certificate-list").innerHTML = '<tr><td colspan="5">'+escapeHtml(err.message)+'</td></tr>'; }
  }
  $("refresh").addEventListener("click", refreshList);
  $("issue-form").addEventListener("submit", async e => {
    e.preventDefault(); const button = e.submitter; button.disabled = true; $("issue-message").textContent = "Creating a secure certificate record…";
    const payload = {recipientName:$("recipient").value.trim(),recipientEmail:$("recipient-email").value.trim(),courseTitle:$("course").value.trim(),issuerName:$("issuer").value.trim(),issueDate:$("issue-date").value,expiryDate:$("expiry-date").value,description:$("description").value.trim()};
    try {
      const {data} = await issueCertificate(payload);
      await makePdf({...payload,...data});
      $("issue-message").textContent = "Issued "+data.certificateId+". PDF downloaded; QR code opens its public verification page.";
      $("issue-form").reset(); $("issue-date").value = new Date().toISOString().slice(0,10); $("issuer").value = "Krish Raut";
      await refreshList();
    } catch(err) { $("issue-message").textContent = err.message || "Could not issue certificate."; }
    finally { button.disabled = false; }
  });
  async function makePdf(c) {
    const {jsPDF} = window.jspdf; const doc = new jsPDF({orientation:"landscape",unit:"mm",format:"a4"});
    const w=297,h=210; doc.setFillColor(250,251,255);doc.rect(0,0,w,h,"F");doc.setDrawColor(75,99,230);doc.setLineWidth(1.2);doc.rect(9,9,w-18,h-18);doc.setLineWidth(.3);doc.rect(13,13,w-26,h-26);
    doc.setTextColor(75,99,230);doc.setFont("helvetica","bold");doc.setFontSize(11);doc.text("CERTIFICATE OF ACHIEVEMENT",w/2,37,{align:"center"});
    doc.setTextColor(28,37,60);doc.setFontSize(31);doc.text("Certificate",w/2,61,{align:"center"});
    doc.setFont("helvetica","normal");doc.setFontSize(13);doc.text("This certificate is presented to",w/2,81,{align:"center"});
    doc.setFont("helvetica","bold");doc.setFontSize(25);doc.text(c.recipientName,w/2,98,{align:"center"});
    doc.setFont("helvetica","normal");doc.setFontSize(12);doc.text("For successfully completing / achieving",w/2,113,{align:"center"});
    doc.setFont("helvetica","bold");doc.setFontSize(17);doc.text(c.courseTitle,w/2,126,{align:"center"});
    if(c.description){doc.setFont("helvetica","normal");doc.setFontSize(9);doc.text(doc.splitTextToSize(c.description,180),w/2,139,{align:"center"});}
    doc.setFontSize(9);doc.text("Issued by: "+c.issuerName,28,173);doc.text("Issue date: "+c.issueDate,28,181);doc.text("Certificate ID: "+c.certificateId,28,189);
    const verifyUrl = location.origin + location.pathname + "?verify=" + encodeURIComponent(c.certificateId);
    const qr = document.createElement("div"); new QRCode(qr,{text:verifyUrl,width:220,height:220,correctLevel:QRCode.CorrectLevel.M}); await new Promise(r=>setTimeout(r,100));
    const canvas=qr.querySelector("canvas");if(canvas)doc.addImage(canvas.toDataURL("image/png"),"PNG",245,155,27,27);
    doc.setFontSize(7);doc.setTextColor(100,110,130);doc.text("Scan to verify this issuer record",258.5,187,{align:"center"});
    doc.save(c.certificateId+".pdf");
  }
  const params = new URLSearchParams(location.search); const requested = params.get("verify"); if(requested){$("certificate-id").value=requested; $("verify-form").requestSubmit();}
})();