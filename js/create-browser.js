// 创建窗口页面逻辑

// 检查登录状态
window.addEventListener('DOMContentLoaded', () => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const user = localStorage.getItem('user');
    
    if (isLoggedIn !== 'true' || !user) {
        alert('请先登录');
        window.location.href = 'index.html';
        return;
    }
    
    // 显示用户信息
    const userData = JSON.parse(user);
    const userEmailElement = document.getElementById('userEmail');
    if (userEmailElement) {
        userEmailElement.textContent = userData.email;
    }
    
    // 初始化表单
    initForm();
});

// 初始化表单
function initForm() {
    const form = document.getElementById('createBrowserForm');
    
    // 设置默认值
    document.getElementById('userAgent').value = 'Mozilla/5.0 (Windows NT 10.0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.7499.146 Safari/537.36';
    
    // 表单提交
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        createBrowser();
    });
    
    // 显示代理IP引导
    setTimeout(() => {
        console.log('准备显示代理IP引导...');
        showProxyGuide();
    }, 800);
}

// 显示代理IP引导
function showProxyGuide() {
    const proxySection = document.querySelector('.proxy-section');
    if (!proxySection) {
        console.log('未找到 .proxy-section 元素');
        return;
    }
    
    // 检查是否已完成引导（暂时禁用检查，每次都显示）
    // const hasCompletedProxyGuide = localStorage.getItem('hasCompletedProxyGuide');
    // if (hasCompletedProxyGuide === 'true') return;
    
    console.log('开始显示代理IP引导');
    
    // 获取按钮容器
    const proxyInfo = proxySection.querySelector('.proxy-info');
    const proxyActions = proxySection.querySelector('.proxy-actions');
    const buyButton = document.getElementById('buyProxyBtn');
    const addButton = document.getElementById('addProxyBtn');
    
    if (!buyButton || !addButton || !proxyInfo) return;
    
    // 滚动到代理区域
    proxySection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    setTimeout(() => {
        // 创建遮罩层
        const overlay = document.createElement('div');
        overlay.className = 'proxy-guide-overlay';
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.6);
            z-index: 10000;
            backdrop-filter: blur(2px);
            opacity: 0;
            transition: opacity 0.3s;
        `;
        document.body.appendChild(overlay);
        
        // 显示遮罩动画
        setTimeout(() => {
            overlay.style.opacity = '1';
        }, 50);
        
        // 高亮代理区域
        const proxyRect = proxyInfo.getBoundingClientRect();
        proxyInfo.style.position = 'relative';
        proxyInfo.style.zIndex = '10001';
        proxyInfo.style.boxShadow = '0 0 0 4px rgba(102, 126, 234, 0.5), 0 0 40px rgba(102, 126, 234, 0.3)';
        proxyInfo.style.transition = 'all 0.3s';
        
        // 获取按钮位置
        const buyRect = buyButton.getBoundingClientRect();
        const addRect = addButton.getBoundingClientRect();
        const infoRect = proxyInfo.getBoundingClientRect();
        
        // 创建"我没有代理IP"引导气泡（指向购买按钮）
        const noBubble = document.createElement('div');
        noBubble.className = 'proxy-guide-bubble';
        noBubble.style.cssText = `
            position: absolute;
            top: ${buyRect.top - infoRect.top - 70}px;
            left: ${buyRect.left - infoRect.left}px;
            z-index: 10002;
        `;
        noBubble.innerHTML = `
            <span class="bubble-icon">👇</span>
            <span>我没有代理IP，点击购买</span>
        `;
        
        // 添加箭头
        const noArrow = document.createElement('div');
        noArrow.style.cssText = `
            position: absolute;
            top: 100%;
            left: 20px;
            border: 8px solid transparent;
            border-top-color: #764ba2;
        `;
        noBubble.appendChild(noArrow);
        
        // 创建"我有代理IP"引导气泡（指向添加按钮）
        const hasBubble = document.createElement('div');
        hasBubble.className = 'proxy-guide-bubble';
        hasBubble.style.cssText = `
            position: absolute;
            top: ${addRect.top - infoRect.top - 70}px;
            left: ${addRect.left - infoRect.left - 100}px;
            z-index: 10002;
        `;
        hasBubble.innerHTML = `
            <span class="bubble-icon">👇</span>
            <span>我有代理IP，点击添加</span>
        `;
        
        // 添加箭头
        const hasArrow = document.createElement('div');
        hasArrow.style.cssText = `
            position: absolute;
            top: 100%;
            right: 20px;
            border: 8px solid transparent;
            border-top-color: #764ba2;
        `;
        hasBubble.appendChild(hasArrow);
        
        // 添加到页面
        proxyInfo.appendChild(noBubble);
        proxyInfo.appendChild(hasBubble);
        
        // 高亮按钮
        buyButton.classList.add('guide-highlight');
        addButton.classList.add('guide-highlight');
        
        // 点击任意按钮或遮罩后关闭引导
        const closeGuide = () => {
            noBubble.style.opacity = '0';
            hasBubble.style.opacity = '0';
            overlay.style.opacity = '0';
            
            setTimeout(() => {
                noBubble.remove();
                hasBubble.remove();
                overlay.remove();
                
                // 恢复代理区域样式
                proxyInfo.style.zIndex = '';
                proxyInfo.style.boxShadow = '';
            }, 300);
            
            buyButton.classList.remove('guide-highlight');
            addButton.classList.remove('guide-highlight');
            localStorage.setItem('hasCompletedProxyGuide', 'true');
        };
        
        // 购买按钮点击事件
        buyButton.addEventListener('click', () => {
            console.log('购买按钮被点击');
            closeGuide();
            // 模拟购买代理IP
            addProxyCard('US/New York', '192.168.100.50:8080', 'purchased');
            // 立即显示创建窗口引导
            console.log('1秒后将显示创建窗口引导');
            setTimeout(() => {
                console.log('执行 showSubmitGuide');
                showSubmitGuide();
            }, 1500);
        }, { once: true });
        
        // 添加按钮点击事件
        addButton.addEventListener('click', () => {
            console.log('添加按钮被点击');
            closeGuide();
            // 模拟添加代理IP
            addProxyCard('JP/Tokyo', '45.76.123.45:3128', 'added');
            // 立即显示创建窗口引导
            console.log('1.5秒后将显示创建窗口引导');
            setTimeout(() => {
                console.log('执行 showSubmitGuide');
                showSubmitGuide();
            }, 1500);
        }, { once: true });
        
        // 点击遮罩关闭
        overlay.addEventListener('click', closeGuide);
        
    }, 600);
}

// 添加代理IP卡片
function addProxyCard(location, address, type) {
    const proxyCards = document.getElementById('proxyCards');
    if (!proxyCards) return;
    
    // 创建卡片
    const card = document.createElement('div');
    card.className = 'proxy-card';
    
    const typeText = type === 'purchased' ? '已购买' : '已添加';
    const typeClass = type === 'purchased' ? 'purchased' : 'added';
    
    card.innerHTML = `
        <div class="proxy-card-info">
            <div class="proxy-card-icon">
                <i class="fas fa-globe"></i>
            </div>
            <div class="proxy-card-details">
                <div class="proxy-card-title">
                    ${location}
                    <span class="proxy-card-type ${typeClass}">${typeText}</span>
                </div>
                <div class="proxy-card-address">${address}</div>
            </div>
        </div>
        <div class="proxy-card-actions">
            <button type="button" class="btn-card-action" title="使用此代理">
                <i class="fas fa-check"></i>
            </button>
            <button type="button" class="btn-card-action delete" title="删除">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `;
    
    // 添加到列表
    proxyCards.appendChild(card);
    
    // 更新当前代理显示
    const proxyLocation = document.getElementById('proxyLocation');
    if (proxyLocation) {
        proxyLocation.textContent = `${location}(${address.split(':')[0]})`;
    }
    
    // 绑定删除按钮
    const deleteBtn = card.querySelector('.delete');
    deleteBtn.addEventListener('click', () => {
        card.style.animation = 'card-slide-out 0.3s ease-out';
        setTimeout(() => {
            card.remove();
        }, 300);
    });
    
    // 绑定使用按钮
    const useBtn = card.querySelector('.btn-card-action:not(.delete)');
    useBtn.addEventListener('click', () => {
        // 移除其他卡片的激活状态
        document.querySelectorAll('.proxy-card').forEach(c => {
            c.style.borderColor = '';
        });
        // 激活当前卡片
        card.style.borderColor = 'var(--primary-color)';
        
        // 更新当前代理显示
        if (proxyLocation) {
            proxyLocation.textContent = `${location}(${address.split(':')[0]})`;
        }
    });
}

// 显示"创建窗口"按钮引导
function showSubmitGuide() {
    console.log('=== showSubmitGuide 函数被调用 ===');
    
    const submitBtn = document.getElementById('submitBtn');
    console.log('submitBtn 元素:', submitBtn);
    
    if (!submitBtn) {
        console.error('❌ 未找到 submitBtn 按钮');
        return;
    }
    
    console.log('✅ 找到创建窗口按钮，准备显示引导');
    
    // 暂时禁用检查，每次都显示
    // const hasShownSubmitGuide = localStorage.getItem('hasShownSubmitGuide');
    // if (hasShownSubmitGuide === 'true') return;
    
    // 滚动到提交按钮
    console.log('滚动到按钮位置');
    submitBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    setTimeout(() => {
        console.log('开始创建引导元素');
        // 创建遮罩
        const overlay = document.createElement('div');
        overlay.className = 'submit-guide-overlay';
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.6);
            z-index: 10000;
            backdrop-filter: blur(2px);
            opacity: 0;
            transition: opacity 0.3s;
        `;
        document.body.appendChild(overlay);
        
        setTimeout(() => {
            overlay.style.opacity = '1';
        }, 50);
        
        // 高亮按钮区域
        const buttonRect = submitBtn.getBoundingClientRect();
        submitBtn.style.position = 'relative';
        submitBtn.style.zIndex = '10001';
        submitBtn.style.transform = 'scale(1.1)';
        submitBtn.style.boxShadow = '0 0 0 4px rgba(102, 126, 234, 0.5), 0 0 40px rgba(102, 126, 234, 0.3)';
        submitBtn.style.transition = 'all 0.3s';
        
        // 创建引导气泡
        const bubble = document.createElement('div');
        bubble.className = 'submit-guide-bubble';
        bubble.style.cssText = `
            position: fixed;
            left: ${buttonRect.left}px;
            top: ${buttonRect.top - 70}px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 12px 20px;
            border-radius: 12px;
            box-shadow: 0 8px 24px rgba(102, 126, 234, 0.4);
            z-index: 10002;
            font-size: 14px;
            font-weight: 600;
            white-space: nowrap;
            animation: bubble-bounce 2s ease-in-out infinite;
        `;
        bubble.innerHTML = `
            <span style="font-size: 18px; margin-right: 8px;">👇</span>
            <span>点击这里完成创建</span>
        `;
        
        // 添加箭头
        const arrow = document.createElement('div');
        arrow.style.cssText = `
            position: absolute;
            top: 100%;
            left: 30px;
            border: 8px solid transparent;
            border-top-color: #764ba2;
        `;
        bubble.appendChild(arrow);
        
        document.body.appendChild(bubble);
        
        // 点击提交按钮或遮罩关闭引导
        const closeGuide = () => {
            bubble.style.opacity = '0';
            overlay.style.opacity = '0';
            
            setTimeout(() => {
                bubble.remove();
                overlay.remove();
                
                // 恢复按钮样式
                submitBtn.style.zIndex = '';
                submitBtn.style.transform = '';
                submitBtn.style.boxShadow = '';
            }, 300);
            
            localStorage.setItem('hasShownSubmitGuide', 'true');
        };
        
        submitBtn.addEventListener('click', closeGuide, { once: true });
        overlay.addEventListener('click', closeGuide);
        
    }, 500);
}

// 添加卡片退出动画
const style = document.createElement('style');
style.textContent = `
    @keyframes card-slide-out {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(style);

// 创建浏览器
function createBrowser() {
    const browserName = document.getElementById('browserName').value || '未命名窗口';
    const osType = document.getElementById('osType').value;
    const browserKernel = document.getElementById('browserKernel').value;
    const userAgent = document.getElementById('userAgent').value;
    const searchEngine = document.getElementById('searchEngine').value;
    
    // 获取现有浏览器列表
    const browsers = JSON.parse(localStorage.getItem('browsers') || '[]');
    
    // 生成新ID
    const newId = browsers.length > 0 ? Math.max(...browsers.map(b => b.id)) + 1 : 1;
    const serialNumber = `MOU-${String(newId).padStart(2, '0')}`;
    
    // 创建新浏览器对象
    const newBrowser = {
        id: newId,
        serialNumber: serialNumber,
        name: browserName,
        os: osType,
        country: '',  // 新建窗口默认不设置国家，等待配置代理IP
        platform: searchEngine === 'google' ? 'gmail' : 'add',
        group: '默认分组',
        remark: '-',
        proxy: '',  // 新建窗口默认无代理
        account: '',
        status: 'idle',
        lastOpened: new Date().toLocaleString('zh-CN', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
        }),
        isTrialWindow: false,
        userAgent: userAgent,
        searchEngine: searchEngine
    };
    
    // 添加到列表
    browsers.push(newBrowser);
    localStorage.setItem('browsers', JSON.stringify(browsers));
    
    // 直接跳转回控制台
    window.location.href = 'console.html';
}

// 高级选项折叠功能
const advancedToggle = document.getElementById('advancedToggle');
const advancedOptions = document.getElementById('advancedOptions');

if (advancedToggle && advancedOptions) {
    advancedToggle.addEventListener('click', () => {
        advancedToggle.classList.toggle('active');
        advancedOptions.classList.toggle('show');
    });
}

console.log('创建窗口页面已加载');

