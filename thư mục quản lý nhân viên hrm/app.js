// app.js
import AuthModule from './modules/AuthModule.js';
import EmployeeDb from './modules/EmployeeDbModule.js';
import AddEmployee from './modules/AddEmployeeModule.js';
import EditEmployee from './modules/EditEmployeeModule.js';
import DeleteEmployee from './modules/DeleteEmployeeModule.js';
import SearchEmployee from './modules/SearchEmployeeModule.js';
import DepartmentModule from './modules/DepartmentModule.js';
import PositionModule from './modules/PositionModule.js';
import SalaryModule from './modules/SalaryModule.js';
import AttendanceModule from './modules/AttendanceModule.js';
import LeaveModule from './modules/LeaveModule.js';
import PerformanceModule from './modules/PerformanceModule.js';

const root = document.getElementById('view-root');
const nav = document.getElementById('main-nav');
const logoutBtn = document.getElementById('logoutBtn');

// Cập nhật giao diện menu / nút logout theo trạng thái đăng nhập
function updateUIForAuth() {
  const logged = AuthModule.isLoggedIn && AuthModule.isLoggedIn();
  // Vô hiệu hóa/cho phép các nút route (trừ nút logout)
  nav.querySelectorAll('button[data-route]').forEach(btn => {
    btn.disabled = !logged;
    btn.style.opacity = logged ? '1' : '0.5';
    btn.style.pointerEvents = logged ? 'auto' : 'none';
  });
  // Hiện/ẩn nút logout
  logoutBtn.style.display = logged ? 'inline-block' : 'none';
}

// === KHỞI ĐỘNG ỨNG DỤNG ===
window.addEventListener('DOMContentLoaded', async () => {
  // Gọi các hàm init nếu module có cung cấp
  try {
    if (AuthModule.init) await AuthModule.init();
    if (EmployeeDb.init) await EmployeeDb.init();
    if (DepartmentModule.init) await DepartmentModule.init();
    if (PositionModule.init) await PositionModule.init();
  } catch (err) {
    console.error('Lỗi khi init dữ liệu:', err);
  }

  updateUIForAuth();

  // Nếu chưa đăng nhập → hiện form đăng nhập
  if (!AuthModule.isLoggedIn || !AuthModule.isLoggedIn()) {
    if (AuthModule.renderLogin) AuthModule.renderLogin(root);
    else root.innerHTML = `<p>Module đăng nhập chưa sẵn sàng.</p>`;
    return;
  }

  // Đã đăng nhập → hiển thị dashboard
  renderRoute('dashboard');
});

// === XỬ LÝ MENU ===
nav.addEventListener('click', e => {
  if (e.target.tagName === 'BUTTON' && e.target.dataset.route) {
    // Nếu chưa đăng nhập thì hiển thị form login thay vì cho phép chuyển route
    if (!AuthModule.isLoggedIn || !AuthModule.isLoggedIn()) {
      if (AuthModule.renderLogin) AuthModule.renderLogin(root);
      else root.innerHTML = `<p>Vui lòng đăng nhập để sử dụng chức năng.</p>`;
      updateUIForAuth();
      return;
    }
    renderRoute(e.target.dataset.route);
  }
});

// === XỬ LÝ ĐĂNG XUẤT ===
logoutBtn.addEventListener('click', () => {
  if (AuthModule.logout) AuthModule.logout();
  updateUIForAuth();
  // Sau logout hiển thị lại form đăng nhập
  if (AuthModule.renderLogin) AuthModule.renderLogin(root);
  else root.innerHTML = `<p>Đã đăng xuất.</p>`;
});

// === ĐỊNH TUYẾN CÁC MODULE ===
async function renderRoute(route) {
  // Bảo vệ nhắc lại: nếu chưa đăng nhập thì không cho tải module
  if (!AuthModule.isLoggedIn || !AuthModule.isLoggedIn()) {
    if (AuthModule.renderLogin) { AuthModule.renderLogin(root); updateUIForAuth(); }
    else root.innerHTML = `<p>Vui lòng đăng nhập để sử dụng chức năng.</p>`;
    return;
  }

  root.innerHTML = '<p>Đang tải...</p>';

  const routes = {
    'dashboard': () => root.innerHTML = `
      <h2>Trang chủ</h2>
      <p>Chào mừng đến hệ thống Quản lý Nhân sự!</p>`,

    'add-employee': () => AddEmployee.render(root),
    'edit-employee': () => EditEmployee.render(root),
    'delete-employee': () => DeleteEmployee.render(root),
    'search-employee': () => SearchEmployee.render(root),
    'department': () => DepartmentModule.render(root),
    'position': () => PositionModule.render(root),
    'salary': () => SalaryModule.render(root),
    'attendance': () => AttendanceModule.render(root),
    'leave': () => LeaveModule.render(root),
    'performance': () => (PerformanceModule.render ? PerformanceModule.render(root) : root.innerHTML = `<p>Module hiệu suất chưa sẵn sàng.</p>`),
  };

  if (routes[route]) {
    try {
      await routes[route]();
    } catch (err) {
      console.error(err);
      root.innerHTML = `<p style="color:red;">Lỗi khi tải module ${route}</p>`;
    }
  } else {
    root.innerHTML = `<p>Chức năng chưa sẵn sàng (${route})</p>`;
  }
}