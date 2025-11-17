// modules/AttendanceModule.js
import EmployeeDb from './EmployeeDbModule.js';
const KEY = 'hrm_attendance_v1';

const AttendanceModule = {
  _read(){ try{return JSON.parse(localStorage.getItem(KEY))||[];}catch{return [];} },
  _write(arr){ localStorage.setItem(KEY, JSON.stringify(arr)); },

  async checkIn(employeeId){
    const arr = this._read();
    arr.push({ employeeId, date: new Date().toISOString(), type: 'in' });
    this._write(arr);
  },
  async checkOut(employeeId){
    const arr = this._read();
    arr.push({ employeeId, date: new Date().toISOString(), type: 'out' });
    this._write(arr);
  },
  async getForEmployee(employeeId, from=null, to=null){
    let arr = this._read().filter(x => x.employeeId === employeeId);
    if(from) arr = arr.filter(x => new Date(x.date) >= new Date(from));
    if(to) arr = arr.filter(x => new Date(x.date) <= new Date(to));
    return arr;
  },
  async render(root){
    const emps = await EmployeeDb.getAll();
    root.innerHTML = `
      <h2>Chấm công</h2>
      <div style="display:flex;gap:8px;margin-bottom:8px">
        <select id="attEmp" style="padding:8px"></select>
        <button id="inBtn" style="padding:8px">Check-in</button>
        <button id="outBtn" style="padding:8px">Check-out</button>
        <button id="showBtn" style="padding:8px">Xem lịch sử</button>
      </div>
      <div id="attOut"></div>
    `;
    const sel = document.getElementById('attEmp');
    emps.forEach(e=>{ const o=document.createElement('option'); o.value=e.id; o.textContent=e.name; sel.appendChild(o); });
    document.getElementById('inBtn').addEventListener('click', async ()=>{
      await this.checkIn(sel.value);
      alert('Checked in');
    });
    document.getElementById('outBtn').addEventListener('click', async ()=>{
      await this.checkOut(sel.value);
      alert('Checked out');
    });
    document.getElementById('showBtn').addEventListener('click', async ()=>{
      const arr = await this.getForEmployee(sel.value);
      document.getElementById('attOut').innerHTML = '<pre style="white-space:pre-wrap">'+JSON.stringify(arr,null,2)+'</pre>';
    });
  }
};

export default AttendanceModule;
