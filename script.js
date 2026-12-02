/* =====================================================
   DEFAULT DATA
===================================================== */
let employees = [
  {id:'EMP001', name:'Rahul Sharma', dept:'IT', position:'Software Developer', status:'Active', salary:52000, avatar:'RS', color:'', joiningDate:'2024-04-15', probationEnd:'2024-10-15', manager:'Admin / HR', leaveBalance:18, noticeDays:0, lastWorkingDay:'', exitReason:'', assets:{laptop:true,idCard:true,accessCard:true}, onboarding:{offer:true,documents:true,idIssued:true,orientation:true}},
  {id:'EMP002', name:'Anjali Patil', dept:'HR', position:'HR Executive', status:'On Probation', salary:38000, avatar:'AP', color:'pink', joiningDate:'2026-07-01', probationEnd:'2026-10-01', manager:'Admin / HR', leaveBalance:12, noticeDays:0, lastWorkingDay:'', exitReason:'', assets:{laptop:true,idCard:true,accessCard:true}, onboarding:{offer:true,documents:true,idIssued:true,orientation:false}},
  {id:'EMP003', name:'Vikram Kumar', dept:'Finance', position:'Financial Analyst', status:'Active', salary:45000, avatar:'VK', color:'green', joiningDate:'2023-01-10', probationEnd:'2023-07-10', manager:'Admin / HR', leaveBalance:16, noticeDays:0, lastWorkingDay:'', exitReason:'', assets:{laptop:true,idCard:true,accessCard:true}, onboarding:{offer:true,documents:true,idIssued:true,orientation:true}},
  {id:'EMP004', name:'Sana Iyer', dept:'Sales', position:'Sales Executive', status:'Active', salary:34000, avatar:'SI', color:'purple', joiningDate:'2025-02-03', probationEnd:'2025-08-03', manager:'Admin / HR', leaveBalance:14, noticeDays:0, lastWorkingDay:'', exitReason:'', assets:{laptop:true,idCard:true,accessCard:true}, onboarding:{offer:true,documents:true,idIssued:true,orientation:true}},
  {id:'EMP005', name:'Karan Mehta', dept:'Marketing', position:'Marketing Analyst', status:'Notice Period', salary:36000, avatar:'KM', color:'', joiningDate:'2022-06-20', probationEnd:'2022-12-20', manager:'Admin / HR', leaveBalance:9, noticeDays:23, lastWorkingDay:'2026-10-07', exitReason:'Career opportunity', assets:{laptop:true,idCard:true,accessCard:false}, onboarding:{offer:true,documents:true,idIssued:true,orientation:true}},
  {id:'EMP006', name:'Neha Deshmukh', dept:'Operations', position:'Ops Coordinator', status:'Active', salary:32000, avatar:'ND', color:'pink', joiningDate:'2024-09-12', probationEnd:'2025-03-12', manager:'Admin / HR', leaveBalance:15, noticeDays:0, lastWorkingDay:'', exitReason:'', assets:{laptop:true,idCard:true,accessCard:true}, onboarding:{offer:true,documents:true,idIssued:true,orientation:true}},
  {id:'EMP007', name:'Farhan Sheikh', dept:'IT', position:'QA Engineer', status:'Active', salary:40000, avatar:'FS', color:'green', joiningDate:'2025-05-19', probationEnd:'2025-11-19', manager:'Rahul Sharma', leaveBalance:17, noticeDays:0, lastWorkingDay:'', exitReason:'', assets:{laptop:true,idCard:true,accessCard:true}, onboarding:{offer:true,documents:true,idIssued:true,orientation:true}},
  {id:'EMP008', name:'Priya Nair', dept:'HR', position:'Recruiter', status:'Alumni', salary:33000, avatar:'PN', color:'purple', joiningDate:'2021-03-01', probationEnd:'2021-09-01', manager:'Admin / HR', leaveBalance:4, noticeDays:0, lastWorkingDay:'2026-06-30', exitReason:'Relocation', assets:{laptop:false,idCard:false,accessCard:false}, onboarding:{offer:true,documents:true,idIssued:true,orientation:true}}
];

let attendanceToday = {};
employees.forEach((e,i)=>{ attendanceToday[e.id] = i===3 ? 'Absent' : 'Present'; });

let leaveRequests = [
  {id:1, empName:'Sana Iyer', from:'2026-09-05', to:'2026-09-06', reason:'Family function', status:'Pending'},
  {id:2, empName:'Farhan Sheikh', from:'2026-08-20', to:'2026-08-21', reason:'Medical', status:'Approved'}
];

let reviews = {};
employees.forEach((e,i)=>{ reviews[e.id] = {rating: 3 + (i%3), note:'Consistent performer this quarter.'}; });

let insuranceApplications = [
  {id:1, empId:'EMP004', empName:'Sana Iyer', plan:'Standard', sumInsured:500000, nominee:'Rekha Iyer', relation:'Mother', submittedOn:'2026-08-10', status:'Under Review', remarks:''}
];
let insIdCounter = 2;

/* Fills in SL/EL/CL leave-balance and document fields for any employee that doesn't have them yet
   (keeps older saved localStorage records compatible with the new employee profile view) */
function ensureEmployeeExtras(){
  employees.forEach((e,i)=>{
    if(!e.sl) e.sl = {total:12, used: (i*2)%6};
    if(!e.el) e.el = {total:15, used: (i*3)%8};
    if(!e.cl) e.cl = {total:8, used: i%4};
    if(!e.documents){
      e.documents = [
        {name:'Aadhaar Card', type:'ID Proof', status:'Verified'},
        {name:'PAN Card', type:'ID Proof', status:'Verified'},
        {name:'Offer Letter', type:'HR Document', status:'Verified'},
        {name:'Educational Certificates', type:'Qualification', status: i%2===0 ? 'Verified' : 'Pending'}
      ];
    }
  });
}

let empIdCounter = employees.length + 1;
let leaveIdCounter = 3;
let empModalMode = 'add';
let empModalEditId = null;
let chartsCreated = false;
let attendancePageChartCreated = false;
let analyticsChartsCreated = false;

/* =====================================================
   PERSISTENCE (localStorage)
===================================================== */
const STORAGE_KEYS = {
  employees:'nexorahr_employees', attendance:'nexorahr_attendance',
  leaves:'nexorahr_leaves', reviews:'nexorahr_reviews',
  theme:'nexorahr_theme', profile:'nexorahr_profile',
  remember:'nexorahr_remember', emailNotif:'nexorahr_emailnotif', audit:'nexorahr_audit', currentUser:'nexorahr_currentUser',
  insurance:'nexorahr_insurance', accounts:'nexorahr_accounts'
};

function loadPersisted(){
  try{
    const e = localStorage.getItem(STORAGE_KEYS.employees);
    if(e) employees = JSON.parse(e);
    const a = localStorage.getItem(STORAGE_KEYS.attendance);
    if(a) attendanceToday = JSON.parse(a);
    const l = localStorage.getItem(STORAGE_KEYS.leaves);
    if(l) leaveRequests = JSON.parse(l);
    const r = localStorage.getItem(STORAGE_KEYS.reviews);
    if(r) reviews = JSON.parse(r);
    const au = localStorage.getItem(STORAGE_KEYS.audit); if(au) auditLog = JSON.parse(au);
    const cu = localStorage.getItem(STORAGE_KEYS.currentUser); if(cu) currentUser = JSON.parse(cu);
    const ins = localStorage.getItem(STORAGE_KEYS.insurance); if(ins) insuranceApplications = JSON.parse(ins);
  }catch(err){ console.warn('Could not load saved data, using defaults.', err); }

  ensureEmployeeExtras();

  empIdCounter = employees.reduce((max,e)=>{
    const num = parseInt((e.id||'').replace(/\D/g,'')) || 0;
    return Math.max(max, num);
  }, 0) + 1;
  leaveIdCounter = leaveRequests.reduce((max,r)=> Math.max(max, r.id||0), 0) + 1;
  insIdCounter = insuranceApplications.reduce((max,a)=> Math.max(max, a.id||0), 0) + 1;
}


let auditLog = [];
let currentUser = {username:'admin', role:'Admin/HR', employeeId:null};

function addAudit(action, details){
  auditLog.unshift({time:new Date().toLocaleString(), user:currentUser.username, role:currentUser.role, action, details});
  auditLog = auditLog.slice(0,100);
  try{ localStorage.setItem(STORAGE_KEYS.audit, JSON.stringify(auditLog)); }catch(err){}
  renderAudit();
}

function statusClass(status){
  return ({
    'Active':'status-active','Onboarding':'status-onboarding','On Probation':'status-probation',
    'Notice Period':'status-notice','Resigned':'status-resigned','Terminated':'status-terminated','Alumni':'status-alumni'
  })[status] || 'status-active';
}

function daysBetweenToday(dateStr){
  if(!dateStr) return 0;
  return Math.ceil((new Date(dateStr+'T00:00:00')-new Date())/86400000);
}

function lifecycleProgress(e){
  if(e.status==='Onboarding') return 'Onboarding';
  if(e.status==='On Probation') return 'On Probation';
  if(e.status==='Notice Period') return 'Notice Period';
  if(e.status==='Resigned' || e.status==='Terminated' || e.status==='Alumni') return e.status;
  return 'Active';
}

function openLifecycle(id){
  const e=employees.find(x=>x.id===id); if(!e) return;
  const checks=e.onboarding||{};
  const items=[['Offer accepted',checks.offer],['Documents submitted',checks.documents],['ID / laptop issued',checks.idIssued],['Orientation done',checks.orientation]];
  const checklist=items.map(([label,done])=>`<div class="check-item"><input type="checkbox" ${done?'checked':''} onchange="toggleOnboarding('${e.id}','${label}',this.checked)"> ${label}</div>`).join('');
  const prob=e.probationEnd ? daysBetweenToday(e.probationEnd) : 0;
  document.getElementById('lifecycleModalTitle').innerText=e.name+' — Lifecycle';
  document.getElementById('lifecycleModalBody').innerHTML=`
    <p><span class="status ${statusClass(e.status)}">${e.status}</span> <span class="badge">${e.id}</span></p>
    <div class="badge-row"><span class="badge">Manager: ${e.manager||'Admin / HR'}</span><span class="badge">Leave balance: ${e.leaveBalance||0} days</span></div>
    <div class="readonly-note">Joining: ${e.joiningDate||'—'} · Probation review: ${e.probationEnd||'—'} ${e.status==='On Probation' ? '('+(prob>0?prob+' days left':'review due')+')':''}</div>
    <h4 style="margin:16px 0 8px;font-size:12px;">Joining Checklist</h4><div class="checklist">${checklist}</div>
    <div class="modal-actions">
      ${e.status==='Onboarding' ? `<button class="btn btn-success" onclick="setEmployeeStatus('${e.id}','On Probation')">Move to Probation</button>`:''}
      ${e.status==='On Probation' ? `<button class="btn btn-success" onclick="setEmployeeStatus('${e.id}','Active')">Confirm Employee</button>`:''}
      ${['Active','On Probation'].includes(e.status) ? `<button class="btn btn-outline" onclick="openExitModal('${e.id}')">Start Offboarding</button>`:''}
      ${e.status==='Notice Period' ? `<button class="btn btn-primary" onclick="completeExit('${e.id}')">Complete Exit → Alumni</button>`:''}
    </div>`;
  openModal('lifecycleModal');
}

function toggleOnboarding(id,label,checked){
  const e=employees.find(x=>x.id===id); if(!e) return;
  e.onboarding=e.onboarding||{};
  const key=label==='Offer accepted'?'offer':label==='Documents submitted'?'documents':label==='ID / laptop issued'?'idIssued':'orientation';
  e.onboarding[key]=checked;
  saveAll(); addAudit('Onboarding checklist',`${e.name}: ${label} marked ${checked?'complete':'incomplete'}`);
}

function setEmployeeStatus(id,status){
  const e=employees.find(x=>x.id===id); if(!e) return;
  e.status=status;
  if(status==='Active' && e.probationEnd && daysBetweenToday(e.probationEnd)<0) e.confirmedDate=new Date().toISOString().slice(0,10);
  saveAll(); addAudit('Status changed',`${e.name} moved to ${status}`);
  closeModal('lifecycleModal'); renderEmployees(); renderLifecycle(); refreshAll(); showToast(`${e.name} is now ${status}.`);
}

function openExitModal(id){
  const e=employees.find(x=>x.id===id); if(!e) return;
  document.getElementById('exitEmpId').value=id;
  document.getElementById('exitDate').value=e.lastWorkingDay || '';
  document.getElementById('exitReason').value=e.exitReason || '';
  openModal('exitModal');
}

function saveExit(){
  const id=document.getElementById('exitEmpId').value, e=employees.find(x=>x.id===id);
  const type=document.getElementById('exitType').value, date=document.getElementById('exitDate').value, reason=document.getElementById('exitReason').value.trim();
  if(!e||!date){showToast('Please select the last working day.');return;}
  e.status='Notice Period'; e.exitType=type; e.lastWorkingDay=date; e.exitReason=reason||'Not specified'; e.noticeDays=Math.max(0,daysBetweenToday(date));
  saveAll(); addAudit('Offboarding started',`${e.name}: ${type}, last working day ${date}`);
  closeModal('exitModal'); renderEmployees(); renderLifecycle(); refreshAll(); showToast(`Offboarding started for ${e.name}.`);
}

function completeExit(id){
  const e=employees.find(x=>x.id===id); if(!e) return;
  e.status='Alumni'; e.noticeDays=0;
  saveAll(); addAudit('Exit completed',`${e.name} moved to Alumni; employee record retained.`);
  closeModal('lifecycleModal'); renderEmployees(); renderLifecycle(); refreshAll(); showToast(`${e.name} moved to Alumni. Record retained.`);
}

function openSettlement(id){
  const e=employees.find(x=>x.id===id); if(!e) return;
  const basic=Math.round(e.salary*0.6), leaveEncash=Math.round((e.leaveBalance||0)*(e.salary/30));
  const deductions=Math.round(e.salary*0.08)+(e.assets && Object.values(e.assets).some(v=>v) ? 0 : 0);
  const net=basic+leaveEncash-deductions;
  document.getElementById('settlementTitle').innerText='Full & Final Settlement — '+e.name;
  document.getElementById('settlementBody').innerHTML=`
    <div class="payslip-line"><span>Pending salary</span><span>₹${basic.toLocaleString('en-IN')}</span></div>
    <div class="payslip-line"><span>Leave encashment (${e.leaveBalance||0} days)</span><span>₹${leaveEncash.toLocaleString('en-IN')}</span></div>
    <div class="payslip-line"><span>Estimated deductions</span><span>-₹${deductions.toLocaleString('en-IN')}</span></div>
    <div class="payslip-line total"><span>Estimated settlement</span><span>₹${net.toLocaleString('en-IN')}</span></div>
    <h4 style="margin:16px 0 8px;font-size:12px;">Asset Return Checklist</h4>
    <div class="checklist">${[['Laptop','laptop'],['ID Card','idCard'],['Access Card','accessCard']].map(([l,k])=>`<div class="check-item"><input type="checkbox" ${e.assets&&e.assets[k]?'':'checked'} onchange="toggleAsset('${e.id}','${k}',this.checked)"> ${l} returned</div>`).join('')}</div>
    <div class="readonly-note">Demo calculation for the prototype — actual payroll/F&F rules should be configured to company policy.</div>`;
  openModal('settlementModal');
}

function toggleAsset(id,key,returned){
  const e=employees.find(x=>x.id===id); if(!e)return;
  e.assets=e.assets||{}; e.assets[key]=!returned;
  saveAll(); addAudit('Asset checklist',`${e.name}: ${key} ${returned?'returned':'pending'}`);
}

function renderLifecycle(){
  const onBody=document.getElementById('onboardingBody'), offBody=document.getElementById('offboardingBody');
  if(!onBody||!offBody)return;
  const onboarding=employees.filter(e=>['Onboarding','On Probation'].includes(e.status));
  onBody.innerHTML=onboarding.map(e=>{
    const done=Object.values(e.onboarding||{}).filter(Boolean).length;
    const total=4, left=e.probationEnd?daysBetweenToday(e.probationEnd):0;
    return `<tr><td><div class="employee"><div class="employee-avatar ${e.color}">${e.avatar}</div><div><strong>${e.name}</strong><span>${e.id}</span></div></div></td>
      <td><span class="status ${statusClass(e.status)}">${e.status}</span></td><td>${e.joiningDate||'—'}</td>
      <td>${e.probationEnd||'—'}<br><small style="color:var(--muted)">${e.status==='On Probation'?(left>0?left+' days left':'Review due'):''}</small></td>
      <td>${done}/${total} complete</td><td><button class="btn btn-outline btn-sm" onclick="openLifecycle('${e.id}')">Open</button></td></tr>`;
  }).join('') || '<tr><td colspan="6" style="text-align:center;color:var(--muted);padding:20px;">No onboarding/probation employees.</td></tr>';
  const exits=employees.filter(e=>['Notice Period','Resigned','Terminated','Alumni'].includes(e.status));
  offBody.innerHTML=exits.map(e=>{
    const days=e.lastWorkingDay?daysBetweenToday(e.lastWorkingDay):0;
    return `<tr><td><strong>${e.name}</strong><br><small style="color:var(--muted)">${e.id}</small></td>
      <td><span class="status ${statusClass(e.status)}">${e.status}</span></td><td>${e.lastWorkingDay||'—'}</td>
      <td>${e.status==='Notice Period'?(days>0?days+' days left':'Due today / complete exit'):'Completed'}</td>
      <td><button class="btn btn-outline btn-sm" onclick="openSettlement('${e.id}')">F&F</button></td>
      <td><button class="btn btn-outline btn-sm" onclick="openLifecycle('${e.id}')">History</button></td></tr>`;
  }).join('') || '<tr><td colspan="6" style="text-align:center;color:var(--muted);padding:20px;">No offboarding records.</td></tr>';
  document.getElementById('metricOnboarding').innerText=employees.filter(e=>e.status==='Onboarding').length;
  document.getElementById('metricProbation').innerText=employees.filter(e=>e.status==='On Probation').length;
  document.getElementById('metricNotice').innerText=employees.filter(e=>e.status==='Notice Period').length;
  document.getElementById('metricAlumni').innerText=employees.filter(e=>e.status==='Alumni').length;
}

const INSURANCE_PLANS = { Basic:200000, Standard:500000, Premium:1000000 };
const INSURANCE_STAGES = ['Submitted','Under Review','Documents Verified','Approved','Policy Active'];

function updateInsPlanInfo(){
  const plan=document.getElementById('insPlan').value;
  document.getElementById('insSumInsured').value = '₹' + INSURANCE_PLANS[plan].toLocaleString('en-IN');
}

function applyInsurance(){
  if(currentUser.role!=='Employee'){ showToast('Only an employee account can apply for insurance.'); return; }
  const emp = employees.find(e=>e.id===currentUser.employeeId); if(!emp) return;
  const plan = document.getElementById('insPlan').value;
  const nominee = document.getElementById('insNominee').value.trim();
  const relation = document.getElementById('insRelation').value.trim();
  if(!nominee || !relation){ showToast('Please fill in nominee name and relation.'); return; }
  insuranceApplications.push({
    id: insIdCounter++, empId: emp.id, empName: emp.name, plan, sumInsured: INSURANCE_PLANS[plan],
    nominee, relation, submittedOn: new Date().toISOString().slice(0,10),
    status: 'Submitted', remarks: ''
  });
  addAudit('Insurance application submitted', `${emp.name} applied for ${plan} plan`);
  document.getElementById('insNominee').value=''; document.getElementById('insRelation').value=''; document.getElementById('insDoc').value='';
  showToast('Insurance application submitted for HR verification.');
  saveAll(); renderInsurance();
}

function advanceInsurance(id){
  const app = insuranceApplications.find(a=>a.id===id); if(!app) return;
  const idx = INSURANCE_STAGES.indexOf(app.status);
  if(idx < INSURANCE_STAGES.length-1){ app.status = INSURANCE_STAGES[idx+1]; addAudit('Insurance status updated', `${app.empName}'s application moved to ${app.status}`); }
  showToast(app.empName + "'s application is now: " + app.status);
  saveAll(); renderInsurance();
}

function rejectInsurance(id){
  const app = insuranceApplications.find(a=>a.id===id); if(!app) return;
  const remarks = prompt('Reason for rejection:','Incomplete or invalid documents');
  app.status = 'Rejected'; app.remarks = remarks || 'Rejected by HR';
  addAudit('Insurance application rejected', `${app.empName}'s application was rejected`);
  showToast('Application rejected.');
  saveAll(); renderInsurance();
}

function insuranceStatusClass(status){
  if(status==='Policy Active'||status==='Approved') return 'status-active';
  if(status==='Rejected') return 'status-rejected';
  return 'status-pending';
}

function renderInsurance(){
  const body=document.getElementById('insuranceBody'); if(!body) return;
  const isEmployee = currentUser.role==='Employee';
  const applyCard = document.getElementById('insuranceApplyCard');
  if(applyCard) applyCard.style.display = isEmployee ? 'block' : 'none';
  document.getElementById('insuranceListTitle').innerText = isEmployee ? 'My Insurance Applications' : 'All Insurance Applications';
  document.getElementById('insuranceListSubtitle').innerText = isEmployee ? 'Track the status of your submitted applications' : 'Verify documents and approve/reject employee insurance requests';

  const list = isEmployee ? insuranceApplications.filter(a=>a.empId===currentUser.employeeId) : insuranceApplications;
  body.innerHTML = list.map(a=>{
    let actions = '';
    if(!isEmployee){
      if(!['Approved','Policy Active','Rejected'].includes(a.status)){
        actions = `<button class="btn btn-outline btn-sm" onclick="advanceInsurance(${a.id})">Move to: ${INSURANCE_STAGES[INSURANCE_STAGES.indexOf(a.status)+1]}</button>
        <button class="btn btn-danger btn-sm" onclick="rejectInsurance(${a.id})">Reject</button>`;
      } else if(a.status==='Approved'){
        actions = `<button class="btn btn-outline btn-sm" onclick="advanceInsurance(${a.id})">Activate Policy</button>`;
      } else {
        actions = a.status==='Rejected' ? `<span style="color:var(--muted);font-size:11px;">${a.remarks}</span>` : '—';
      }
    } else {
      actions = a.status==='Rejected' ? `<span style="color:var(--muted);font-size:11px;">${a.remarks}</span>` : '—';
    }
    return `<tr>
      <td>${a.empName}</td><td>${a.plan}</td><td>₹${a.sumInsured.toLocaleString('en-IN')}</td>
      <td>${a.nominee} (${a.relation})</td><td>${a.submittedOn}</td>
      <td><span class="status ${insuranceStatusClass(a.status)}">${a.status}</span></td>
      <td>${actions}</td>
    </tr>`;
  }).join('') || `<tr><td colspan="7" style="text-align:center;color:var(--muted);padding:20px;">No insurance applications ${isEmployee?'yet — submit one above.':'have been submitted.'}</td></tr>`;
}

function renderAudit(){
  const body=document.getElementById('auditBody'); if(!body)return;
  body.innerHTML=auditLog.map(a=>`<tr><td>${a.time}</td><td>${a.user} · ${a.role}</td><td><strong>${a.action}</strong></td><td>${a.details}</td></tr>`).join('') || '<tr><td colspan="4" style="text-align:center;color:var(--muted);padding:20px;">No activity yet.</td></tr>';
}

function renderReminders(){
  const due=[];
  employees.forEach(e=>{
    if(e.status==='On Probation' && e.probationEnd && daysBetweenToday(e.probationEnd)<=14) due.push(`${e.name}: probation review ${daysBetweenToday(e.probationEnd)>0?'in '+daysBetweenToday(e.probationEnd)+' days':'due now'}`);
    if(e.status==='Notice Period' && e.lastWorkingDay && daysBetweenToday(e.lastWorkingDay)<=14) due.push(`${e.name}: last working day ${daysBetweenToday(e.lastWorkingDay)>0?'in '+daysBetweenToday(e.lastWorkingDay)+' days':'is due'}`);
  });
  return due;
}

function saveAll(){
  try{
    localStorage.setItem(STORAGE_KEYS.employees, JSON.stringify(employees));
    localStorage.setItem(STORAGE_KEYS.attendance, JSON.stringify(attendanceToday));
    localStorage.setItem(STORAGE_KEYS.leaves, JSON.stringify(leaveRequests));
    localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(reviews));
    localStorage.setItem(STORAGE_KEYS.audit, JSON.stringify(auditLog));
    localStorage.setItem(STORAGE_KEYS.insurance, JSON.stringify(insuranceApplications));
  }catch(err){ console.warn('Could not save data.', err); }
}

loadPersisted();

/* =====================================================
   LOGIN
===================================================== */
document.getElementById('loginForm').addEventListener('submit', function(event){
  event.preventDefault();
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();
  const message = document.getElementById('loginMessage');

  const savedAccounts = JSON.parse(localStorage.getItem(STORAGE_KEYS.accounts) || '[]');
  const registered = savedAccounts.find(a => a.username.toLowerCase() === username.toLowerCase() && a.password === password);
  const validDemo = (username === 'admin' && password === 'admin123') || (username === 'employee' && password === 'employee123');
  if(validDemo || registered){
    message.style.color = '#16a34a';
    message.innerText = 'Login successful!';
    currentUser = registered
      ? {username:registered.username, role:'Employee', employeeId:registered.employeeId}
      : (username === 'admin' ? {username:'admin',role:'Admin/HR',employeeId:null} : {username:'employee',role:'Employee',employeeId:'EMP001'});
    localStorage.setItem(STORAGE_KEYS.currentUser, JSON.stringify(currentUser));
    addAudit('Login', `${currentUser.role} signed in`);

    if(document.getElementById('rememberMe').checked){
      localStorage.setItem(STORAGE_KEYS.remember, username);
    } else {
      localStorage.removeItem(STORAGE_KEYS.remember);
    }

    setTimeout(function(){
      document.getElementById('loginPage').style.display = 'none';
      document.getElementById('dashboard').style.display = 'block';
      initApp();
    }, 500);
  } else {
    message.style.color = '#dc2626';
    message.innerText = 'Invalid username or password.';
  }
});

function showAuthPanel(panel){
  const choice = document.getElementById('authChoicePanel');
  const login = document.getElementById('loginPanel');
  const register = document.getElementById('registerPanel');
  choice.style.display = panel === 'choice' ? 'block' : 'none';
  login.style.display = panel === 'login' ? 'block' : 'none';
  register.style.display = panel === 'register' ? 'block' : 'none';
}

document.getElementById('registerForm').addEventListener('submit', function(event){
  event.preventDefault();
  const name = document.getElementById('regName').value.trim();
  const username = document.getElementById('regUsername').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const password = document.getElementById('regPassword').value;
  const confirm = document.getElementById('regConfirmPassword').value;
  const message = document.getElementById('registerMessage');
  const accounts = JSON.parse(localStorage.getItem(STORAGE_KEYS.accounts) || '[]');

  if(password !== confirm){
    message.style.color = '#dc2626'; message.innerText = 'Passwords do not match.'; return;
  }
  if(username.toLowerCase() === 'admin' || username.toLowerCase() === 'employee' ||
     accounts.some(a => a.username.toLowerCase() === username.toLowerCase()) ||
     accounts.some(a => a.email.toLowerCase() === email.toLowerCase())){
    message.style.color = '#dc2626'; message.innerText = 'That username or email is already registered.'; return;
  }

  const employeeId = 'EMP' + String(Math.max(0, ...employees.map(e => parseInt((e.id || '').replace(/\D/g,'')) || 0)) + 1).padStart(3,'0');
  accounts.push({name, username, email, password, employeeId, createdAt:new Date().toISOString()});
  localStorage.setItem(STORAGE_KEYS.accounts, JSON.stringify(accounts));

  employees.push({
    id:employeeId, name, dept:'General', position:'Employee', status:'Active', salary:0,
    avatar:name.split(/\s+/).map(p=>p[0]).join('').slice(0,2).toUpperCase(),
    color:'', joiningDate:new Date().toISOString().slice(0,10), probationEnd:'',
    manager:'Admin / HR', leaveBalance:12, noticeDays:0, lastWorkingDay:'', exitReason:'',
    assets:{laptop:false,idCard:false,accessCard:false},
    onboarding:{offer:false,documents:false,idIssued:false,orientation:false}
  });
  localStorage.setItem(STORAGE_KEYS.employees, JSON.stringify(employees));
  message.style.color = '#16a34a';
  message.innerText = 'Account created successfully. You can now sign in.';
  document.getElementById('loginForm').reset();
  document.getElementById('username').value = username;
  document.getElementById('password').value = '';
  setTimeout(()=>showAuthPanel('login'), 1100);
});

function togglePassword(){
  const password = document.getElementById('password');
  password.type = password.type === 'password' ? 'text' : 'password';
}


function applyRoleAccess(){
  const isEmployee=currentUser.role==='Employee';
  document.querySelectorAll('[data-page]').forEach(btn=>{
    if(['lifecycle','org','audit'].includes(btn.dataset.page)) btn.style.display=isEmployee?'none':'flex';
  });
  const empAdd=document.querySelector('#page-employees .btn-primary'); if(empAdd) empAdd.style.display=isEmployee?'none':'inline-block';
  document.querySelectorAll('#page-attendance .btn-danger,#page-attendance .btn-success').forEach(b=>b.style.display=isEmployee?'none':'inline-block');
  document.getElementById('topbarSubtitle').innerText=isEmployee?'Employee self-service · '+(employees.find(e=>e.id===currentUser.employeeId)?.name||'Employee'):'Welcome back, Admin 👋';
}

function logout(){
  document.getElementById('dashboard').style.display = 'none';
  document.getElementById('loginPage').style.display = 'flex';
  showAuthPanel('choice');
  document.getElementById('password').value = '';
  document.getElementById('loginMessage').innerText = '';
}

function sendResetLink(){
  const val = document.getElementById('forgotInput').value.trim();
  closeModal('forgotModal');
  showToast(val ? 'If an account exists for "'+val+'", a reset link has been sent.' : 'Please enter your username or email.');
}

/* =====================================================
   APP INIT (runs once, right after login)
===================================================== */
function initApp(){
  createDashboardCharts();
  renderRecentEmployees();
  renderEmployees();
  renderAttendance();
  renderLeaveForm();
  renderLeaveTable();
  renderPayroll();
  renderPerformance();
  refreshAll();
  renderLifecycle(); renderInsurance(); renderAudit();
  document.getElementById('profileNameTop').innerText=currentUser.role==='Employee'?(employees.find(e=>e.id===currentUser.employeeId)?.name||'Employee'):'Admin';
  document.getElementById('profileRoleTop').innerText=currentUser.role==='Employee'?'Employee':'HR Manager';
  applyRoleAccess();
  seedChat();
}

/* Runs immediately on page load, before login, to restore preferences */
document.addEventListener('DOMContentLoaded', function(){
  document.getElementById('loginPage').style.display = 'flex';
  document.getElementById('dashboard').style.display = 'none';
  const theme = localStorage.getItem(STORAGE_KEYS.theme);
  if(theme){
    document.documentElement.setAttribute('data-theme', theme);
    document.getElementById('darkModeToggle').checked = (theme === 'dark');
  }

  const remembered = localStorage.getItem(STORAGE_KEYS.remember);
  if(remembered){
    document.getElementById('username').value = remembered;
    document.getElementById('rememberMe').checked = true;
  }

  const profileRaw = localStorage.getItem(STORAGE_KEYS.profile);
  if(profileRaw){
    try{
      const p = JSON.parse(profileRaw);
      if(p.name){
        document.getElementById('settingsName').value = p.name;
        document.querySelectorAll('.profile strong').forEach(el => el.innerText = p.name);
        document.getElementById('profileAvatarLetter').innerText = p.name.charAt(0).toUpperCase();
      }
      if(p.email) document.getElementById('settingsEmail').value = p.email;
    }catch(err){ /* ignore malformed profile data */ }
  }

  const emailNotif = localStorage.getItem(STORAGE_KEYS.emailNotif);
  if(emailNotif !== null){
    document.getElementById('emailNotifToggle').checked = (emailNotif === 'true');
  }

  document.addEventListener('keydown', function(e){
    if((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k'){
      e.preventDefault();
      document.getElementById('chatPanel').classList.add('open');
      document.getElementById('chatInput').focus();
    }
  });
});

/* =====================================================
   PAGE NAVIGATION
===================================================== */
function showPage(pageId, el){
  document.querySelectorAll('.menu-item').forEach(m=>m.classList.remove('active'));
  if(el && !el.innerText.includes('Logout')) el.classList.add('active');

  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById('page-'+pageId).classList.add('active');

  const titles = {
    dashboard:['Dashboard','Welcome back, Admin 👋'],
    employees:['Employees','Manage your workforce'],
    attendance:['Attendance','Track daily presence'],
    leave:['Leave Management','Requests and approvals'],
    payroll:['Payroll','Salary and payslips'],
    performance:['Performance','Reviews and ratings'],
    analytics:['Analytics','Deeper workforce insights'],
    settings:['Settings','Your account preferences'],
    lifecycle:['HR Lifecycle','Onboarding, probation, offboarding and alumni'],
    insurance:['Insurance','Apply, verify and approve health insurance'],
    audit:['Audit Log','Activity history and change tracking'],
    recruitment:['Recruitment','Candidate pipeline and hiring workflow'],
    onboarding:['Onboarding','New joiner setup and checklist tracking'],
    training:['Training & Development','Learning, skills and course completion']
  };
  document.getElementById('topbarTitle').innerText = titles[pageId][0];
  document.getElementById('topbarSubtitle').innerText = titles[pageId][1];

  closeAllDropdowns();
  if(pageId === 'attendance') createAttendancePageChart();
  if(pageId === 'analytics') createAnalyticsCharts();
  if(pageId === 'lifecycle') renderLifecycle();
  if(pageId === 'insurance') { updateInsPlanInfo(); renderInsurance(); }
  if(pageId === 'audit') renderAudit();
}

/* =====================================================
   DROPDOWNS
===================================================== */
function toggleDropdown(id){
  const el = document.getElementById(id);
  const isOpen = el.classList.contains('open');
  closeAllDropdowns();
  if(!isOpen) el.classList.add('open');
  if(id==='notifDropdown') document.getElementById('notifDot').style.display='none';
}
function closeAllDropdowns(){
  document.querySelectorAll('.dropdown').forEach(d=>d.classList.remove('open'));
}
document.addEventListener('click', function(e){
  if(!e.target.closest('.topbar-right')) closeAllDropdowns();
});

/* =====================================================
   MODALS
===================================================== */
function openModal(id){ document.getElementById(id).classList.add('open'); }
function closeModal(id){ document.getElementById(id).classList.remove('open'); }

/* =====================================================
   TOAST
===================================================== */
function showToast(msg){
  const t = document.getElementById('toast');
  t.innerText = msg;
  t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'), 2200);
}

/* =====================================================
   CSV EXPORT
===================================================== */
function downloadCSV(filename, rows){
  const csv = rows.map(r => r.map(v => '"' + String(v).replace(/"/g,'""') + '"').join(',')).join('\n');
  const blob = new Blob([csv], {type:'text/csv'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  URL.revokeObjectURL(url);
}

function exportEmployeesCSV(){
  const rows = [['ID','Name','Department','Position','Status','Salary','Attrition Risk']];
  employees.forEach(e => rows.push([e.id, e.name, e.dept, e.position, e.status, e.salary, computeRisk(e).label]));
  downloadCSV('nexorahr_employees.csv', rows);
  showToast('Employees exported to CSV.');
}

function exportPayrollCSV(){
  const rows = [['ID','Name','Department','Monthly Salary']];
  employees.forEach(e => rows.push([e.id, e.name, e.dept, e.salary]));
  downloadCSV('nexorahr_payroll.csv', rows);
  showToast('Payroll exported to CSV.');
}

/* =====================================================
   ATTRITION RISK (simple weighted score, computed live)
===================================================== */
function computeRisk(e){
  const factors = [];
  let score = 0;

  const att = attendanceToday[e.id] || 'Present';
  if(att === 'Absent'){ score += 1; factors.push({label:'Marked absent today', points:1}); }
  else factors.push({label:'Present today', points:0});

  const pendingCount = leaveRequests.filter(r => r.empName === e.name && r.status === 'Pending').length;
  if(pendingCount > 0){ score += 1; factors.push({label: pendingCount + ' pending leave request(s)', points:1}); }
  else factors.push({label:'No pending leave requests', points:0});

  const rating = (reviews[e.id] && reviews[e.id].rating) || 3;
  if(rating <= 2){ score += 2; factors.push({label:'Low performance rating ('+rating+'/5)', points:2}); }
  else if(rating === 3){ score += 1; factors.push({label:'Average performance rating (3/5)', points:1}); }
  else factors.push({label:'Strong performance rating ('+rating+'/5)', points:0});

  let label = 'Low', cls = 'risk-low';
  if(score >= 3){ label = 'High'; cls = 'risk-high'; }
  else if(score >= 1){ label = 'Medium'; cls = 'risk-medium'; }
  return {score, label, cls, factors};
}

function showRiskExplain(id){
  const e = employees.find(x => x.id === id);
  if(!e) return;
  const r = computeRisk(e);
  document.getElementById('riskModalTitle').innerText = 'Attrition Risk — ' + e.name;
  document.getElementById('riskModalBody').innerHTML = `
    <p style="margin-bottom:12px;"><span class="status ${r.cls}">${r.label} risk</span> &nbsp; score ${r.score}/4</p>
    ${r.factors.map(f => `<div class="payslip-line"><span>${f.label}</span><span>+${f.points}</span></div>`).join('')}
    <p style="color:var(--muted);font-size:11px;margin-top:14px;">This score is computed live from today's attendance, pending leave requests and the latest performance rating — a transparent, explainable model rather than a black box.</p>
  `;
  openModal('riskModal');
}

/* =====================================================
   EMPLOYEES
===================================================== */
function renderRecentEmployees(){
  const body = document.getElementById('recentEmpBody');
  body.innerHTML = employees.slice(0,3).map(e => `
    <tr>
      <td><div class="employee"><div class="employee-avatar ${e.color}">${e.avatar}</div>
        <div><strong>${e.name}</strong><span>${e.id}</span></div></div></td>
      <td>${e.dept}</td><td>${e.position}</td>
      <td><span class="status status-active">${e.status}</span></td>
    </tr>`).join('');
}

function renderEmployees(){
  const search=(document.getElementById('empSearch')?.value||'').toLowerCase();
  const sf=(document.getElementById('empStatusFilter')?.value||'');
  const body=document.getElementById('employeesBody');
  let filtered=employees.filter(e=>
    (e.name.toLowerCase().includes(search)||e.dept.toLowerCase().includes(search)||e.position.toLowerCase().includes(search)) &&
    (!sf || e.status===sf)
  );
  if(currentUser.role==='Employee') filtered=filtered.filter(e=>e.id===currentUser.employeeId);
  body.innerHTML=filtered.map(e=>{
    const risk=computeRisk(e);
    return `<tr>
      <td><div class="employee" style="cursor:pointer" onclick="openEmployeeProfile('${e.id}')"><div class="employee-avatar ${e.color}">${e.avatar}</div><div><strong>${e.name}</strong><span>${e.id}</span></div></div></td>
      <td>${e.dept}</td><td>${e.position}</td>
      <td><span class="status ${statusClass(e.status)}">${e.status}</span></td>
      <td>₹${e.salary.toLocaleString('en-IN')}</td>
      <td><span class="status ${risk.cls}" style="cursor:pointer" onclick="showRiskExplain('${e.id}')">${risk.label} ℹ️</span></td>
      <td>
        <button class="btn btn-outline btn-sm" onclick="openEmployeeProfile('${e.id}')">👁️ View</button>
        <button class="btn btn-outline btn-sm" onclick="openLifecycle('${e.id}')">🔄 Lifecycle</button>
        ${currentUser.role==='Admin/HR'?`<button class="btn btn-outline btn-sm" onclick="openEditEmployeeModal('${e.id}')">✏️ Edit</button>
        ${['Active','On Probation'].includes(e.status)?`<button class="btn btn-danger btn-sm" onclick="openExitModal('${e.id}')">Exit</button>`:''}`:''}
      </td>
    </tr>`;
  }).join('') || '<tr><td colspan="7" style="text-align:center;color:var(--muted);padding:20px;">No employees found.</td></tr>';
}

function openEmployeeProfile(id){
  const e = employees.find(x=>x.id===id); if(!e) return;
  document.getElementById('empProfileHeader').innerHTML = `
    <div class="employee-avatar ${e.color}" style="width:56px;height:56px;font-size:20px;">${e.avatar}</div>
    <div>
      <h3 style="margin-bottom:2px;">${e.name} <span style="font-weight:400;color:var(--muted);font-size:12px;">${e.id}</span></h3>
      <div style="color:var(--muted);font-size:13px;">${e.position} · ${e.dept}</div>
      <div style="margin-top:4px;"><span class="status ${statusClass(e.status)}">${e.status}</span></div>
    </div>
    <div style="margin-left:auto;text-align:right;font-size:12px;color:var(--muted);">
      <div><strong style="color:var(--text);">Joined:</strong> ${e.joiningDate||'—'}</div>
      <div><strong style="color:var(--text);">Manager:</strong> ${e.manager||'Admin / HR'}</div>
    </div>`;

  const sl=e.sl||{total:12,used:0}, el=e.el||{total:15,used:0}, cl=e.cl||{total:8,used:0};
  document.getElementById('empProfileLeaveGrid').innerHTML = `
    <div class="metric"><small>Sick Leave (SL)</small><strong>${sl.total-sl.used}/${sl.total}</strong></div>
    <div class="metric"><small>Earned Leave (EL)</small><strong>${el.total-el.used}/${el.total}</strong></div>
    <div class="metric"><small>Casual Leave (CL)</small><strong>${cl.total-cl.used}/${cl.total}</strong></div>`;

  const docs = e.documents || [];
  document.getElementById('empProfileDocsBody').innerHTML = docs.map((d,i)=>`
    <tr><td>${d.name}</td><td>${d.type}</td>
      <td><span class="status ${d.status==='Verified'?'status-active':'status-pending'}">${d.status}</span></td>
      <td>${currentUser.role==='Admin/HR' && d.status!=='Verified' ? `<button class="btn btn-outline btn-sm" onclick="verifyEmployeeDoc('${e.id}',${i})">Verify</button>` : '—'}</td>
    </tr>`).join('') || `<tr><td colspan="4" style="text-align:center;color:var(--muted);padding:14px;">No documents on file.</td></tr>`;

  document.getElementById('empProfileUploadRow').innerHTML = currentUser.role==='Admin/HR'
    ? `<div class="form-row"><div class="field"><label>Add Document</label><input type="text" id="newDocName" placeholder="Document name"></div>
        <div class="field"><label>Type</label><input type="text" id="newDocType" placeholder="e.g. ID Proof"></div></div>
       <button class="btn btn-primary btn-sm" onclick="addEmployeeDoc('${e.id}')">+ Add Document</button>`
    : '';

  openModal('empProfileModal');
}

function addEmployeeDoc(id){
  const e = employees.find(x=>x.id===id); if(!e) return;
  const name = document.getElementById('newDocName').value.trim();
  const type = document.getElementById('newDocType').value.trim() || 'General';
  if(!name){ showToast('Enter a document name first.'); return; }
  e.documents = e.documents || [];
  e.documents.push({name, type, status:'Pending'});
  addAudit('Document added', `${name} added to ${e.name}'s profile`);
  saveAll();
  openEmployeeProfile(id);
}

function verifyEmployeeDoc(id, idx){
  const e = employees.find(x=>x.id===id); if(!e || !e.documents || !e.documents[idx]) return;
  e.documents[idx].status = 'Verified';
  addAudit('Document verified', `${e.documents[idx].name} verified for ${e.name}`);
  saveAll();
  openEmployeeProfile(id);
}

function addMonths(dateStr,months){ const d=new Date(dateStr+'T00:00:00'); d.setMonth(d.getMonth()+months); return d.toISOString().slice(0,10); }
function renderManagerOptions(){ const s=document.getElementById('newEmpManager'); if(s) s.innerHTML='<option>Admin / HR</option>'+employees.map(e=>`<option>${e.name}</option>`).join(''); }

function openAddEmployeeModal(){
  empModalMode = 'add'; empModalEditId = null;
  renderManagerOptions();
  document.getElementById('empModalTitle').innerText = 'Add Employee';
  document.getElementById('empModalSubmitBtn').innerText = 'Add Employee';
  document.getElementById('newEmpName').value = '';
  document.getElementById('newEmpDept').value = 'IT';
  document.getElementById('newEmpPosition').value = '';
  document.getElementById('newEmpSalary').value = '30000';
  document.getElementById('newEmpJoiningDate').value = new Date().toISOString().slice(0,10);
  document.getElementById('newEmpStatus').value = 'Onboarding';
  openModal('addEmployeeModal');
}

function openEditEmployeeModal(id){
  const e = employees.find(x => x.id === id);
  if(!e) return;
  empModalMode = 'edit'; empModalEditId = id;
  document.getElementById('empModalTitle').innerText = 'Edit Employee';
  document.getElementById('empModalSubmitBtn').innerText = 'Save Changes';
  document.getElementById('newEmpName').value = e.name;
  document.getElementById('newEmpDept').value = e.dept;
  document.getElementById('newEmpPosition').value = e.position;
  document.getElementById('newEmpSalary').value = e.salary;
  document.getElementById('newEmpJoiningDate').value = e.joiningDate || '';
  document.getElementById('newEmpStatus').value = e.status;
  renderManagerOptions();
  document.getElementById('newEmpManager').value = e.manager || 'Admin / HR';
  openModal('addEmployeeModal');
}

function saveEmployeeModal(){
  const name = document.getElementById('newEmpName').value.trim();
  const dept = document.getElementById('newEmpDept').value;
  const position = document.getElementById('newEmpPosition').value.trim();
  const salary = parseInt(document.getElementById('newEmpSalary').value) || 0;
  const joiningDate=document.getElementById('newEmpJoiningDate').value || new Date().toISOString().slice(0,10);
  const status=document.getElementById('newEmpStatus').value;
  const manager=document.getElementById('newEmpManager').value;
  if(!name || !position){ showToast('Please fill in name and position.'); return; }

  if(empModalMode === 'add'){
    const id = 'EMP' + String(empIdCounter++).padStart(3,'0');
    const initials = name.split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2);
    const colors = ['','pink','green','purple'];
    const color = colors[employees.length % colors.length];
    employees.push({id, name, dept, position, status, salary, avatar:initials, color, joiningDate, probationEnd:addMonths(joiningDate,3), manager, leaveBalance:12, noticeDays:0, lastWorkingDay:'', exitReason:'', assets:{laptop:true,idCard:true,accessCard:true}, onboarding:{offer:true,documents:false,idIssued:false,orientation:false}, sl:{total:12,used:0}, el:{total:15,used:0}, cl:{total:8,used:0}, documents:[{name:'Offer Letter',type:'HR Document',status:'Verified'}]});
    reviews[id] = {rating:3, note:'No reviews yet.'};
    attendanceToday[id] = 'Present';
    showToast(name + ' added successfully!');
    addAudit('Employee created',`${name} added as ${status}`);
  } else {
    const e = employees.find(x => x.id === empModalEditId);
    if(e){ e.name = name; e.dept = dept; e.position = position; e.salary = salary; e.joiningDate=joiningDate; e.status=status; e.manager=manager; }
    showToast('Employee updated.');
     addAudit('Employee updated',`${name} (${e?.id||empModalEditId}) details updated`);
  }

  closeModal('addEmployeeModal');
  renderRecentEmployees(); renderAttendance(); renderPayroll(); renderPerformance(); renderLeaveForm();
  saveAll();
  refreshAll();
}

function deleteEmployee(id){
  const e=employees.find(x=>x.id===id); if(!e) return;
  if(currentUser.role!=='Admin/HR'){showToast('Only Admin/HR can manage employee records.');return;}
  if(!confirm('This employee will be moved to Alumni instead of being deleted. Continue?')) return;
  e.status='Alumni';
  e.lastWorkingDay=e.lastWorkingDay || new Date().toISOString().slice(0,10);
  e.noticeDays=0;
  saveAll(); addAudit('Employee archived',`${e.name} retained as Alumni instead of deleting the record.`);
  renderRecentEmployees(); renderAttendance(); renderPayroll(); renderPerformance(); renderLeaveForm(); renderLifecycle(); renderEmployees(); refreshAll();
  showToast(e.name+' moved to Alumni. History retained.');
}

/* =====================================================
   ATTENDANCE
===================================================== */
function renderAttendance(){
  const body = document.getElementById('attendanceBody');
  body.innerHTML = employees.map(e => {
    const status = attendanceToday[e.id] || 'Present';
    const cls = status === 'Present' ? 'status-present' : 'status-absent';
    return `<tr>
      <td><div class="employee"><div class="employee-avatar ${e.color}">${e.avatar}</div>
        <div><strong>${e.name}</strong><span>${e.id}</span></div></div></td>
      <td>${e.dept}</td>
      <td><span class="status ${cls}">${status}</span></td>
      <td>
        <button class="btn btn-success btn-sm" onclick="setAttendance('${e.id}','Present')">Present</button>
        <button class="btn btn-danger btn-sm" onclick="setAttendance('${e.id}','Absent')">Absent</button>
      </td>
    </tr>`;
  }).join('');
}

function setAttendance(id, status){
  attendanceToday[id] = status;
  const ae=employees.find(e=>e.id===id); if(ae) addAudit('Attendance changed',`${ae.name} marked ${status}`);
  renderAttendance();
  renderRecentEmployees();
  saveAll();
  refreshAll();
}

function markAllPresent(){
  employees.forEach(e => attendanceToday[e.id] = 'Present');
  renderAttendance();
  saveAll();
  refreshAll();
  showToast('All employees marked present.');
}

function createAttendancePageChart(){
  if(attendancePageChartCreated) return;
  attendancePageChartCreated = true;
  new Chart(document.getElementById('attendancePageChart'), {
    type:'bar',
    data:{
      labels:['Mon','Tue','Wed','Thu','Fri','Sat'],
      datasets:[
        {label:'Present', data:[7,8,6,8,7,6], backgroundColor:'#1687e8'},
        {label:'Absent', data:[1,0,2,0,1,2], backgroundColor:'#f59e0b'}
      ]
    },
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'bottom'}},scales:{y:{beginAtZero:true}}}
  });
}

/* =====================================================
   LEAVE MANAGEMENT
===================================================== */
function renderLeaveForm(){
  const sel = document.getElementById('leaveEmp');
  sel.innerHTML = employees.filter(e=>currentUser.role==='Admin/HR'||e.id===currentUser.employeeId).map(e => `<option value="${e.name}">${e.name} (${e.id})</option>`).join('');
}

function renderLeaveTable(){
  const body = document.getElementById('leaveBody');
  body.innerHTML = leaveRequests.map(r => {
    const cls = r.status === 'Approved' ? 'status-active' : (r.status === 'Rejected' ? 'status-rejected' : 'status-pending');
    const actions = r.status === 'Pending' && currentUser.role==='Admin/HR'
      ? `<button class="btn btn-success btn-sm" onclick="updateLeave(${r.id},'Approved')">Approve</button>
         <button class="btn btn-danger btn-sm" onclick="updateLeave(${r.id},'Rejected')">Reject</button>`
      : '—';
    return `<tr>
      <td>${r.empName}</td><td>${r.from}</td><td>${r.to}</td><td>${r.reason}</td>
      <td><span class="status ${cls}">${r.status}</span></td>
      <td>${actions}</td>
    </tr>`;
  }).join('') || '<tr><td colspan="6" style="text-align:center;color:var(--muted);padding:20px;">No leave requests.</td></tr>';
}

function detectLeaveConflicts(){
  const active = leaveRequests.filter(r => r.status !== 'Rejected');
  const conflicts = [];
  for(let i = 0; i < active.length; i++){
    for(let j = i + 1; j < active.length; j++){
      const a = active[i], b = active[j];
      if(a.empName === b.empName) continue;
      const empA = employees.find(e => e.name === a.empName);
      const empB = employees.find(e => e.name === b.empName);
      if(!empA || !empB || empA.dept !== empB.dept) continue;
      if(new Date(a.from) <= new Date(b.to) && new Date(b.from) <= new Date(a.to)){
        conflicts.push({a, b, dept: empA.dept});
      }
    }
  }
  return conflicts;
}

function renderLeaveConflicts(){
  const conflicts = detectLeaveConflicts();
  const card = document.getElementById('conflictCard');
  const body = document.getElementById('conflictBody');
  if(conflicts.length === 0){ card.style.display = 'none'; return; }
  card.style.display = 'block';
  body.innerHTML = conflicts.map(c => `
    <div class="insight"><div class="insight-icon orange-insight">⚠️</div>
      <div><strong>${c.dept} department overlap</strong>
      <p>${c.a.empName} (${c.a.from} → ${c.a.to}) overlaps with ${c.b.empName} (${c.b.from} → ${c.b.to}). Consider staggering these dates.</p></div>
    </div>`).join('');
}

function applyLeave(){
  const empName = document.getElementById('leaveEmp').value;
  const from = document.getElementById('leaveFrom').value;
  const to = document.getElementById('leaveTo').value;
  const reason = document.getElementById('leaveReason').value.trim();
  if(!empName || !from || !to || !reason){ showToast('Please fill all leave fields.'); return; }
  if(new Date(to) < new Date(from)){ showToast('"To" date cannot be before "From" date.'); return; }

  leaveRequests.unshift({id:leaveIdCounter++, empName, from, to, reason, status:'Pending', approvalStage:'Manager'});
  addAudit('Leave submitted',`${empName}: ${from} → ${to}`);
  document.getElementById('leaveFrom').value = '';
  document.getElementById('leaveTo').value = '';
  document.getElementById('leaveReason').value = '';
  renderLeaveTable();
  saveAll();
  refreshAll();
  showToast('Leave request submitted.');
}

function updateLeave(id, status){
  const req = leaveRequests.find(r => r.id === id);
  if(req){ req.status = status; req.approvalStage = status==='Approved' ? 'HR Approved' : 'Rejected'; addAudit('Leave decision',`${req.empName}: ${status}`); }
  renderLeaveTable();
  saveAll();
  refreshAll();
  showToast('Leave request ' + status.toLowerCase() + '.');
}

/* =====================================================
   PAYROLL
===================================================== */
function renderPayroll(){
  const body = document.getElementById('payrollBody');
  body.innerHTML = employees.map(e => `
    <tr>
      <td><div class="employee"><div class="employee-avatar ${e.color}">${e.avatar}</div>
        <div><strong>${e.name}</strong><span>${e.id}</span></div></div></td>
      <td>${e.dept}</td>
      <td>₹${e.salary.toLocaleString('en-IN')}</td>
      <td><span class="status status-active">Processed</span></td>
      <td><button class="btn btn-outline btn-sm" onclick="generatePayslip('${e.id}')">Generate Payslip</button></td>
    </tr>`).join('');
}

function generatePayslip(id){
  const e = employees.find(x => x.id === id);
  if(!e) return;
  const basic = Math.round(e.salary * 0.6);
  const hra = Math.round(e.salary * 0.2);
  const allowances = e.salary - basic - hra;
  const deductions = Math.round(e.salary * 0.1);
  const net = e.salary - deductions;

  document.getElementById('payslipTitle').innerText = 'Payslip — ' + e.name;
  document.getElementById('payslipBody').innerHTML = `
    <p style="color:var(--muted);font-size:12px;margin-bottom:10px;">${e.position} · ${e.dept} · ${e.id}</p>
    <div class="payslip-line"><span>Basic Pay</span><span>₹${basic.toLocaleString('en-IN')}</span></div>
    <div class="payslip-line"><span>HRA</span><span>₹${hra.toLocaleString('en-IN')}</span></div>
    <div class="payslip-line"><span>Other Allowances</span><span>₹${allowances.toLocaleString('en-IN')}</span></div>
    <div class="payslip-line"><span>Deductions (PF/Tax est.)</span><span>-₹${deductions.toLocaleString('en-IN')}</span></div>
    <div class="payslip-line total"><span>Net Pay</span><span>₹${net.toLocaleString('en-IN')}</span></div>
  `;
  openModal('payslipModal');
}

function printPayslip(){
  const title = document.getElementById('payslipTitle').innerText;
  const content = document.getElementById('payslipBody').innerHTML;
  document.getElementById('printArea').innerHTML = '<h2 style="margin-bottom:16px;">' + title + '</h2>' + content;
  window.print();
}

/* =====================================================
   PERFORMANCE
===================================================== */
function renderPerformance(){
  const grid = document.getElementById('perfGrid');
  grid.innerHTML = employees.map(e => {
    const r = reviews[e.id] || {rating:3, note:'No reviews yet.'};
    const stars = '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating);
    return `<div class="perf-card">
      <div class="employee"><div class="employee-avatar ${e.color}">${e.avatar}</div>
        <div><strong>${e.name}</strong><span>${e.position}</span></div></div>
      <div class="stars">${stars}</div>
      <small>${r.note}</small><br>
      <button class="btn btn-outline btn-sm" style="margin-top:10px;" onclick="openReview('${e.id}')">Add Review</button>
    </div>`;
  }).join('');
}

function openReview(id){
  document.getElementById('reviewEmpId').value = id;
  const r = reviews[id] || {rating:3, note:''};
  document.getElementById('reviewRating').value = r.rating;
  document.getElementById('reviewNote').value = '';
  openModal('reviewModal');
}

function saveReview(){
  const id = document.getElementById('reviewEmpId').value;
  const rating = Math.min(5, Math.max(1, parseInt(document.getElementById('reviewRating').value) || 3));
  const note = document.getElementById('reviewNote').value.trim() || 'Reviewed.';
  reviews[id] = {rating, note, updatedAt:new Date().toISOString().slice(0,10)};
  const re=employees.find(e=>e.id===id); if(re) addAudit('Performance review',`${re.name}: ${rating}/5`);
  closeModal('reviewModal');
  renderPerformance();
  saveAll();
  refreshAll();
  showToast('Review saved.');
}

/* =====================================================
   STATS + LIVE AI INSIGHTS
===================================================== */
function refreshAll(){
  refreshStats();
  refreshInsights();
  renderEmployees();
  renderLeaveConflicts();
}

function refreshStats(){
  const total = employees.length;
  const present = Object.values(attendanceToday).filter(s => s === 'Present').length;
  const pendingLeave = leaveRequests.filter(r => r.status === 'Pending').length;
  const depts = new Set(employees.map(e => e.dept)).size;

  document.getElementById('statTotalEmp').innerText = total;
  document.getElementById('statPresent').innerText = present;
  document.getElementById('statPresentPct').innerText = (total ? Math.round((present/total)*100) : 0) + '% attendance';
  document.getElementById('statLeave').innerText = pendingLeave;
  document.getElementById('statLeavePct').innerText = (total ? Math.round((pendingLeave/total)*100) : 0) + '% pending requests';
  document.getElementById('statDepts').innerText = depts;
}

function refreshInsights(){
  const total = employees.length;
  const present = Object.values(attendanceToday).filter(s => s === 'Present').length;
  const presentPct = total ? Math.round((present/total)*100) : 0;

  const pendingByDept = {};
  leaveRequests.filter(r => r.status === 'Pending').forEach(r => {
    const emp = employees.find(e => e.name === r.empName);
    const dept = emp ? emp.dept : 'Unknown';
    pendingByDept[dept] = (pendingByDept[dept] || 0) + 1;
  });
  let topDept = null, topCount = 0;
  Object.entries(pendingByDept).forEach(([d,c]) => { if(c > topCount){ topDept = d; topCount = c; } });

  const atRisk = employees.filter(e => computeRisk(e).label === 'High');

  document.getElementById('aiInsightsBody').innerHTML = `
    <div class="insight"><div class="insight-icon green-insight">📈</div><div><strong>Attendance today: ${presentPct}%</strong><p>${present} of ${total} employees are marked present right now.</p></div></div>
    <div class="insight"><div class="insight-icon orange-insight">⚠️</div><div><strong>${topDept ? topDept + ' has the most pending leave requests' : 'No pending leave requests'}</strong><p>${topDept ? topCount + ' pending request(s) currently in ' + topDept + '.' : 'All leave requests are resolved.'}</p></div></div>
    <div class="insight"><div class="insight-icon blue-insight">💡</div><div><strong>${atRisk.length} employee(s) flagged as attrition risk</strong><p>${atRisk.length ? atRisk.map(e => e.name).join(', ') + ' may benefit from a check-in.' : 'No high-risk employees detected right now.'}</p></div></div>
  `;
}

/* =====================================================
   CHARTS — DASHBOARD
===================================================== */
function createDashboardCharts(){
  if(chartsCreated) return;
  chartsCreated = true;

  new Chart(document.getElementById('attendanceChart'), {
    type:'line',
    data:{
      labels:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
      datasets:[
        {label:'Present', data:[215,222,218,225,230,210], borderColor:'#1687e8', backgroundColor:'rgba(22,135,232,0.10)', borderWidth:3, fill:true, tension:0.4, pointRadius:4, pointBackgroundColor:'#1687e8'},
        {label:'Absent', data:[18,14,17,12,10,20], borderColor:'#f59e0b', backgroundColor:'rgba(245,158,11,0.05)', borderWidth:2, fill:false, tension:0.4, pointRadius:3}
      ]
    },
    options:{responsive:true,maintainAspectRatio:false,
      plugins:{legend:{position:'bottom',labels:{usePointStyle:true,boxWidth:8,font:{size:10}}}},
      scales:{y:{beginAtZero:true,grid:{color:'#eef2f7'},ticks:{font:{size:10},color:'#8996a8'}},
              x:{grid:{display:false},ticks:{font:{size:10},color:'#8996a8'}}}
    }
  });

  new Chart(document.getElementById('departmentChart'), {
    type:'doughnut',
    data:{
      labels:['IT','HR','Finance','Sales','Marketing','Operations'],
      datasets:[{data:[75,30,35,45,28,35], backgroundColor:['#1687e8','#8b5cf6','#10b981','#f59e0b','#ec4899','#64748b'], borderWidth:0}]
    },
    options:{responsive:true,maintainAspectRatio:false,cutout:'68%',
      plugins:{legend:{position:'bottom',labels:{usePointStyle:true,boxWidth:8,padding:12,font:{size:9}}}}}
  });
}

function createAnalyticsCharts(){
  if(analyticsChartsCreated) return;
  analyticsChartsCreated = true;

  new Chart(document.getElementById('hiringChart'), {
    type:'line',
    data:{labels:['Mar','Apr','May','Jun','Jul','Aug'],
      datasets:[{label:'New Hires', data:[3,5,2,6,4,7], borderColor:'#10b981', backgroundColor:'rgba(16,185,129,0.1)', fill:true, tension:0.4}]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{y:{beginAtZero:true}}}
  });

  const approved = leaveRequests.filter(r=>r.status==='Approved').length;
  const pending = leaveRequests.filter(r=>r.status==='Pending').length;
  const rejected = leaveRequests.filter(r=>r.status==='Rejected').length;
  new Chart(document.getElementById('leaveStatusChart'), {
    type:'pie',
    data:{labels:['Approved','Pending','Rejected'], datasets:[{data:[approved||0.001,pending,rejected], backgroundColor:['#16a34a','#f59e0b','#dc2626']}]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'bottom'}}}
  });

  new Chart(document.getElementById('budgetChart'), {
    type:'bar',
    data:{labels:['IT','HR','Finance','Sales','Marketing','Operations'],
      datasets:[{label:'Budget Used %', data:[82,54,67,73,48,60], backgroundColor:'#1687e8'}]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{y:{beginAtZero:true,max:100}}}
  });
}

/* =====================================================
   SETTINGS
===================================================== */
function saveSettings(){
  const name = document.getElementById('settingsName').value.trim() || 'Admin';
  const email = document.getElementById('settingsEmail').value.trim();
  document.querySelectorAll('.profile strong').forEach(el => el.innerText = name);
  document.getElementById('profileAvatarLetter').innerText = name.charAt(0).toUpperCase();
  try{ localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify({name, email})); }catch(err){}
  showToast('Settings saved.');
}

function toggleDarkMode(){
  const on = document.getElementById('darkModeToggle').checked;
  const theme = on ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', theme);
  try{ localStorage.setItem(STORAGE_KEYS.theme, theme); }catch(err){}
}

function toggleEmailNotif(){
  const on = document.getElementById('emailNotifToggle').checked;
  try{ localStorage.setItem(STORAGE_KEYS.emailNotif, String(on)); }catch(err){}
  showToast('Notification preference saved.');
}

function resetAllData(){
  if(!confirm('This will erase all changes and restore the original demo data. Continue?')) return;
  Object.values(STORAGE_KEYS).forEach(k => localStorage.removeItem(k));
  location.reload();
}

/* =====================================================
   AI CHATBOT
===================================================== */
const chatKnowledge = [
  {keys:['hi','hello','hey'], reply:"Hello! I'm NexoraAI, your HR assistant. Ask me about employees, attendance, leave, payroll, performance, analytics or settings — I can also answer questions using your live data."},
  {keys:['login','password','username','sign in','credential'], reply:"Use the demo account to sign in — Username: admin, Password: admin123. You can also click 'Forgot Password?' on the login screen to simulate a reset."},
  {keys:['add employee','new employee','hire','create employee'], reply:"Go to the Employees page and click '+ Add Employee'. Fill in the name, department, position and salary, then submit — the table updates instantly."},
  {keys:['edit employee','update employee'], reply:"On the Employees page, click the ✏️ Edit button next to any employee to update their details."},
  {keys:['remove employee','delete employee','fire'], reply:"On the Employees page, each row has a 🗑️ button. Click it to delete that employee from the system."},
  {keys:['attendance','mark attendance'], reply:"Open the Attendance page to see today's status for each employee. Use the Present/Absent buttons per row, or 'Mark All Present' for a quick shortcut."},
  {keys:['leave','vacation','holiday','sick'], reply:"On the Leave Management page you can submit a request using the form at the top. Pending requests can be Approved or Rejected from the table below."},
  {keys:['payroll','salary','payslip','pay'], reply:"Visit Payroll to see each employee's salary. Click 'Generate Payslip' to view a breakdown, and use 'Print / Save PDF' to export it."},
  {keys:['performance','review','rating','appraisal'], reply:"The Performance page shows a star-rating card for every employee. Click 'Add Review' to record a new rating and feedback note."},
  {keys:['analytics','chart','graph','trend'], reply:"The Analytics page has extra charts — hiring trend, leave status breakdown, and department budget utilization — beyond the main dashboard."},
  {keys:['settings','dark mode','theme','profile'], reply:"Settings lets you update your display name and email, toggle Dark Mode, and reset all demo data if needed."},
  {keys:['export','csv','download data'], reply:"You can export data as CSV from the Employees page and the Payroll page using the 'Export CSV' button."},
  {keys:['who made','about this project','purpose','what is this'], reply:"NexoraHR is an HR management project with modules for employees, attendance, leave, payroll, performance and analytics — plus this AI assistant to help you navigate it and answer questions using live data."},
  {keys:['thank'], reply:"You're welcome! Let me know if you have any other doubts about NexoraHR."},
  {keys:['help','what can you do','commands'], reply:"I can help with: Employees, Attendance, Leave, Payroll, Performance, Analytics, Insurance, HR Lifecycle, Audit Log and Settings. I can also answer live questions ('who is at attrition risk?', 'leave balance for Rahul', 'insurance status for Sana') and directly perform actions: 'mark <name> present/absent', 'show <dept> employees', 'payslip for <name>', 'approve leave for <name>', 'reject leave for <name>', or 'go to <page>'."},
  {keys:['conflict detect','conflict detector'], reply:"NexoraAI automatically scans all leave requests and flags overlapping dates within the same department, so managers can catch staffing gaps before they happen."},
  {keys:['voice','microphone','speak'], reply:"Click the 🎤 microphone button next to the chat input to ask or command me by voice (supported in Chrome-based browsers)."},
  {keys:['innovative','invented','new feature','what is new','unique'], reply:"Three things make NexoraHR different from a standard HR CRUD app: (1) an explainable attrition-risk engine that shows exactly why each score was given, (2) automatic leave-conflict detection across departments, and (3) this copilot — it doesn't just answer questions, it can execute real actions like marking attendance or approving leave, by text or voice."},
  {keys:['insurance','policy','claim','mediclaim'], reply:"Open the Insurance page. As an employee you can apply by choosing a plan (Basic ₹2L, Standard ₹5L, Premium ₹10L), adding a nominee, and submitting your document. HR then verifies it and moves it through Under Review → Documents Verified → Approved → Policy Active, or rejects it with a reason."},
  {keys:['apply for insurance','how to apply insurance','insurance form'], reply:"Log in as an employee, go to the Insurance page, pick a plan, fill in your nominee's name and relation, attach a supporting document, and click Submit Application. It will appear for HR to verify."},
  {keys:['insurance status','my insurance','insurance application'], reply:"Your Insurance page shows every application you've submitted along with its current stage: Submitted, Under Review, Documents Verified, Approved, Policy Active, or Rejected (with HR's remarks)."},
  {keys:['verify document','verify insurance','approve insurance','insurance verification'], reply:"HR/Admin can open the Insurance page to see every employee's application, then click the stage button to move it forward (e.g. 'Move to: Documents Verified') or click Reject and give a reason."},
  {keys:['document','documents','id proof','upload document'], reply:"Open an employee's profile (click their name/👁️ View on the Employees page) to see their documents — Aadhaar, PAN, offer letter, certificates — each with a Verified/Pending status. Admin/HR can add new documents there or mark ones as Verified."},
  {keys:['sl','sick leave'], reply:"SL is Sick Leave. Each employee's remaining/total SL balance is shown on their profile — click their name on the Employees page to view it."},
  {keys:['el','earned leave'], reply:"EL is Earned Leave (accrued leave). You can see each employee's EL balance on their profile page, alongside SL and CL."},
  {keys:['cl','casual leave'], reply:"CL is Casual Leave. Check any employee's profile (click their name on the Employees page) to see their remaining CL out of the total allotted."},
  {keys:['leave balance','sl el cl','leave balances'], reply:"Every employee profile shows three balances: SL (Sick Leave), EL (Earned Leave) and CL (Casual Leave), each as remaining/total. Click an employee's name or the 👁️ View button on the Employees page to open it."},
  {keys:['employee profile','view employee','employee details','employee history'], reply:"Click an employee's name, or the 👁️ View button, on the Employees page. It opens their profile with joining date, manager, SL/EL/CL leave balances, and their full document list."},
  {keys:['lifecycle','onboarding','offboarding','probation','exit process'], reply:"The HR Lifecycle page tracks every employee through Onboarding → Probation → Active → Notice Period → Alumni. HR can run the onboarding checklist, start offboarding, and record a full & final settlement, all without deleting the employee's history."},
  {keys:['audit','activity log','who changed'], reply:"The Audit Log page records every important action in the system — logins, employee changes, leave approvals, insurance updates — with a timestamp and the user/role who did it."},
  {keys:['dark mode','light mode','theme'], reply:"Go to Settings and use the Dark Mode switch — the whole interface (including charts) adapts instantly and your preference is remembered."},
  {keys:['print payslip','download payslip'], reply:"On the Payroll page, click 'Generate Payslip' for an employee, then use 'Print / Save PDF' inside that dialog to print it or save it as a PDF."},
  {keys:['forgot password','reset password'], reply:"On the login screen click 'Forgot Password?', enter your username or email, and a reset link is simulated for this demo."},
  {keys:['who are you','your name','are you ai','nexoraai'], reply:"I'm NexoraAI, the built-in assistant for NexoraHR. I can answer questions about your live HR data and also perform actions directly, like marking attendance or approving leave."},
  {keys:['risk score','attrition risk','why is risk'], reply:"Click the risk badge next to any employee on the Employees page (e.g. 'High ℹ️') to see a full breakdown of exactly which factors — leave balance, tenure, recent reviews — contributed to that score."}
];

const pageAliases = {
  dashboard:'dashboard', employees:'employees', employee:'employees',
  attendance:'attendance', leave:'leave', leaves:'leave', 'leave management':'leave',
  payroll:'payroll', performance:'performance', analytics:'analytics', settings:'settings',
  insurance:'insurance', lifecycle:'lifecycle', audit:'audit', 'audit log':'audit'
};

function findEmployeeByName(str){
  const s = (str || '').trim().toLowerCase();
  if(!s) return null;
  return employees.find(e => e.name.toLowerCase().includes(s)) || null;
}

function goToPage(page){
  showPage(page, document.querySelector('[data-page="'+page+'"]'));
}

/* Lets the assistant DIRECTLY perform actions in the app, not just answer questions */
function tryExecuteCommand(rawText){
  const tl = rawText.trim().toLowerCase();
  let m;

  m = tl.match(/^mark (.+?) (present|absent)$/);
  if(m){
    const emp = findEmployeeByName(m[1]);
    if(!emp) return `I couldn't find an employee matching "${m[1]}".`;
    const status = m[2] === 'present' ? 'Present' : 'Absent';
    setAttendance(emp.id, status);
    goToPage('attendance');
    return `Done — marked ${emp.name} as ${status}. I've opened the Attendance page for you.`;
  }

  m = tl.match(/^(?:show|open|go to) (.+)$/);
  if(m && pageAliases[m[1].trim()]){
    const page = pageAliases[m[1].trim()];
    goToPage(page);
    return `Opened the ${page.charAt(0).toUpperCase() + page.slice(1)} page for you.`;
  }

  m = tl.match(/(?:employees? in|show|filter) ([a-z]+)(?: department| employees)?$/);
  if(m && !pageAliases[tl.replace(/^(show|open|go to)\s/, '')]){
    const dept = m[1].trim();
    goToPage('employees');
    document.getElementById('empSearch').value = dept;
    renderEmployees();
    return `Filtered the Employees page to show people matching "${dept}".`;
  }

  m = tl.match(/(?:generate )?payslip for (.+)$/);
  if(m){
    const emp = findEmployeeByName(m[1]);
    if(!emp) return `I couldn't find an employee matching "${m[1]}".`;
    goToPage('payroll');
    generatePayslip(emp.id);
    return `Here's the payslip for ${emp.name} — opened as a modal on the Payroll page.`;
  }

  m = tl.match(/approve leave for (.+)$/);
  if(m){
    const emp = findEmployeeByName(m[1]);
    const req = emp && leaveRequests.find(r => r.empName === emp.name && r.status === 'Pending');
    if(!req) return emp ? `${emp.name} has no pending leave requests.` : `I couldn't find an employee matching "${m[1]}".`;
    updateLeave(req.id, 'Approved');
    goToPage('leave');
    return `Approved the leave request for ${emp.name}.`;
  }

  m = tl.match(/reject leave for (.+)$/);
  if(m){
    const emp = findEmployeeByName(m[1]);
    const req = emp && leaveRequests.find(r => r.empName === emp.name && r.status === 'Pending');
    if(!req) return emp ? `${emp.name} has no pending leave requests.` : `I couldn't find an employee matching "${m[1]}".`;
    updateLeave(req.id, 'Rejected');
    goToPage('leave');
    return `Rejected the leave request for ${emp.name}.`;
  }

  return null;
}

function getBotReply(text){
  const commandResult = tryExecuteCommand(text);
  if(commandResult) return commandResult;

  const t = text.toLowerCase();

  if(/how many employees|total employees/.test(t)){
    return `There are currently ${employees.length} employees in the system, across ${new Set(employees.map(e=>e.dept)).size} departments.`;
  }
  if(/present today|who.*present/.test(t)){
    const present = employees.filter(e => (attendanceToday[e.id] || 'Present') === 'Present');
    return `${present.length} of ${employees.length} employees are present today` + (present.length ? ': ' + present.map(e=>e.name).join(', ') + '.' : '.');
  }
  if(/absent today|who.*absent/.test(t)){
    const absent = employees.filter(e => attendanceToday[e.id] === 'Absent');
    return absent.length ? `Absent today: ${absent.map(e=>e.name).join(', ')}.` : 'No one is marked absent today.';
  }
  if(/pending leave|leave request/.test(t)){
    const pending = leaveRequests.filter(r => r.status === 'Pending');
    return pending.length ? `There ${pending.length===1?'is':'are'} ${pending.length} pending leave request(s): ${pending.map(r=>r.empName).join(', ')}.` : 'There are no pending leave requests right now.';
  }
  if(/at risk|attrition/.test(t)){
    const risky = employees.filter(e => computeRisk(e).label === 'High');
    return risky.length ? `${risky.length} employee(s) are currently flagged as high attrition risk: ${risky.map(e=>e.name).join(', ')}. Click their risk badge on the Employees page to see exactly why.` : 'No employees are currently flagged as high risk.';
  }
  if(/conflict/.test(t)){
    const conflicts = detectLeaveConflicts();
    return conflicts.length ? `${conflicts.length} leave conflict(s) detected: ` + conflicts.map(c => `${c.a.empName} & ${c.b.empName} (${c.dept})`).join('; ') + '.' : 'No overlapping leave conflicts right now.';
  }
  if(/total salary|total payroll|payroll cost/.test(t)){
    const total = employees.reduce((s,e) => s + e.salary, 0);
    return `The total monthly payroll across all employees is ₹${total.toLocaleString('en-IN')}.`;
  }
  if(/pending insurance|insurance.*pending|how many insurance/.test(t)){
    const pending = insuranceApplications.filter(a => !['Approved','Policy Active','Rejected'].includes(a.status));
    return pending.length ? `${pending.length} insurance application(s) still need action: ${pending.map(a=>a.empName+' ('+a.status+')').join(', ')}.` : 'No insurance applications are pending right now.';
  }
  m = t.match(/insurance status (?:for|of) (.+)/) || t.match(/(.+?)(?:'s)? insurance status/);
  if(m){
    const emp = findEmployeeByName(m[1]);
    const app = emp && insuranceApplications.filter(a=>a.empId===emp.id).slice(-1)[0];
    if(!emp) return `I couldn't find an employee matching "${m[1]}".`;
    return app ? `${emp.name}'s latest insurance application (${app.plan} plan) is currently: ${app.status}${app.remarks?' — '+app.remarks:''}.` : `${emp.name} hasn't submitted an insurance application yet.`;
  }
  m = t.match(/leave balance (?:for|of) (.+)/) || t.match(/(.+?)(?:'s)? (?:sl|el|cl|leave balance)/);
  if(m){
    const emp = findEmployeeByName(m[1]);
    if(emp){
      const sl=emp.sl||{total:12,used:0}, el=emp.el||{total:15,used:0}, cl=emp.cl||{total:8,used:0};
      return `${emp.name}'s balances — SL: ${sl.total-sl.used}/${sl.total}, EL: ${el.total-el.used}/${el.total}, CL: ${cl.total-cl.used}/${cl.total}.`;
    }
  }
  m = t.match(/documents? (?:for|of) (.+)/);
  if(m){
    const emp = findEmployeeByName(m[1]);
    if(emp){
      const docs = emp.documents || [];
      return docs.length ? `${emp.name}'s documents: ${docs.map(d=>d.name+' ('+d.status+')').join(', ')}.` : `No documents on file for ${emp.name} yet.`;
    }
  }

  for(const entry of chatKnowledge){
    if(entry.keys.some(k => t.includes(k))) return entry.reply;
  }
  return "I don't have a specific answer for that yet, but I can help with: Employees, Attendance, Leave, Payroll, Performance, Analytics, Settings, or Login. Try asking about one of those!";
}

function toggleChat(){
  document.getElementById('chatPanel').classList.toggle('open');
}

function seedChat(){
  const body = document.getElementById('chatBody');
  if(body.children.length === 0){
    appendMsg('bot', "Hi Admin! 👋 I'm NexoraAI Copilot. Ask me a question, or give me a command like \"mark Rahul absent\", \"payslip for Sana\" or \"approve leave for Farhan\". You can also use the 🎤 button to speak to me.");
  }
}

function startVoice(){
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if(!SpeechRecognition){
    showToast('Voice input is not supported in this browser. Try Chrome.');
    return;
  }
  const recog = new SpeechRecognition();
  recog.lang = 'en-US';
  recog.interimResults = false;
  recog.maxAlternatives = 1;
  recog.onresult = function(event){
    const transcript = event.results[0][0].transcript;
    document.getElementById('chatInput').value = transcript;
    sendChat();
  };
  recog.onerror = function(){
    showToast('Could not capture voice. Please try again.');
  };
  showToast('Listening...');
  recog.start();
}

function appendMsg(sender, text){
  const body = document.getElementById('chatBody');
  const div = document.createElement('div');
  div.className = 'msg ' + sender;
  div.innerText = text;
  body.appendChild(div);
  body.scrollTop = body.scrollHeight;
}

function quickAsk(text){
  document.getElementById('chatPanel').classList.add('open');
  document.getElementById('chatInput').value = text;
  sendChat();
}

function sendChat(){
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if(!text) return;
  appendMsg('user', text);
  input.value = '';

  const body = document.getElementById('chatBody');
  const typing = document.createElement('div');
  typing.className = 'msg bot typing';
  typing.innerHTML = '<span></span><span></span><span></span>';
  body.appendChild(typing);
  body.scrollTop = body.scrollHeight;

  setTimeout(function(){
    typing.remove();
    appendMsg('bot', getBotReply(text));
  }, 500);
}

/* ===== Additional module logic ===== */

/* NexoraHR integrated demo modules: Recruitment, Onboarding, Training + HR knowledge assistant.
   Demo data is stored in this browser's localStorage. This is a front-end prototype, not a production HR backend. */
(function(){
  const DBKEY='nexorahr_integrated_modules_v1';
  const defaultData={
    candidates:[
      {id:1,name:'Aarav Mehta',email:'aarav@example.com',position:'Software Developer',stage:'Interview',date:'2026-10-28'},
      {id:2,name:'Diya Shah',email:'diya@example.com',position:'HR Executive',stage:'Screening',date:'2026-10-30'},
      {id:3,name:'Kabir Khan',email:'kabir@example.com',position:'Finance Analyst',stage:'Offer',date:'2026-11-01'}
    ],
    onboarding:[
      {id:1,name:'Riya Patel',dept:'IT',date:'2026-11-03',tasks:[false,false,true,false,true]},
      {id:2,name:'Arjun Rao',dept:'Sales',date:'2026-11-04',tasks:[true,true,true,false,false]}
    ],
    courses:[
      {id:1,name:'Information Security Awareness',category:'Compliance',duration:'2 hours',enrolled:['Riya Patel'],completed:[]},
      {id:2,name:'Workplace Communication',category:'Soft Skills',duration:'3 hours',enrolled:['Arjun Rao'],completed:['Arjun Rao']},
      {id:3,name:'Data Privacy & HR Policies',category:'Compliance',duration:'1 hour',enrolled:[],completed:[]}
    ]
  };
  let data;
  try{data=JSON.parse(localStorage.getItem(DBKEY))||defaultData;}catch(e){data=defaultData;}
  const tasks=['Submit identity documents','Verify educational / previous employment records','Create email & system access','Issue ID card and equipment','Complete HR policy orientation'];
  function persist(){localStorage.setItem(DBKEY,JSON.stringify(data));}
  function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
  function toast(m){if(typeof showToast==='function')showToast(m);else alert(m);}
  window.addCandidate=function(){
    const name=document.getElementById('recName').value.trim(), email=document.getElementById('recEmail').value.trim();
    if(!name||!email){toast('Enter candidate name and email.');return;}
    data.candidates.push({id:Date.now(),name,email,position:document.getElementById('recPosition').value,stage:document.getElementById('recStage').value,date:new Date().toISOString().slice(0,10)});
    persist();document.getElementById('recName').value='';document.getElementById('recEmail').value='';renderRecruitment();toast('Candidate added to recruitment pipeline.');
    if(typeof addAudit==='function')addAudit('Candidate Added',name+' added to recruitment pipeline');
  };
  window.advanceCandidate=function(id){
    const order=['Applied','Screening','Interview','Offer','Hired'];
    const c=data.candidates.find(x=>x.id===id);if(!c)return;
    c.stage=c.stage==='Rejected'?'Rejected':order[Math.min(order.indexOf(c.stage)+1,order.length-1)];
    persist();renderRecruitment();toast(c.name+' moved to '+c.stage+'.');
    if(typeof addAudit==='function')addAudit('Recruitment Stage Updated',c.name+' → '+c.stage);
  };
  window.renderRecruitment=function(){
    const q=(document.getElementById('recSearch')?.value||'').toLowerCase();
    const rows=data.candidates.filter(c=>(c.name+' '+c.position+' '+c.stage).toLowerCase().includes(q));
    const body=document.getElementById('recruitmentBody');if(body)body.innerHTML=rows.map(c=>`<tr><td><strong>${esc(c.name)}</strong><br><small>${esc(c.email)}</small></td><td>${esc(c.position)}</td><td>${esc(c.date)}</td><td><span class="pipeline-pill">${esc(c.stage)}</span></td><td>${c.stage!=='Hired'&&c.stage!=='Rejected'?`<button class="btn btn-outline btn-sm" onclick="advanceCandidate(${c.id})">Advance stage →</button>`:'—'}</td></tr>`).join('')||'<tr><td colspan="5">No candidates found.</td></tr>';
    const set=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v;};
    set('recCandidateCount',data.candidates.length);set('recInterviewCount',data.candidates.filter(c=>c.stage==='Interview').length);set('recOfferCount',data.candidates.filter(c=>c.stage==='Offer').length);
  };
  window.addOnboarding=function(){
    const name=document.getElementById('onbName').value.trim(),date=document.getElementById('onbDate').value;
    if(!name||!date){toast('Enter employee name and joining date.');return;}
    data.onboarding.push({id:Date.now(),name,dept:document.getElementById('onbDept').value,date,tasks:tasks.map(()=>false)});
    persist();renderOnboarding();document.getElementById('onbName').value='';toast('Onboarding plan created.');
    if(typeof addAudit==='function')addAudit('Onboarding Plan Created','Checklist created for '+name);
  };
  window.toggleOnboardingTask=function(id,index){
    const o=data.onboarding.find(x=>x.id===id);if(!o)return;o.tasks[index]=!o.tasks[index];persist();renderOnboarding();
    if(typeof addAudit==='function')addAudit('Onboarding Checklist Updated',o.name+' — '+tasks[index]+': '+(o.tasks[index]?'complete':'pending'));
  };
  window.renderOnboarding=function(){
    const body=document.getElementById('onboardingTasksBody');if(!body)return;
    body.innerHTML=data.onboarding.map(o=>{const done=o.tasks.filter(Boolean).length,pct=Math.round(done/tasks.length*100);return `<tr><td><strong>${esc(o.name)}</strong></td><td>${esc(o.dept)}</td><td>${esc(o.date)}</td><td><div class="progress-track"><span style="width:${pct}%"></span></div><small>${pct}% (${done}/${tasks.length})</small></td><td><div class="task-list">${tasks.map((t,i)=>`<button class="task-chip ${o.tasks[i]?'done':''}" onclick="toggleOnboardingTask(${o.id},${i})">${o.tasks[i]?'✓ ':''}${esc(t)}</button>`).join('')}</div></td></tr>`;}).join('')||'<tr><td colspan="5">No onboarding plans yet.</td></tr>';
    const done=data.onboarding.reduce((n,o)=>n+o.tasks.filter(Boolean).length,0),total=data.onboarding.length*tasks.length;
    document.getElementById('onbJoinerCount').textContent=data.onboarding.length;document.getElementById('onbDoneCount').textContent=done;document.getElementById('onbPendingCount').textContent=total-done;
  };
  window.addCourse=function(){
    const name=document.getElementById('courseName').value.trim(),duration=document.getElementById('courseDuration').value.trim();
    if(!name||!duration){toast('Enter course name and duration.');return;}
    data.courses.push({id:Date.now(),name,category:document.getElementById('courseCategory').value,duration,enrolled:[],completed:[]});
    persist();renderTraining();document.getElementById('courseName').value='';document.getElementById('courseDuration').value='';toast('Training course added.');
    if(typeof addAudit==='function')addAudit('Training Course Added',name);
  };
  window.enrollCourse=function(id){
    const c=data.courses.find(x=>x.id===id);if(!c)return;
    const name=prompt('Enter employee name to enroll:');if(!name||!name.trim())return;
    if(!c.enrolled.includes(name.trim()))c.enrolled.push(name.trim());persist();renderTraining();toast(name+' enrolled in '+c.name);
    if(typeof addAudit==='function')addAudit('Employee Enrolled in Training',name+' — '+c.name);
  };
  window.completeCourse=function(id){
    const c=data.courses.find(x=>x.id===id);if(!c)return;
    if(!c.enrolled.length){toast('Enroll an employee first.');return;}
    const name=prompt('Enter enrolled employee name to mark completion:');if(!name)return;
    if(!c.enrolled.includes(name)){toast('That employee is not enrolled in this course.');return;}
    if(!c.completed.includes(name))c.completed.push(name);persist();renderTraining();toast('Training completion recorded.');
    if(typeof addAudit==='function')addAudit('Training Completed',name+' completed '+c.name);
  };
  window.renderTraining=function(){
    const body=document.getElementById('trainingBody');if(!body)return;
    body.innerHTML=data.courses.map(c=>`<tr><td><strong>${esc(c.name)}</strong></td><td>${esc(c.category)}</td><td>${esc(c.duration)}</td><td>${c.enrolled.length} enrolled · ${c.completed.length} completed${c.enrolled.length?'<br><small>'+c.enrolled.map(esc).join(', ')+'</small>':''}</td><td><button class="btn btn-outline btn-sm" onclick="enrollCourse(${c.id})">Enroll</button> <button class="btn btn-success btn-sm" onclick="completeCourse(${c.id})">Complete</button></td></tr>`).join('')||'<tr><td colspan="5">No courses created.</td></tr>';
    document.getElementById('trainingCourseCount').textContent=data.courses.length;
    document.getElementById('trainingEnrollCount').textContent=data.courses.reduce((n,c)=>n+c.enrolled.length,0);
    document.getElementById('trainingCompleteCount').textContent=data.courses.reduce((n,c)=>n+c.completed.length,0);
  };

  // Expanded FAQ knowledge base for the built-in HRMS assistant.
  const faq=[
    [/^(hi|hello|hey|good morning|good afternoon)\b/,'Hello! I am NexoraAI, your HRMS assistant. Ask me about recruitment, employee records, onboarding, attendance, leave, payroll, insurance, training, performance, audit logs or HR policies.'],
    [/(recruit|hiring|candidate|job application|interview|vacanc)/,'Recruitment manages the candidate pipeline: Applied → Screening → Interview → Offer → Hired (or Rejected). Open Recruitment, add a candidate with name, email and position, then use Advance Stage to update progress.'],
    [/(onboard|joining formalit|new joiner|joining process)/,'Onboarding tracks a new employee after selection. Open Onboarding, create a plan with employee name, department and joining date, then tick the five checklist items: identity documents, record verification, system access, ID/equipment and HR policy orientation. Progress is calculated automatically.'],
    [/(probation|confirmation)/,'Probation is the initial assessment period after joining. NexoraHR’s HR Lifecycle page tracks onboarding/probation status and review dates. HR should record the review outcome and update the employee status after the authorised decision.'],
    [/(training|course|learning|development|skill)/,'Learning & Development lets HR add courses, choose a category and duration, enroll employees and record completion. Open Training → Add Course → Enroll → Complete. Training totals are displayed in the module.'],
    [/(insurance|health cover|medical policy|nominee)/,'The Insurance module supports Basic (₹2 lakh), Standard (₹5 lakh) and Premium (₹10 lakh) demo plans. An employee selects a plan, adds nominee details and submits an application. HR can review, approve or reject it. Actual coverage and eligibility depend on the employer’s real insurer policy.'],
    [/(audit|activity log|who changed|tracking|history)/,'The Audit Log records key actions with timestamp, user/role, action and details. Recruitment, onboarding and training actions in this prototype also add audit entries when the audit logger is available.'],
    [/(leave|vacation|holiday|time off)/,'Use Leave Management to submit a leave request with dates and reason. HR can review pending requests and approve or reject them. The system also provides leave conflict detection where supported by the demo data.'],
    [/(attendance|present|absent|check.?in|check.?out)/,'Attendance shows daily employee presence and attendance trends. HR can mark an employee Present or Absent and use Mark All Present for a quick demo.'],
    [/(payroll|salary|payslip|deduction|net pay)/,'Payroll provides the demo payroll register and payslip generation. Select an employee and pay period to view or generate the payslip. Values in this prototype are sample data and are not connected to a bank or statutory payroll system.'],
    [/(employee|staff|workforce|directory|add employee)/,'The Employees module maintains employee profiles and department details. HR can add, edit, view and manage employee records according to the available role permissions.'],
    [/(performance|appraisal|review|rating|goal)/,'Performance contains employee review records, ratings and feedback. HR can add a performance review and use analytics/insights to review workforce trends.'],
    [/(attrition|resign|resignation|exit|offboard|notice period|settlement)/,'HR Lifecycle tracks employee stages including onboarding, probation, confirmed, notice period, resigned, terminated and alumni. Offboarding captures exit details, asset return and full & final settlement workflow.'],
    [/(analytics|report|dashboard|chart|export|csv)/,'The Dashboard and Analytics pages summarize workforce, attendance, leave, hiring and department metrics. Where available, use CSV export buttons to download demo reports.'],
    [/(login|password|forgot password|account|role|permission)/,'Use the demo HR Admin login: admin / admin123. Employee self-service demo: employee / employee123. This is a front-end demonstration; do not use real passwords or confidential employee data. Role-based visibility is applied in the demo UI.'],
    [/(data|privacy|security|confidential|backup|reset)/,'This is a browser-based mini-project prototype. Demo records are stored in local browser storage; it does not provide production-grade encryption, server authentication, database backups or legal compliance controls. Use fictional data for presentations. Reset Data in Settings may clear demo records.'],
    [/(what can you do|help|features|modules|what is hrms)/,'NexoraHR is a Human Resource Management System covering employee management, recruitment, onboarding, HR lifecycle, attendance, leave, payroll, insurance, training & development, performance, analytics, audit logging and an HR knowledge assistant. Ask about any module for steps and purpose.']
  ];
  const originalBot=window.getBotReply;
  window.getBotReply=function(question){
    const q=String(question||'').toLowerCase().replace(/[^\w\s₹.-]/g,' ').replace(/\s+/g,' ').trim();
    for(const [pattern,answer] of faq){if(pattern.test(q))return answer;}
    if(/how many employees|total employees|present today|who.*present|absent today|who.*absent|pending leave|leave request|at risk|attrition|conflict/.test(q)&&typeof originalBot==='function')return originalBot(question);
    return 'I can help with NexoraHR modules and HRMS processes. Try asking: “How do I recruit a candidate?”, “What are onboarding steps?”, “How do I enroll staff in training?”, “How does insurance approval work?”, “Where can I see the audit log?”, “How do I apply for leave?” or “How is payroll generated?”. For company-specific rules not configured in this demo, please confirm with the HR administrator.';
  };

  const oldShowPage=window.showPage;
  window.showPage=function(pageId,el){
    oldShowPage(pageId,el);
    if(pageId==='recruitment')renderRecruitment();
    if(pageId==='onboarding')renderOnboarding();
    if(pageId==='training')renderTraining();
  };
  document.addEventListener('DOMContentLoaded',function(){
    renderRecruitment();renderOnboarding();renderTraining();
    // Add new modules to the HR assistant's suggested questions.
    const suggestions=document.querySelector('.chat-suggestions');
    if(suggestions){
      [['Recruitment process','How do I manage recruitment?'],['Onboarding checklist','What are the onboarding steps?'],['Training courses','How do I manage training?']]
      .forEach(([label,q])=>{const b=document.createElement('button');b.className='chip';b.textContent=label;b.onclick=()=>quickAsk(q);suggestions.appendChild(b);});
    }
  });
})();
