// modules/SalaryModule.js
import EmployeeDb from './EmployeeDbModule.js';

const SalaryModule = {
  async calculateNet(employee){
    // basic: base salary - tax 10% + bonus(0)
    const tax = employee.salary * 0.1;
    return Math.round((employee.salary - tax) * 100) / 100;
  },
  async generatePayroll(){
    const arr = await EmployeeDb.getAll();
    return Promise.all(arr.map(async e => ({ ...e, net: await this.calculateNet(e) })));
  },
  async render(root){
    root.innerHTML = `<h2>Bảng lương</h2><div id="pay"></div>`;
    const pay = document.getElementById('pay');
    const rows = await this.generatePayroll();
    pay.innerHTML = `<table style="width:100%;border-collapse:collapse"><thead><tr><th style="padding:6px">Tên</th><th style="padding:6px">Lương</th><th style="padding:6px">Thực nhận</th></tr></thead><tbody>${rows.map(r=>`<tr><td style="padding:6px">${r.name}</td><td style="padding:6px">${r.salary}</td><td style="padding:6px">${r.net}</td></tr>`).join('')}</tbody></table>`;
  }
};

export default SalaryModule;
