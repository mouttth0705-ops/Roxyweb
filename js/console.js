// 控制台页面交互逻辑

// 检查登录状态
window.addEventListener('DOMContentLoaded', () => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const user = localStorage.getItem('user');
    
    if (isLoggedIn !== 'true' || !user) {
        // 未登录，重定向到首页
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
    
    const avatarElements = document.querySelectorAll('.user-avatar');
    avatarElements.forEach(avatar => {
        avatar.src = userData.picture;
    });
    
});

// 浏览器数据管理
let browsers = [];

// 初始化浏览器列表
function initializeBrowsers() {
    // 每次都检查是否有体验窗口
    const savedBrowsers = localStorage.getItem('browsers');
    
    if (savedBrowsers) {
        browsers = JSON.parse(savedBrowsers);
        
        // 检查是否已有体验窗口
        const hasTrialWindow = browsers.some(b => b.isTrialWindow);
        
        if (!hasTrialWindow) {
            // 如果没有体验窗口，添加一个
            const trialWindow = {
                id: browsers.length > 0 ? Math.max(...browsers.map(b => b.id)) + 1 : 1,
                serialNumber: 'MOU-01',
                name: '体验窗口',
                os: 'windows',
                country: 'us',  // 美国
                platform: 'gmail',
                group: '默认分组',
                remark: '已配置美国代理 IP',
                account: '-',
                status: 'ready',
                proxy: 'US - 192.168.1.100:8080',
                isTrialWindow: true,
                lastOpened: new Date().toLocaleString('zh-CN', {
                    year: 'numeric',
                    month: '2-digit',
                    day: '2-digit',
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                    hour12: false
                }).replace(/\//g, '/').replace(',', '')
            };
            // 添加到列表开头
            browsers.unshift(trialWindow);
        }
    } else {
        // 第一次加载，创建体验窗口
        browsers = [
            {
                id: 1,
                name: '体验窗口',
                group: '默认分组',
                remark: '已配置美国代理 IP',
                account: '-',
                status: 'ready',
                proxy: 'US - 192.168.1.100:8080',
                isTrialWindow: true,
                lastOpened: new Date().toLocaleString('zh-CN', {
                    year: 'numeric',
                    month: '2-digit',
                    day: '2-digit',
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                    hour12: false
                }).replace(/\//g, '/').replace(',', '')
            }
        ];
    }
}

// 保存浏览器列表到 localStorage
function saveBrowsers() {
    localStorage.setItem('browsers', JSON.stringify(browsers));
}

// 渲染浏览器列表
function renderBrowserList() {
    const tbody = document.getElementById('browserTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = browsers.map(browser => {
        // 获取操作系统图标
        const getOSIcon = (os) => {
            const icons = {
                'windows': '<i class="fab fa-windows" style="color: #0078d4;"></i>',
                'macos': '<i class="fab fa-apple" style="color: #000;"></i>',
                'android': '<i class="fab fa-android" style="color: #3ddc84;"></i>',
                'ios': '<i class="fab fa-apple" style="color: #000;"></i>',
                'linux': '<i class="fab fa-linux" style="color: #fcc624;"></i>'
            };
            return icons[os] || '<i class="fas fa-desktop"></i>';
        };
        
        // 获取国家旗帜（根据代理IP或配置）
        const getCountryFlag = (country, proxy) => {
            // 如果没有配置国家且没有代理IP，显示空
            if (!country && !proxy) {
                return '-';
            }
            
            const flags = {
                'us': '🇺🇸',
                'cn': '🇨🇳',
                'jp': '🇯🇵',
                'de': '🇩🇪',
                'uk': '🇬🇧',
                'kr': '🇰🇷'
            };
            return flags[country] || '🌐';
        };
        
        // 获取平台图标
        const getPlatformIcon = (platform) => {
            const icons = {
                'gmail': '<i class="fab fa-google" style="color: #ea4335;"></i>',
                'outlook': '<i class="fab fa-microsoft" style="color: #0078d4;"></i>',
                'add': '<i class="fas fa-plus-circle" style="color: #a0aec0;"></i>'
            };
            return icons[platform] || '<i class="fas fa-plus-circle" style="color: #a0aec0;"></i>';
        };
        
        return `
        <tr class="browser-row ${browser.isTrialWindow ? 'trial-window-row' : ''}" data-id="${browser.id}">
            <td style="text-align: center;">
                <input type="checkbox" class="browser-checkbox" data-id="${browser.id}">
            </td>
            <td>
                <div style="display: flex; align-items: center; gap: 8px; font-size: 13px; color: #2d3748; font-weight: 500;">
                    ${browser.serialNumber}
                    ${browser.isTrialWindow ? '<span class="trial-badge">推荐</span>' : ''}
                </div>
            </td>
            <td style="text-align: center; font-size: 18px;">
                ${getOSIcon(browser.os)}
            </td>
            <td style="text-align: center; font-size: 20px;">
                ${getCountryFlag(browser.country, browser.proxy)}
            </td>
            <td style="text-align: center; font-size: 18px;">
                ${getPlatformIcon(browser.platform)}
            </td>
            <td>
                <div style="font-size: 13px; color: #2d3748;">
                    ${browser.remark || '-'}
                </div>
            </td>
            <td style="text-align: center;">
                <div class="action-buttons">
                    <button class="btn-action btn-open ${browser.isTrialWindow ? 'pulse-animation' : ''}" 
                            title="打开" 
                            data-action="open"
                            data-browser-id="${browser.id}"
                            id="browser-open-${browser.id}"
                            style="background: #4299e1; color: white; border-radius: 6px; width: 32px; height: 32px;">
                        <i class="fas fa-play"></i>
                    </button>
                    <button class="btn-action" 
                            title="更多" 
                            data-action="more" 
                            data-browser-id="${browser.id}"
                            style="background: transparent; color: #a0aec0; border: 1px solid #e2e8f0; border-radius: 6px; width: 32px; height: 32px;">
                        <i class="fas fa-ellipsis-h"></i>
                    </button>
                </div>
            </td>
        </tr>
        `;
    }).join('');
    
    // 保存到 localStorage
    saveBrowsers();
}

// 绑定浏览器操作按钮事件（只绑定一次）
let isActionsBound = false;
function bindBrowserActions() {
    if (isActionsBound) return; // 避免重复绑定
    
    // 使用事件委托，监听整个表格的点击事件
    const tbody = document.getElementById('browserTableBody');
    if (!tbody) return;
    
    tbody.addEventListener('click', (e) => {
        const button = e.target.closest('.btn-action');
        if (!button) return;
        
        e.preventDefault();
        e.stopPropagation();
        
        const action = button.dataset.action;
        const browserId = parseInt(button.dataset.browserId);
        
        console.log('按钮点击:', action, 'ID:', browserId);
        
        if (!browserId) {
            console.error('未找到 browserId');
            return;
        }
        
        switch(action) {
            case 'open':
                openBrowser(browserId);
                break;
            case 'edit':
                editBrowser(browserId);
                break;
            case 'more':
                showMoreOptions(browserId);
                break;
        }
    });
    
    isActionsBound = true;
    console.log('事件绑定完成');
}

// 打开浏览器
function openBrowser(id) {
    console.log('openBrowser 被调用，ID:', id);
    
    const browser = browsers.find(b => b.id === id);
    if (!browser) {
        console.error('未找到浏览器 ID:', id);
        alert('未找到指定的浏览器窗口');
        return;
    }
    
    // 显示加载提示
    const openBtn = document.getElementById(`browser-open-${id}`);
    if (openBtn) {
        openBtn.disabled = true;
        openBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
    }
    
    console.log(`正在启动浏览器: ${browser.name}`);
    
    try {
        // 在新标签页打开浏览器窗口
        const browserUrl = `browser.html?id=${id}&name=${encodeURIComponent(browser.name)}`;
        console.log('打开URL:', browserUrl);
        
        const newWindow = window.open(browserUrl, '_blank');
        
        if (!newWindow || newWindow.closed || typeof newWindow.closed == 'undefined') {
            // 浏览器阻止了弹窗
            alert('浏览器阻止了弹窗，请允许弹窗后重试');
            if (openBtn) {
                openBtn.disabled = false;
                openBtn.innerHTML = '<i class="fas fa-play"></i>';
            }
            return;
        }
        
        // 标记已打开过浏览器
        localStorage.setItem('hasOpenedBrowser', 'true');
        
        // 更新状态
        setTimeout(() => {
            browser.status = 'active';
            renderBrowserList();
            
            // 关闭当前引导
            skipGuide();
            
            // 延迟显示新建窗口引导
            setTimeout(() => {
                showCreateBrowserGuide();
            }, 1000);
        }, 500);
        
    } catch (error) {
        console.error('打开浏览器失败:', error);
        alert('打开浏览器失败: ' + error.message);
        if (openBtn) {
            openBtn.disabled = false;
            openBtn.innerHTML = '<i class="fas fa-play"></i>';
        }
    }
}

// 显示成功通知
function showSuccessNotification(browser) {
    const notification = document.createElement('div');
    notification.className = 'success-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-check-circle"></i>
            <div>
                <strong>${browser.name}</strong> 已成功启动！
                ${browser.proxy ? `<br><small>代理: ${browser.proxy}</small>` : ''}
            </div>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}

// 编辑浏览器
function editBrowser(id) {
    const browser = browsers.find(b => b.id === id);
    if (browser) {
        console.log(`编辑浏览器: ${browser.name}`);
        alert(`编辑功能开发中...\n浏览器: ${browser.name}`);
    }
}

// 显示更多选项
function showMoreOptions(id) {
    const browser = browsers.find(b => b.id === id);
    if (browser) {
        console.log(`更多选项: ${browser.name}`);
        const action = confirm(`浏览器: ${browser.name}\n\n点击"确定"删除，点击"取消"返回`);
        if (action) {
            deleteBrowser(id);
        }
    }
}

// 删除浏览器
function deleteBrowser(id) {
    browsers = browsers.filter(b => b.id !== id);
    renderBrowserList();
    console.log(`已删除浏览器 ID: ${id}`);
}

// 新建浏览器按钮 - 跳转到创建页面
// 注意：此按钮在页面底部重新绑定，以支持引导功能

// 全选功能
const selectAllCheckbox = document.getElementById('selectAll');
if (selectAllCheckbox) {
    selectAllCheckbox.addEventListener('change', (e) => {
        const checkboxes = document.querySelectorAll('.browser-checkbox');
        checkboxes.forEach(checkbox => {
            checkbox.checked = e.target.checked;
        });
    });
}

// 筛选标签切换
const filterTabs = document.querySelectorAll('.filter-tab');
filterTabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
        filterTabs.forEach(t => t.classList.remove('active'));
        e.target.classList.add('active');
        console.log('筛选:', e.target.textContent);
    });
});

// 搜索功能
const searchInput = document.querySelector('.search-box input');
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const rows = document.querySelectorAll('.browser-row');
        
        rows.forEach(row => {
            const name = row.querySelector('.browser-name span').textContent.toLowerCase();
            if (name.includes(searchTerm)) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        });
    });
}

// 视图切换
const viewToggleBtns = document.querySelectorAll('.view-toggle .icon-btn');
viewToggleBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        viewToggleBtns.forEach(b => b.classList.remove('active'));
        e.currentTarget.classList.add('active');
    });
});

// 侧边栏菜单切换
const sidebarItems = document.querySelectorAll('.sidebar-nav .nav-item');
sidebarItems.forEach(item => {
    item.addEventListener('click', (e) => {
        // 移除所有 active 类
        sidebarItems.forEach(i => i.classList.remove('active'));
        // 添加 active 类到当前项
        e.currentTarget.classList.add('active');
        
        console.log('切换菜单:', e.currentTarget.textContent.trim());
    });
});

// 用户菜单
const userMenu = document.querySelector('.user-menu');
if (userMenu) {
    userMenu.addEventListener('click', () => {
        const action = confirm('是否退出登录?');
        if (action) {
            localStorage.removeItem('user');
            localStorage.removeItem('isLoggedIn');
            window.location.href = 'index.html';
        }
    });
}

// 键盘快捷键
document.addEventListener('keydown', (e) => {
    // Ctrl + F 搜索
    if (e.ctrlKey && e.key === 'f') {
        e.preventDefault();
        searchInput?.focus();
    }
    
    // Ctrl + N 新建
    if (e.ctrlKey && e.key === 'n') {
        e.preventDefault();
        createBrowserBtn?.click();
    }
});

// 显示新手引导（聚焦按钮式）
function showTrialGuide() {
    const trialWindow = browsers.find(b => b.isTrialWindow);
    if (!trialWindow) return;
    
    // 延迟显示引导，确保页面已渲染
    setTimeout(() => {
        const openButton = document.getElementById(`browser-open-${trialWindow.id}`);
        if (!openButton) return;
        
        // 滚动到按钮位置
        openButton.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        setTimeout(() => {
            // 重新获取按钮位置（确保滚动后的位置）
            const buttonRect = openButton.getBoundingClientRect();
            
            // 创建遮罩层（半透明）
            const overlay = document.createElement('div');
            overlay.className = 'guide-overlay-focused';
            overlay.onclick = skipGuide;
            
            // 创建聚光灯效果（聚焦在播放按钮上）
            const spotlight = document.createElement('div');
            spotlight.className = 'guide-spotlight-ring';
            spotlight.style.left = buttonRect.left + 'px';
            spotlight.style.top = buttonRect.top + 'px';
            spotlight.style.width = buttonRect.width + 'px';
            spotlight.style.height = buttonRect.height + 'px';
            
            // 创建提示气泡（在按钮左侧）
            const bubble = document.createElement('div');
            bubble.className = 'guide-bubble';
            bubble.innerHTML = `
                <span class="bubble-icon">👉</span>
                <span>点击这里启动浏览器</span>
            `;
            
            // 将气泡添加到按钮的父容器中
            openButton.style.position = 'relative';
            openButton.parentElement.style.position = 'relative';
            openButton.parentElement.appendChild(bubble);
            
            // 添加到页面
            document.body.appendChild(overlay);
            document.body.appendChild(spotlight);
            
            // 添加显示动画
            setTimeout(() => {
                overlay.classList.add('active');
                spotlight.classList.add('active');
            }, 50);
            
            // 给按钮添加高亮效果
            openButton.classList.add('guide-highlight');
            openButton.style.zIndex = '10001';
            
            // 点击按钮时自动关闭引导
            const originalOnClick = openButton.onclick;
            openButton.addEventListener('click', function closeGuideOnClick() {
                skipGuide();
                if (originalOnClick) {
                    originalOnClick();
                }
                openButton.removeEventListener('click', closeGuideOnClick);
            }, { once: true });
            
        }, 500);
        
    }, 800);
}

// 开始体验
window.startTrialExperience = function() {
    const trialWindow = browsers.find(b => b.isTrialWindow);
    if (trialWindow) {
        skipGuide();
        setTimeout(() => {
            openBrowser(trialWindow.id);
        }, 300);
    }
};

// 跳过引导
window.skipGuide = function() {
    const overlay = document.querySelector('.guide-overlay-focused');
    const spotlight = document.querySelector('.guide-spotlight-ring');
    const bubble = document.querySelector('.guide-bubble');
    const highlightBtn = document.querySelector('.guide-highlight');
    
    if (overlay) {
        overlay.classList.remove('active');
        setTimeout(() => overlay.remove(), 300);
    }
    if (spotlight) {
        spotlight.classList.remove('active');
        setTimeout(() => spotlight.remove(), 300);
    }
    if (bubble) {
        bubble.style.opacity = '0';
        bubble.style.transform = 'translateY(-50%) scale(0.8)';
        setTimeout(() => bubble.remove(), 300);
    }
    if (highlightBtn) {
        highlightBtn.classList.remove('guide-highlight');
        highlightBtn.style.position = '';
        highlightBtn.style.zIndex = '';
    }
    
    // 注意：新建窗口引导现在在打开浏览器时自动触发
};

// 显示"新建窗口"引导（固定流程，每次启动窗口都显示）
function showCreateBrowserGuide() {
    const createBtn = document.getElementById('createBrowserBtn');
    if (!createBtn) return;
    
    // 滚动到按钮位置
    createBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    setTimeout(() => {
        // 创建遮罩
        const overlay = document.createElement('div');
        overlay.className = 'guide-overlay-focused';
        overlay.onclick = () => {
            skipCreateGuide();
        };
        
        // 创建聚焦光圈
        const buttonRect = createBtn.getBoundingClientRect();
        const spotlight = document.createElement('div');
        spotlight.className = 'guide-spotlight-ring';
        spotlight.style.left = buttonRect.left - 10 + 'px';
        spotlight.style.top = buttonRect.top - 10 + 'px';
        spotlight.style.width = buttonRect.width + 20 + 'px';
        spotlight.style.height = buttonRect.height + 20 + 'px';
        
        // 创建提示气泡（在按钮下方）
        const bubble = document.createElement('div');
        bubble.className = 'guide-bubble';
        bubble.style.cssText = `
            position: fixed;
            left: ${buttonRect.left}px;
            top: ${buttonRect.bottom + 16}px;
            right: auto;
            transform: none;
        `;
        bubble.innerHTML = `
            <span class="bubble-icon">👆</span>
            <span>点击这里创建新窗口</span>
        `;
        
        // 添加箭头指向上方
        bubble.style.setProperty('--arrow-direction', 'top');
        const arrow = document.createElement('div');
        arrow.style.cssText = `
            position: absolute;
            bottom: 100%;
            left: 20px;
            border: 8px solid transparent;
            border-bottom-color: #764ba2;
        `;
        bubble.appendChild(arrow);
        
        document.body.appendChild(overlay);
        document.body.appendChild(spotlight);
        document.body.appendChild(bubble);
        
        // 高亮按钮
        createBtn.classList.add('guide-highlight');
        createBtn.style.position = 'relative';
        createBtn.style.zIndex = '10003';
        
        // 添加显示动画
        setTimeout(() => {
            overlay.classList.add('active');
            spotlight.classList.add('active');
        }, 50);
        
        // 点击按钮时自动关闭引导并跳转
        createBtn.addEventListener('click', function handleCreateClick() {
            skipCreateGuide();
            setTimeout(() => {
                window.location.href = 'create-browser.html';
            }, 300);
        }, { once: true });
        
    }, 500);
}

// 跳过创建窗口引导
function skipCreateGuide() {
    const overlay = document.querySelector('.guide-overlay-focused');
    const spotlight = document.querySelector('.guide-spotlight-ring');
    const bubble = document.querySelector('.guide-bubble');
    const highlightBtn = document.querySelector('.guide-highlight');
    
    if (overlay) {
        overlay.classList.remove('active');
        setTimeout(() => overlay.remove(), 300);
    }
    if (spotlight) {
        spotlight.classList.remove('active');
        setTimeout(() => spotlight.remove(), 300);
    }
    if (bubble) {
        bubble.style.opacity = '0';
        setTimeout(() => bubble.remove(), 300);
    }
    if (highlightBtn) {
        highlightBtn.classList.remove('guide-highlight');
        highlightBtn.style.position = '';
        highlightBtn.style.zIndex = '';
    }
}

// 初始化页面
initializeBrowsers();
renderBrowserList();

// 绑定事件监听器
bindBrowserActions();

// 绑定新建窗口按钮
const createBrowserBtn = document.getElementById('createBrowserBtn');
if (createBrowserBtn) {
    createBrowserBtn.addEventListener('click', () => {
        window.location.href = 'create-browser.html';
    });
}

// 强制移除任何可能存在的引导卡片
setTimeout(() => {
    const tooltips = document.querySelectorAll('.guide-tooltip');
    tooltips.forEach(tooltip => tooltip.remove());
}, 100);

// 显示新手引导遮罩（聚焦播放按钮）- 不显示卡片
const hasTrialWindow = browsers.some(b => b.isTrialWindow);
if (hasTrialWindow) {
    showTrialGuide();
}

console.log('控制台页面已加载');

