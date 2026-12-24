const fs=require("fs"),path=require("path"),assert=require("assert");
const html=fs.readFileSync(path.join(__dirname,"..","index.html"),"utf8");
const code=html.split("// LOGIC START")[1].split("// LOGIC END")[0];
const m={exports:{}}; new Function("module","exports",code)(m,m.exports); const L=m.exports;
let n=0; function eq(a,b,msg){assert.deepStrictEqual(a,b,msg);n++;} function ok(v,msg){assert.ok(v,msg);n++;}

(async()=>{ const tok="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";
const d=L.decodeJwt(tok); eq(d.header.alg,"HS256"); eq(d.payload.name,"John Doe");
eq(L.expiryStatus({exp:2000},1000).status,"valid"); eq(L.expiryStatus({exp:500},1000).status,"expired");
eq(L.expiryStatus({},1000).status,"no-expiry");
ok(L.claimWarnings({alg:"none"},{}).length>=2);
eq(await L.verifyHS256(tok,"your-256-bit-secret"),true); n++;
eq(await L.verifyHS256(tok,"wrong"),false); n++;
assert.throws(()=>L.decodeJwt("a.b")); n++;
console.log("jwt-steroid: "+n+" tests passed"); })().catch(e=>{console.error(e);process.exit(1);});
