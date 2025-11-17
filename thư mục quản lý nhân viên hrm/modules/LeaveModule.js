// modules/LeaveModule.js
import EmployeeDb from './EmployeeDbModule.js';
const KEY = 'hrm_leaves_v1';

const LeaveModule = {
  _read(){ try{return JSON.parse(localStorage.getItem(KEY))||[];}catch{return [];} },
  _write(arr){ localStorage.setItem(KEY, JSON.stringify(arr)); },

  async requestLeave(employeeId, from, to, type='annual'){
    const arr = this._read();
    const req = { id:'lv'+Date.now(), employeeId, from, to, type, status:'pending' };
    arr.push(req); this._write(arr); return req;
  },
  async approve(id){ const arr = this._read(); const i = arr.findIndex(x=>x.id===id); if(i>-1){ arr[i].status='approved'; this._write(arr);} },
  async reject(id){ const arr = this._read(); const i = arr.findIndex(x=>x.id===id); if(i>-1){ arr[i].status='rejected'; this._write(arr);} },
  async list(){ return this._read(); },

  async render(root){
    const emps = await EmployeeDb.getAll();
    root.innerHTML = `
      <h2>Nghỉ phép</h2>
      <div style="display:flex;gap:8px;margin-bottom:8px">
        <select id="lvEmp" style="padding:8px"></select>
        <input id="lvFrom" type="date" style="padding:8px">
        <input id="lvTo" type="date" style="padding:8px">
        <select id="lvType" style="padding:8px"><option value="annual">Năm</option><option value="sick">Bệnh</option></select>
        <button id="reqBtn" style="padding:8px">Yêu cầu</button>
      </div>
      <div id="lvList"></div>
    `;
    const sel = document.getElementById('lvEmp');
    emps.forEach(e=>{ const o=document.createElement('option'); o.value=e.id; o.textContent=e.name; sel.appendChild(o); });
    document.getElementById('reqBtn').addEventListener('click', async ()=>{
      const emp = sel.value; const from = document.getElementById('lvFrom').value; const to = document.getElementById('lvTo').value; const type = document.getElementById('lvType').value;
      if(!emp || !from || !to) return alert('Nhập đủ thông tin');
      await this.requestLeave(emp, from, to, type);
      alert('Đã gửi yêu cầu');
      this._renderList();
    });
    this._renderList = async ()=>{
      const arr = await this.list();
      const zone = document.getElementById('lvList');
      if(arr.length===0) zone.innerHTML = '<p>Chưa có yêu cầu</p>';
      else zone.innerHTML = arr.map(r=>`<div style="padding:6px;border-bottom:1px solid #eee">${r.id} - ${r.employeeId} - ${r.from} → ${r.to} - ${r.type} - ${r.status} <button data-id="${r.id}" class="app">Duyệt</button> <button data-id="${r.id}" class="rej">Từ chối</button></div>`).join('');
      zone.querySelectorAll('.app').forEach(b=> b.addEventListener('click', async (e)=>{ await LeaveModule.approve(e.target.dataset.id); LeaveModule._renderList(); }));
      zone.querySelectorAll('.rej').forEach(b=> b.addEventListener('click', async (e)=>{ await LeaveModule.reject(e.target.dataset.id); LeaveModule._renderList(); }));
    };
    this._renderList();
  }
};

export default LeaveModule;
