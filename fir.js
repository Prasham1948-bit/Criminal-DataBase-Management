const $ = id => document.getElementById(id);
const esc = s => s.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const nice = s => esc(s.replace(/^(\d{4})-(\d\d)-(\d\d)/, '$3/$2/$1').replace('T', ' '));
const v = id => nice($(id).value.trim());
const lines = id => $(id).value.split('\n').filter(x => x.trim()).map(x => x.split('|').map(c => esc(c.trim())));
const row = (label, value) => `<div class="row"><b>${label}</b><span>${value}</span></div>`;
const rows = list => list.map(([l, id]) => row(l, v(id))).join('');
const table = (heads, data) => `<table><tr>${heads.map(h => `<th>${h}</th>`).join('')}</tr>${
  data.map(r => `<tr>${heads.map((_, i) => `<td>${r[i] || ''}</td>`).join('')}</tr>`).join('')}</table>`;
const head = t => `<h4>${t}</h4>`;

$('f').addEventListener('submit', e => {
  e.preventDefault();
  // BNSS replaced the Cr.P.C. on 1 July 2024
  const law = $('date').value >= '2024-07-01' ? 'Section 173 B.N.S.S.' : 'Section 154 Cr.P.C.';
  const total = lines('prop').reduce((sum, r) => sum + (Number((r[2] || '').replace(/,/g, '')) || 0), 0);
  $('sheet').innerHTML = `<h2>FIRST INFORMATION REPORT</h2><p class="sub">(Under ${law})</p>`
    + head('1.') + rows([['District:','district'],['PS:','ps'],['FIR No:','no'],['Date:','date']])
    + row('Year:', $('date').value.slice(0, 4))
    + head('2. Acts &amp; Sections:') + table(['Acts','Sections','R/W Section'], lines('acts'))
    + head('3. Suspected offences:') + `<div class="row">${v('off')}</div>`
    + head('(a) Occurrence of offence:') + rows([['Day:','day'],['Time Period:','period'],['From Date:','from'],['To Date:','to']])
    + head('(b) Information Received at PS:') + rows([['Date:','recv']])
    + head('(c) General Diary Reference:') + rows([['Entry No.:','gd'],['Date and Time:','gdt']])
    + head('4. Type of Information: ' + v('type'))
    + head('5. Place of Occurrence:') + rows([['Direction &amp; distance from PS:','dist'],['Beat No.:','beat'],['Plot No.:','plot'],['Area:','parea'],['City:','city'],['Pin:','pin'],['State:','state'],['District:','pdist']])
    + head('(c) In case outside the limit of this Police Station:') + rows([['Name of PS:','ops'],['District:','odist']])
    + head('6. Complainant / Informant:') + rows([['(a) Name:','cname'],["(b) Father's/Husband's Name:",'father'],['(c) Date/Year of Birth:','dob'],['(d) Nationality:','nat'],['(e) Passport:','pass'],['(f) Occupation:','occ'],['(g) Address:','caddr']])
    + head('7. Details of known/suspected/unknown accused:') + table(['Name','Address'], lines('acc'))
    + head('8. Reasons for delay in reporting:') + `<div class="row">${v('delay')}</div>`
    + head('9. Particulars of properties stolen:') + table(['Item Name','Age of Property','Estimated Value (in INR)'], lines('prop'))
    + head('10. Total value of property stolen: ' + (total ? '₹' + total.toLocaleString('en-IN') : ''))
    + head('11. Inquest Report/U.D. Case No., if any: ' + v('ud'))
    + head('12. First information contents:') + `<p class="pre">${v('content')}</p>`
    + head('13. Action taken:') + rows([['Action:','action'],['Name of IO:','io'],['Rank:','rank'],['No:','ionum']])
    + head('Attached documents:') + table(['Document name'], lines('docs'))
    + '<p>FIR read over to the complainant/informant, admitted to be correctly recorded and a copy given free of cost.<br>R.O.A.C.</p>'
    + `<div class="sign"><div>14. Signature/Thumb impression of the complainant/informant</div><div>Signature of Officer in-charge, Police Station<br>Name: ${v('oc')}<br>Rank: ${v('ocrank')}</div></div>`
    + head('15. Date and time of dispatch to the Court: ' + v('disp'));
  $('sheet').classList.add('show');
  window.print();
});
