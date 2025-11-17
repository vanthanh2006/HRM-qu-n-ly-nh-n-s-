// modules/PositionModule.js
const KEY = 'hrm_positions_v1';

const PositionModule = {
  async init(){
    if(!localStorage.getItem(KEY)){
      const sample = [{id:'p1',name:'Developer',desc:'Lập trình'},{id:'p2',name:'HR',desc:'Nhân sự'}];
      localStorage.setItem(KEY, JSON.stringify(sample));
    }
  },
  async getAll(){ return JSON.parse(localStorage.getItem(KEY) || '[]'); },
  async add(pos){ const arr = await this.getAll(); arr.push(pos); localStorage.setItem(KEY, JSON.stringify(arr)); },
  async update(id,data){ const arr = await this.getAll(); const i = arr.findIndex(x=>x.id===id); if(i>-1){ arr[i] = {...arr[i],...data}; localStorage.setItem(KEY, JSON.stringify(arr)); } },
  async delete(id){ const arr = await this.getAll(); localStorage.setItem(KEY, JSON.stringify(arr.filter(x=>x.id!==id))); },

  async render(root){
    root.innerHTML = `
      <h2>Vị trí</h2>
      <div style="margin:8px 0">
        <input id="posName" placeholder="Tên vị trí" style="padding:8px;width:200px">
        <input id="posDesc" placeholder="Mô tả" style="padding:8px;width:300px">
        <button id="addPos" style="padding:8px 10px">Thêm</button>
      </div>
      <div id="posList"></div>
    `;
    const renderList = async () => {
      const arr = await this.getAll();
      const posList = document.getElementById('posList');
      if(arr.length===0) posList.innerHTML = '<p>Chưa có vị trí</p>';
      else posList.innerHTML = arr.map(p=>`<div style="padding:6px;border-bottom:1px solid #eee">${p.id} - ${p.name} (${p.desc||''}) <button data-id="${p.id}" class="del">Xóa</button></div>`).join('');
      posList.querySelectorAll('.del').forEach(btn=> btn.addEventListener('click', async (e)=>{ if(confirm('Xóa vị trí?')){ await PositionModule.delete(e.target.dataset.id); renderList(); }}));
    };
    document.getElementById('addPos').addEventListener('click', async ()=>{
      const name = document.getElementById('posName').value.trim();
      const desc = document.getElementById('posDesc').value.trim();
      if(!name) return alert('Nhập tên');
      await this.add({id:'p'+Date.now(), name, desc});
      document.getElementById('posName').value=''; document.getElementById('posDesc').value='';
      renderList();
    });
    renderList();
  }
};

export default PositionModule;
