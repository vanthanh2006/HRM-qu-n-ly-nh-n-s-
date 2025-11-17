// modules/EditEmployeeModule.js
import EmployeeDb from './EmployeeDbModule.js';
import DepartmentModule from './DepartmentModule.js';
import PositionModule from './PositionModule.js';

const EditEmployee = {
  async render(root){
    root.innerHTML = `
      <h2>Sửa nhân viên</h2>
      <div style="margin-bottom:10px">
        <input id="q" placeholder="Tìm theo ID hoặc tên" style="padding:8px;width:300px">
        <button id="btnFind" style="padding:8px">Tìm</button>
      </div>
      <div id="area"></div>
    `;
    document.getElementById('btnFind').addEventListener('click', async ()=>{
      const q = document.getElementById('q').value.trim().toLowerCase();
      if(!q) return;
      const all = await EmployeeDb.getAll();
      const found = all.find(x => x.id.toLowerCase()===q || x.name.toLowerCase().includes(q));
      const area = document.getElementById('area');
      if(!found){ area.innerHTML = '<p>Không tìm thấy</p>'; return; }
      const depts = await DepartmentModule.getAll();
      const positions = await PositionModule.getAll();
      area.innerHTML = `
        <form id="editForm" style="max-width:720px">
          <input id="ename" value="${found.name}" style="padding:8px;width:100%;margin-bottom:8px">
          <div style="display:flex;gap:8px;margin-bottom:8px">
            <select id="edept" style="flex:1;padding:8px"></select>
            <select id="epos" style="flex:1;padding:8px"></select>
            <input id="esalary" type="number" value="${found.salary}" style="flex:1;padding:8px">
          </div>
          <div><button type="submit" style="padding:8px">Cập nhật</button> <span id="msg" style="margin-left:10px;color:green"></span></div>
        </form>
      `;
      const edept = document.getElementById('edept');
      depts.forEach(d=>{ const o=document.createElement('option'); o.value=d.id; o.textContent=d.name; if(d.id===found.departmentId) o.selected=true; edept.appendChild(o); });
      const epos = document.getElementById('epos');
      positions.forEach(p=>{ const o=document.createElement('option'); o.value=p.id; o.textContent=p.name; if(p.id===found.positionId) o.selected=true; epos.appendChild(o); });

      document.getElementById('editForm').addEventListener('submit', async (e)=>{
        e.preventDefault();
        const name = document.getElementById('ename').value.trim();
        const salary = Number(document.getElementById('esalary').value);
        const departmentId = edept.value;
        const positionId = epos.value;
        if(!name || salary<=0) return alert('Dữ liệu không hợp lệ');
        await EmployeeDb.update(found.id, { name, salary, departmentId, positionId });
        document.getElementById('msg').textContent = 'Đã cập nhật';
      });
    });
  }
};

export default EditEmployee;
