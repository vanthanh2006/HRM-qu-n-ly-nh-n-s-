// modules/AuthModule.js
// Module đăng nhập đơn giản (demo) — mặc định chỉ có tài khoản admin với mật khẩu '123'.
// LƯU Ý: mật khẩu lưu plaintext trong localStorage chỉ dùng cho demo, không dùng cho production.

const KEY_CURRENT = 'hrm_current_user_v1';
const KEY_USERS = 'hrm_users_v1';

const AuthModule = {
  // Khởi tạo: tạo user mặc định admin/123 nếu chưa có users
  async init() {
    try {
      const raw = localStorage.getItem(KEY_USERS);
      if (!raw) {
        const sample = [{ username: 'admin', password: '123' }]; // yêu cầu người dùng: admin / 123
        localStorage.setItem(KEY_USERS, JSON.stringify(sample));
      } else {
        // Nếu tồn tại nhưng admin chưa có thì thêm admin
        const users = JSON.parse(raw || '[]');
        if (!users.find(u => u.username === 'admin')) {
          users.push({ username: 'admin', password: '123' });
          localStorage.setItem(KEY_USERS, JSON.stringify(users));
        }
      }
    } catch (e) {
      console.error('Auth init error', e);
    }
  },

  _readUsers() {
    try { return JSON.parse(localStorage.getItem(KEY_USERS) || '[]'); }
    catch { return []; }
  },
  _writeUsers(arr) { localStorage.setItem(KEY_USERS, JSON.stringify(arr)); },

  isLoggedIn() {
    try { return !!localStorage.getItem(KEY_CURRENT); }
    catch { return false; }
  },

  getUser() {
    try { return JSON.parse(localStorage.getItem(KEY_CURRENT)); }
    catch { return null; }
  },

  // Trả về user object nếu login thành công, null nếu thất bại
  login(username, password) {
    const users = this._readUsers();
    const u = users.find(x => x.username === username && x.password === password);
    if (!u) return null;
    const cur = { username: u.username, loggedAt: new Date().toISOString() };
    localStorage.setItem(KEY_CURRENT, JSON.stringify(cur));
    return cur;
  },

  logout() {
    localStorage.removeItem(KEY_CURRENT);
  },

  // Giao diện đăng nhập — chỉ login, KHÔNG cho đăng ký (bắt buộc dùng admin / 123 để truy cập)
  async renderLogin(root) {
    await this.init();

    root.innerHTML = `
      <h2>Đăng nhập (Chỉ admin)</h2>
      <div id="authZone" style="max-width:420px">
        <div id="formWrap">
          <form id="loginForm">
            <div style="margin-bottom:8px">
              <input id="loginUser" placeholder="Tên đăng nhập" required style="padding:8px;width:100%" value="admin">
            </div>
            <div style="margin-bottom:8px">
              <input id="loginPass" placeholder="Mật khẩu" type="password" required style="padding:8px;width:100%">
            </div>
            <div><button type="submit" style="padding:8px 12px">Đăng nhập</button></div>
          </form>
        </div>
        <p style="margin-top:8px;color:#666">Chỉ tài khoản admin có thể truy cập chức năng khác. Mặc định: <strong>admin</strong> / <strong>123</strong></p>
      </div>
    `;

    const form = document.getElementById('loginForm');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const user = document.getElementById('loginUser').value.trim();
      const pass = document.getElementById('loginPass').value;
      if (!user || !pass) return alert('Nhập đầy đủ tên đăng nhập và mật khẩu');
      const ok = this.login(user, pass);
      if (!ok) return alert('Tên đăng nhập hoặc mật khẩu không đúng. Vui lòng nhập admin / 123');
      // reload để app khởi chạy lại và vào dashboard
      location.reload();
    });
  }
};

export default AuthModule;