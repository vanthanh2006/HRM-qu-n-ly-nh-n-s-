// modules/DeleteEmployeeModule.js
import EmployeeDb from './EmployeeDbModule.js';

const DeleteEmployee = {
  async render(root){
    root.innerHTML = `
      <h2>Xóa nhân viên</h2>
      <div style="margin-bottom:10px">
        <input id="q" placeholder="ID hoặc tên" style="padding:8px;width:300px">
        <button id="btnDel" style="padding:8px">Tìm & Xóa</button>
      </div>
      <div id="res"></div>
    `;
    document.getElementById('btnDel').addEventListener('click', async ()=>{
      const q = document.getElementById('q').value.trim().toLowerCase();
      if(!q) return;
      const all = await EmployeeDb.getAll();
      const found = all.find(x=>x.id.toLowerCase()===q || x.name.toLowerCase().includes(q));
      const res = document.getElementById('res');
      if(!found){ res.innerHTML = '<p>Không tìm thấy</p>'; return; }
      if(confirm(`Xóa ${found.name}?`)){
        await EmployeeDb.delete(found.id);
        res.innerHTML = '<p>Đã xóa</p>';
      }
    });
  }
};

export default DeleteEmployee;
