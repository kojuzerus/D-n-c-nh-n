const userBody = document.getElementById('user-body');
const addUserBtn = document.getElementById('add-user-btn');
const userForm = document.getElementById('user-form');
const cancelUserBtn = document.getElementById('cancel-user-btn');

async function loadUsers() {
    try {
        const res = await fetch('http://localhost:3000/users');
        const users = await res.json();
        if (userBody) {
            userBody.innerHTML = '';
            users.forEach(u => {
                userBody.insertAdjacentHTML('beforeend', `
                    <tr>
                        <td>${u.id}</td>
                        <td>${u.email}</td>
                        <td>
                            <button class="edit-user" data-id="${u.id}">Sửa</button>
                            <button class="delete-user" data-id="${u.id}">Xóa</button>
                        </td>
                    </tr>
                `);
            });
        }
    }
    catch (e) {
        console.error('Failed to load users', e);
    }
}

loadUsers();

// Delete user
userBody?.addEventListener('click', async (ev) => {
    const target = ev.target;
    if (target.classList.contains('delete-user')) {
        const id = target.getAttribute('data-id');
        if (!id) return;
        if (!confirm('Bạn có chắc muốn xóa người dùng này?')) return;
        const res = await fetch(`http://localhost:3000/users/${id}`, { method: 'DELETE' });
        if (res.ok) {
            alert('Đã xóa');
            loadUsers();
        }
        else alert('Xóa thất bại');
    }
    else if (target.classList.contains('edit-user')) {
        const id = target.getAttribute('data-id');
        if (!id) return;
        const res = await fetch(`http://localhost:3000/users/${id}`);
        if (res.ok) {
            const user = await res.json();
            const emailInput = document.getElementById('user-email');
            const passwordInput = document.getElementById('user-password');
            const idInput = document.getElementById('user-id');
            if (emailInput && passwordInput && idInput) {
                emailInput.value = user.email || '';
                passwordInput.value = user.password || '';
                idInput.value = user.id;
                userForm.style.display = 'block';
            }
        }
    }
});

addUserBtn?.addEventListener('click', () => {
    const emailInput = document.getElementById('user-email');
    const passwordInput = document.getElementById('user-password');
    const idInput = document.getElementById('user-id');
    if (emailInput && passwordInput && idInput) {
        emailInput.value = '';
        passwordInput.value = '';
        idInput.value = '';
    }
    userForm.style.display = 'block';
});

cancelUserBtn?.addEventListener('click', () => {
    userForm.style.display = 'none';
});

userForm?.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const emailInput = document.getElementById('user-email');
    const passwordInput = document.getElementById('user-password');
    const idInput = document.getElementById('user-id');
    if (!emailInput || !passwordInput) return;
    const payload = { email: emailInput.value, password: passwordInput.value };
    const id = idInput?.value;
    try {
        if (id) {
            const res = await fetch(`http://localhost:3000/users/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (res.ok) alert('Cập nhật thành công');
            else alert('Cập nhật thất bại');
        }
        else {
            // avoid duplicate email
            const listRes = await fetch('http://localhost:3000/users');
            const users = await listRes.json();
            if (users.some(u => u.email === payload.email)) return alert('Email đã tồn tại');
            const res = await fetch('http://localhost:3000/users', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (res.ok) alert('Thêm người dùng thành công');
            else alert('Thêm thất bại');
        }
        userForm.style.display = 'none';
        loadUsers();
    }
    catch (e) {
        console.error('User save failed', e);
        alert('Lỗi khi lưu người dùng');
    }
});

export {};
