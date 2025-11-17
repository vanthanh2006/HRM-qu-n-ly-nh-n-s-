// modules/EmployeeDbModule.js
const KEY = 'hrm_employees_v1';

const EmployeeDb = {
  async init(){
    if(!localStorage.getItem(KEY)){
      const sample = [
        { id: 'e'+Date.now(), name: 'Nguyễn Văn A', departmentId: 'd1', positionId: 'p1', salary: 1200, startDate: '2023-01-10' },
        { id: 'e'+(Date.now()+1), name: 'Trần Thị B', departmentId: 'd2', positionId: 'p2', salary: 1500, startDate: '2024-03-05' }
      ];
      localStorage.setItem(KEY, JSON.stringify(sample));
    }
  },
  _read(){
    try { return JSON.parse(localStorage.getItem(KEY)) || []; }
    catch { return []; }
  },
  _write(arr){ localStorage.setItem(KEY, JSON.stringify(arr)); },

  async getAll(){ return this._read(); },
  async getById(id){ return this._read().find(x=>x.id===id) || null; },
  async add(emp){
    const arr = this._read();
    arr.push(emp);
    this._write(arr);
    return emp;
  },
  async update(id, data){
    const arr = this._read();
    const idx = arr.findIndex(x=>x.id===id);
    if(idx === -1) return null;
    arr[idx] = {...arr[idx], ...data};
    this._write(arr);
    return arr[idx];
  },
  async delete(id){
    const arr = this._read().filter(x=>x.id!==id);
    this._write(arr);
    return true;
  },
  async saveAll(arr){ this._write(arr); }
};

export default EmployeeDb;
