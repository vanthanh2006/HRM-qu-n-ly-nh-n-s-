// modules/DepartmentModule.js
const KEY = 'hrm_departments_v1';

const DepartmentModule = {
  async init(){
    if(!localStorage.getItem(KEY)){
      const sample = [{id:'d1',name:'Hành chính'},{id:'d2',name:'Kỹ thuật'}];
      localStorage.setItem(KEY, JSON.stringify(sample));
    }
  },
  async getAll(){ return JSON.parse(localStorage.getItem(KEY) || '[]'); },
  async add(dept){ const arr = await this.getAll(); arr.push(dept); localStorage.setItem(KEY, JSON.stringify(arr)); },
  async update(id, data){ const arr = await this.getAll(); const i = arr.findIndex(x=>x.id===id); if(i>-1){ arr[i] = {...arr[i],...data}; localStorage.setItem(KEY, JSON.stringify(arr)); } },
  async delete(id){ const arr = await this.getAll(); localStorage.setItem(KEY, JSON.stringify(arr.filter(x=>x.id!==id))); },

  // UI render
  async render(root){
    const list = await this.getAll();
    root.innerHTML = `
      <h2>Phòng ban</h2>
      <div style="margin:8px 0">
        <input id="deptName" placeholder="Tên phòng ban" style="padding:8px;width:240px">
        <button id="addDept" style="padding:8px 10px">Thêm</button>
      </div>
      <div id="deptList"></div>
    `;
    const deptList = document.getElementById('deptList');
    const renderList = async () => {
      const arr = await this.getAll();
      if(arr.length===0) deptList.innerHTML = '<p>Chưa có phòng ban</p>';
      else deptList.innerHTML = arr.map(d=>`<div style="padding:6px;border-bottom:1px solid #eee">${d.id} - ${d.name} <button data-id="${d.id}" class="del">Xóa</button></div>`).join('');
      // attach delete
      deptList.querySelectorAll('.del').forEach(btn=>{
        btn.addEventListener('click', async (e)=>{
          const id = e.target.dataset.id;
          if(confirm('Xóa phòng ban?')){ await DepartmentModule.delete(id); renderList(); }
        });
      });
    };
    document.getElementById('addDept').addEventListener('click', async ()=>{
      const name = document.getElementById('deptName').value.trim();
      if(!name) return alert('Nhập tên');
      await this.add({id:'d'+Date.now(), name});
      document.getElementById('deptName').value = '';
      renderList();
    });
    renderList();
  }
};

export default DepartmentModule;
