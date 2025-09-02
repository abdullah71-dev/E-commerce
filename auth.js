// auth.js
// users key
const USERS_KEY = 'users';
const CURRENT_KEY = 'currentUser';

// تهيئة حساب الأدمن الافتراضي (تخزّن في users لو مش موجود)
(function ensureAdminUser(){
  const raw = localStorage.getItem(USERS_KEY);
  if (!raw) {
    const users = [{ username: 'admin', password: '1234', role: 'admin' }];
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } else {
    // لو مش موجود admin أضفه
    const users = JSON.parse(raw || '[]');
    if (!users.find(u => u.username === 'admin')) {
      users.push({ username: 'admin', password: '1234', role: 'admin' });
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }
  }
})();

function getUsers(){ return JSON.parse(localStorage.getItem(USERS_KEY) || '[]'); }
function saveUsers(u){ localStorage.setItem(USERS_KEY, JSON.stringify(u)); }
function setCurrentUser(user){ localStorage.setItem(CURRENT_KEY, JSON.stringify(user)); }
function getCurrentUser(){ return JSON.parse(localStorage.getItem(CURRENT_KEY) || 'null'); }
function logout(){ localStorage.removeItem(CURRENT_KEY); sessionStorage.removeItem('isAdmin'); }

// التعامل مع فورم الدخول في index.html
document.addEventListener('DOMContentLoaded', ()=>{
  const form = document.getElementById('login-form');
  if (!form) return;
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    const errorEl = document.getElementById('login-error');
    errorEl.textContent = '';

    if (!username || !password) { errorEl.textContent = 'ادخل اسم مستخدم وكلمة مرور'; return; }

    const users = getUsers();
    const found = users.find(u => u.username === username && u.password === password);
    if (found) {
      // تسجيل الدخول
      setCurrentUser({ username: found.username, role: found.role });
      if (found.role === 'admin') {
        sessionStorage.setItem('isAdmin', 'true');
        window.location.href = 'admin.html';
      } else {
        sessionStorage.setItem('isAdmin', 'false');
        window.location.href = 'home.html';
      }
      return;
    }

    // لو مش موجود: نسجله كمستخدم جديد (role: customer)
    const newUser = { username, password, role: 'customer' };
    users.push(newUser);
    saveUsers(users);
    setCurrentUser({ username, role: 'customer' });
    sessionStorage.setItem('isAdmin', 'false');
    window.location.href = 'home.html';
  });
});
