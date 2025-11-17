// modules/AddEmployeeModule.js
import EmployeeDb from './EmployeeDbModule.js';
import DepartmentModule from './DepartmentModule.js';
import PositionModule from './PositionModule.js';

const AddEmployee = {
  async render(root){
    const depts = await DepartmentModule.getAll();
    const positions = await PositionModule.getAll();
    root.innerHTML = `
      <h2>Thêm nhân viên</h2>
      <form id="addEmp" style="max-width:720px">
        <div style="display:flex;gap:8px;margin-bottom:8px">
          <input id="name" placeholder="Họ tên" required style="flex:2;padding:8px">
          <input id="salary" placeholder="Lương" type="number" required style="flex:1;padding:8px">
        </div>
        <div style="display:flex;gap:8px;margin-bottom:8px">
          <select id="dept" style="flex:1;padding:8px"></select>
          <select id="pos" style="flex:1;padding:8px"></select>
          <input id="startDate" type="date" style="flex:1;padding:8px">
        </div>
        <div><button type="submit" style="padding:8px 12px">Lưu</button> <span id="msg" style="margin-left:10px;color:green"></span></div>
      </form>
    `;
    const deptSel = document.getElementById('dept');
    depts.forEach(d=>{ const o = document.createElement('option'); o.value = d.id; o.textContent = d.name; deptSel.appendChild(o); });
    const posSel = document.getElementById('pos');
    positions.forEach(p=>{ const o = document.createElement('option'); o.value = p.id; o.textContent = p.name; posSel.appendChild(o); });

    document.getElementById('addEmp').addEventListener('submit', async (e)=>{
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const salary = Number(document.getElementById('salary').value);
      const departmentId = deptSel.value;
      const positionId = posSel.value;
      const startDate = document.getElementById('startDate').value || new Date().toISOString().slice(0,10);
      if(!name || !salary || salary<=0) return alert('Dữ liệu không hợp lệ');
      const emp = { id: 'e'+Date.now(), name, salary, departmentId, positionId, startDate };
      await EmployeeDb.add(emp);
      document.getElementById('msg').textContent = 'Đã thêm';
      e.target.reset();
      setTimeout(()=>document.getElementById('msg').textContent = '', 1200);
    });
  }
};

export default AddEmployee;
