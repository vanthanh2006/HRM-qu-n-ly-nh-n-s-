// modules/SearchEmployeeModule.js
import EmployeeDb from './EmployeeDbModule.js';
import DepartmentModule from './DepartmentModule.js';

const SearchEmployee = {
  async render(root) {
    const depts = await DepartmentModule.getAll();

    root.innerHTML = `
      <h2>Tìm kiếm nhân viên</h2>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">
        <input id="search-name" placeholder="Tên (có thể dùng RegExp)" style="padding:8px;flex:1">
        <select id="search-dept" style="padding:8px">
          <option value="">Tất cả phòng ban</option>
        </select>
        <input id="search-min" placeholder="Lương tối thiểu" type="number" style="padding:8px;width:120px">
        <input id="search-max" placeholder="Lương tối đa" type="number" style="padding:8px;width:120px">
        <button id="search-btn" style="padding:8px 12px;background:#007bff;color:#fff;border:none;border-radius:4px;cursor:pointer">Tìm</button>
      </div>
      <div id="search-result"></div>
    `;

    const deptSelect = document.getElementById('search-dept');
    depts.forEach(d => {
      const opt = document.createElement('option');
      opt.value = d.id;
      opt.textContent = d.name;
      deptSelect.appendChild(opt);
    });

    document.getElementById('search-btn').addEventListener('click', async () => {
      let employees = await EmployeeDb.getAll();
      const name = document.getElementById('search-name').value.trim();
      const dept = document.getElementById('search-dept').value;
      const min = Number(document.getElementById('search-min').value || -Infinity);
      const max = Number(document.getElementById('search-max').value || Infinity);

      if (name) {
        try {
          const regex = new RegExp(name, 'i');
          employees = employees.filter(e => regex.test(e.name));
        } catch (err) {
          alert('Biểu thức tìm kiếm không hợp lệ!');
          return;
        }
      }

      if (dept) employees = employees.filter(e => e.departmentId === dept);
      employees = employees.filter(e => e.salary >= min && e.salary <= max);
      employees.sort((a, b) => a.name.localeCompare(b.name));

      const resultDiv = document.getElementById('search-result');
      if (employees.length === 0) {
        resultDiv.innerHTML = '<p>Không tìm thấy nhân viên phù hợp.</p>';
        return;
      }

      const html = `
        <table style="width:100%;border-collapse:collapse">
          <thead>
            <tr>
              <th style="border-bottom:1px solid #ccc;padding:6px;text-align:left">ID</th>
              <th style="border-bottom:1px solid #ccc;padding:6px;text-align:left">Tên</th>
              <th style="border-bottom:1px solid #ccc;padding:6px;text-align:left">Phòng ban</th>
              <th style="border-bottom:1px solid #ccc;padding:6px;text-align:right">Lương</th>
            </tr>
          </thead>
          <tbody>
            ${employees.map(e => `
              <tr>
                <td style="border-bottom:1px solid #eee;padding:6px">${e.id}</td>
                <td style="border-bottom:1px solid #eee;padding:6px">${e.name}</td>
                <td style="border-bottom:1px solid #eee;padding:6px">${DepartmentModule.getNameById ? DepartmentModule.getNameById(e.departmentId) : e.departmentId}</td>
                <td style="border-bottom:1px solid #eee;padding:6px;text-align:right">${e.salary.toLocaleString()}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;

      resultDiv.innerHTML = html;
    });
  }
};

export default SearchEmployee;