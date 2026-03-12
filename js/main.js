// 主页面交互逻辑

// DOM 元素
const loginBtn = document.getElementById('loginBtn');
const loginModal = document.getElementById('loginModal');
const closeModal = document.getElementById('closeModal');
const googleLoginBtn = document.getElementById('googleLoginBtn');

// 打开登录弹窗
loginBtn.addEventListener('click', () => {
    loginModal.classList.add('active');
    document.body.style.overflow = 'hidden';
});

// 关闭登录弹窗
closeModal.addEventListener('click', () => {
    loginModal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// 点击遮罩层关闭
loginModal.querySelector('.modal-overlay').addEventListener('click', () => {
    loginModal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// 模拟 Google 登录
googleLoginBtn.addEventListener('click', () => {
    // 显示加载状态
    googleLoginBtn.disabled = true;
    googleLoginBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 正在登录...';
    
    // 模拟登录过程（实际项目中这里应该调用 Google OAuth API）
    setTimeout(() => {
        // 模拟登录成功
        console.log('Google 登录成功');
        
        // 生成模拟用户信息
        const mockUser = {
            email: 'user@gmail.com',
            name: 'Test User',
            picture: 'https://ui-avatars.com/api/?name=Test+User&background=667eea&color=fff'
        };
        
        // 保存用户信息到 localStorage
        localStorage.setItem('user', JSON.stringify(mockUser));
        localStorage.setItem('isLoggedIn', 'true');
        
        // 标记为新用户（首次登录）
        const isFirstLogin = !localStorage.getItem('hasLoggedInBefore');
        if (isFirstLogin) {
            localStorage.setItem('isFirstLogin', 'true');
            localStorage.setItem('hasLoggedInBefore', 'true');
        }
        
        // 关闭弹窗
        loginModal.classList.remove('active');
        document.body.style.overflow = 'auto';
        
        // 在新窗口打开控制台
        window.open('console.html', '_blank');
        
        // 可选：更新登录按钮状态
        loginBtn.innerHTML = `
            <img src="${mockUser.picture}" alt="User" style="width: 24px; height: 24px; border-radius: 50%;">
            <span>${mockUser.name}</span>
        `;
        
    }, 1500);
});

// 检查登录状态
window.addEventListener('DOMContentLoaded', () => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const user = localStorage.getItem('user');
    
    if (isLoggedIn === 'true' && user) {
        const userData = JSON.parse(user);
        loginBtn.innerHTML = `
            <img src="${userData.picture}" alt="User" style="width: 24px; height: 24px; border-radius: 50%;">
            <span>${userData.name}</span>
        `;
    }
});

// 创建星空动画
function createStars() {
    const stars = document.querySelector('.stars');
    const starCount = 100;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 3 + 's';
        stars.appendChild(star);
    }
}

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// 导航栏滚动效果
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

