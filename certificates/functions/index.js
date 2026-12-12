const {onCall, HttpsError} = require("firebase-functions/v2/https");
const {initializeApp} = require("firebase-admin/app");
const {getFirestore, FieldValue} = require("firebase-admin/firestore");
const {randomBytes} = require("node:crypto");
initializeApp();
const db = getFirestore();
const region = "us-central1";
function requireAdmin(request) {
  if (!request.auth || request.auth.token.admin !== true) throw new HttpsError("permission-denied","An authorised issuer account is required.");
}
function clean(value,max) { return typeof value === "string" ? value.trim().slice(0,max) : ""; }
function validDate(value) { return /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value)); }
exports.issueCertificate = onCall({region}, async request => {
  requireAdmin(request);
  const d=request.data||{};
  const recipientName=clean(d.recipientName,100), courseTitle=clean(d.courseTitle,140), issuerName=clean(d.issuerName,120);
  const issueDate=clean(d.issueDate,10), expiryDate=clean(d.expiryDate,10);
  if(!recipientName||!courseTitle||!issuerName||!validDate(issueDate)) throw new HttpsError("invalid-argument","Recipient, achievement, issuer and a valid issue date are required.");
  if(expiryDate && (!validDate(expiryDate)||expiryDate<issueDate)) throw new HttpsError("invalid-argument","Expiry date must be valid and cannot be before the issue date.");
  const year=issueDate.slice(0,4); let certificateId, ref;
  for(let attempt=0;attempt<5;attempt++){
    certificateId="KR-"+year+"-"+randomBytes(4).toString("hex").toUpperCase();
    ref=db.collection("certificates").doc(certificateId);
    const exists=await ref.get(); if(!exists.exists) break; ref=null;
  }
  if(!ref) throw new HttpsError("resource-exhausted","Could not allocate a unique certificate ID. Try again.");
  const record={certificateId,recipientName,recipientEmail:clean(d.recipientEmail,160),courseTitle,issuerName,issueDate,expiryDate,description:clean(d.description,500),status:"valid",createdAt:FieldValue.serverTimestamp(),createdBy:request.auth.uid};
  await ref.create(record);
  return {certificateId,verificationUrl:"https://gamer631.github.io/thwebkris/certificates/?verify="+encodeURIComponent(certificateId)};
});
exports.verifyCertificate = onCall({region}, async request => {
  const id=clean(request.data?.certificateId,40).toUpperCase();
  if(!/^KR-\d{4}-[A-F0-9]{8}$/.test(id)) return {found:false};
  const snap=await db.collection("certificates").doc(id).get();
  if(!snap.exists) return {found:false};
  const d=snap.data();
  return {found:true,certificate:{certificateId:d.certificateId,recipientName:d.recipientName,courseTitle:d.courseTitle,issuerName:d.issuerName,issueDate:d.issueDate,expiryDate:d.expiryDate||"",description:d.description||"",status:d.status}};
});
exports.listCertificates = onCall({region}, async request => {
  requireAdmin(request);
  const snap=await db.collection("certificates").orderBy("createdAt","desc").limit(100).get();
  return {certificates:snap.docs.map(doc=>{const d=doc.data();return {certificateId:d.certificateId,recipientName:d.recipientName,courseTitle:d.courseTitle,issueDate:d.issueDate,status:d.status};})};
});
exports.revokeCertificate = onCall({region}, async request => {
  requireAdmin(request);
  const id=clean(request.data?.certificateId,40).toUpperCase();
  const ref=db.collection("certificates").doc(id);
  const snap=await ref.get();
  if(!snap.exists) throw new HttpsError("not-found","Certificate not found.");
  if(snap.data().status==="revoked") return {success:true};
  await ref.update({status:"revoked",revokedAt:FieldValue.serverTimestamp(),revokedBy:request.auth.uid});
  return {success:true};
});