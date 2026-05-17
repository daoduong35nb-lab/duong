let currentSocialProvider = '';

function openLogin() {
    document.getElementById('loginModal').style.display = 'flex';
}

function openRegister() {
    document.getElementById('registerModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('loginModal').style.display = 'none';
    document.getElementById('registerModal').style.display = 'none';
    document.getElementById('socialModal').style.display = 'none';
}

function switchToRegister() {
    closeModal();
    setTimeout(() => {
        document.getElementById('registerModal').style.display = 'flex';
    }, 100);
}

function switchToLogin() {
    closeModal();
    setTimeout(() => {
        document.getElementById('loginModal').style.display = 'flex';
    }, 100);
}

function forgotPassword() {
    alert('Đây là chức năng mô phỏng. Bạn hãy nhập lại email đã đăng ký.');
}

function register() {
    const username = document.getElementById('registerUsername').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value.trim();
    const message = document.getElementById('registerMessage');

    if (username === '' || email === '' || password === '') {
        message.textContent = 'Vui lòng nhập đầy đủ thông tin!';
        message.className = 'message error';
        return;
    }

    const user = {
        username: username,
        email: email,
        password: password
    };

    localStorage.setItem('newsUser', JSON.stringify(user));

    message.textContent = 'Đăng kí thành công! Bạn có thể đăng nhập.';
    message.className = 'message success';

    document.getElementById('registerUsername').value = '';
    document.getElementById('registerEmail').value = '';
    document.getElementById('registerPassword').value = '';
}

function login() {
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();
    const message = document.getElementById('loginMessage');
    const savedUser = JSON.parse(localStorage.getItem('newsUser'));

    if (!savedUser) {
        message.textContent = 'Chưa có tài khoản. Vui lòng đăng kí trước!';
        message.className = 'message error';
        return;
    }

    if (email === savedUser.email && password === savedUser.password) {
        localStorage.setItem('currentUser', savedUser.username);

        message.textContent = 'Đăng nhập thành công!';
        message.className = 'message success';

        setTimeout(() => {
            closeModal();
            checkLoginStatus();
        }, 700);
    } else {
        message.textContent = 'Sai email hoặc password!';
        message.className = 'message error';
    }
}

function openSocialForm(provider) {
    currentSocialProvider = provider;

    closeModal();

    document.getElementById('socialTitle').textContent = 'Đăng nhập với ' + provider;
    document.getElementById('socialModal').style.display = 'flex';
}

function socialLogin() {
    const name = document.getElementById('socialName').value.trim();
    const email = document.getElementById('socialEmail').value.trim();
    const phone = document.getElementById('socialPhone').value.trim();
    const message = document.getElementById('socialMessage');

    if (name === '' || email === '' || phone === '') {
        message.textContent = 'Vui lòng nhập đầy đủ thông tin cá nhân!';
        message.className = 'message error';
        return;
    }

    const socialUser = {
        username: name,
        email: email,
        phone: phone,
        provider: currentSocialProvider
    };

    localStorage.setItem('newsUser', JSON.stringify(socialUser));
    localStorage.setItem('currentUser', name);

    message.textContent = 'Đăng nhập bằng ' + currentSocialProvider + ' thành công!';
    message.className = 'message success';

    setTimeout(() => {
        closeModal();
        checkLoginStatus();
    }, 800);
}

function logout() {
    localStorage.removeItem('currentUser');
    checkLoginStatus();
}

function checkLoginStatus() {
    const currentUser = localStorage.getItem('currentUser');
    const authButtons = document.getElementById('authButtons');
    const userButtons = document.getElementById('userButtons');
    const helloUser = document.getElementById('helloUser');
    const profileBox = document.getElementById('profileBox');
    const profileName = document.getElementById('profileName');

    if (currentUser) {
        authButtons.classList.add('hidden');
        userButtons.classList.remove('hidden');
        helloUser.textContent = 'Xin chào, ' + currentUser;
        profileBox.style.display = 'block';
        profileName.textContent = currentUser;
    } else {
        authButtons.classList.remove('hidden');
        userButtons.classList.add('hidden');
        profileBox.style.display = 'none';
    }
}

window.onclick = function(event) {
    const loginModal = document.getElementById('loginModal');
    const registerModal = document.getElementById('registerModal');
    const socialModal = document.getElementById('socialModal');

    if (event.target === loginModal || event.target === registerModal || event.target === socialModal) {
        closeModal();
    }
};

checkLoginStatus();