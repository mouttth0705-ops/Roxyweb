// 浏览器窗口页面交互逻辑

// 获取URL参数
const urlParams = new URLSearchParams(window.location.search);
const browserId = urlParams.get('id') || '1';
const browserName = urlParams.get('name') || '体验窗口';

// 更新页面标题
document.title = `${browserName} - RoxyBrowser`;

// AI助手消息处理
const aiMessages = document.getElementById('aiMessages');
const aiInput = document.getElementById('aiInput');
const sendBtn = document.getElementById('sendBtn');

// 对话历史
const chatHistory = [];

// 发送消息
async function sendMessage() {
    const message = aiInput.value.trim();
    if (!message) return;

    addMessage(message, 'user');
    aiInput.value = '';
    chatHistory.push({ role: 'user', content: message });

    // 显示加载中
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'ai-message ai-assistant';
    loadingDiv.innerHTML = `<div class="message-avatar"><i class="fas fa-robot"></i></div><div class="message-content"><p>...</p></div>`;
    aiMessages.appendChild(loadingDiv);
    aiMessages.scrollTop = aiMessages.scrollHeight;

    try {
        const res = await fetch('https://api.siliconflow.cn/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer sk-wxnwfldyelnxcdcanjotibnlxaunqlqwipxxvijcjuaintjz'
            },
            body: JSON.stringify({
                model: 'Pro/MiniMaxAI/MiniMax-M2.5',
                messages: [
                    { role: 'system', content: '你是一个浏览器AI助手，帮助用户操作浏览器、填写表单、搜索信息等。' },
                    ...chatHistory
                ]
            })
        });
        const data = await res.json();
        const reply = data.choices[0].message.content;
        chatHistory.push({ role: 'assistant', content: reply });
        loadingDiv.querySelector('p').textContent = reply;
    } catch (e) {
        loadingDiv.querySelector('p').textContent = '请求失败：' + e.message;
    }
    aiMessages.scrollTop = aiMessages.scrollHeight;
}

// 添加消息到聊天
function addMessage(text, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `ai-message ai-${type}`;
    
    if (type === 'user') {
        messageDiv.innerHTML = `
            <div class="message-content" style="background: rgba(102, 126, 234, 0.2);">
                <p>${text}</p>
            </div>
        `;
    } else {
        messageDiv.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                <p>${text}</p>
            </div>
        `;
    }
    
    aiMessages.appendChild(messageDiv);
    aiMessages.scrollTop = aiMessages.scrollHeight;
}

// 发送按钮事件
sendBtn.addEventListener('click', sendMessage);
aiInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});

// 快捷操作按钮
document.querySelectorAll('.quick-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const action = btn.dataset.action;
        let message = '';
        
        switch(action) {
            case 'screenshot':
                message = '请帮我截图当前页面';
                break;
            case 'fill-form':
                message = '请帮我填写表单';
                break;
            case 'search':
                message = '请帮我搜索';
                break;
        }
        
        if (message) {
            aiInput.value = message;
            sendMessage();
        }
    });
});

// 模拟浏览器连接
function initBrowser() {
    const browserContent = document.getElementById('browserContent');
    const loadingScreen = browserContent.querySelector('.loading-screen');
    const urlInput = document.getElementById('urlInput');
    
    // 模拟连接过程
    setTimeout(() => {
        // 创建模拟Instagram页面
        const instagramPage = createInstagramPage();
        browserContent.appendChild(instagramPage);
        
        // 隐藏加载屏幕
        loadingScreen.style.display = 'none';
        
        // 更新地址栏
        urlInput.value = 'https://www.instagram.com';
    }, 2000);
}

// 创建模拟Instagram页面
function createInstagramPage() {
    const container = document.createElement('div');
    container.className = 'instagram-mock';
    container.innerHTML = `
        <style>
            .instagram-mock {
                width: 100%;
                height: 100%;
                background: #fafafa;
                overflow-y: auto;
                font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
            }
            
            .ig-header {
                background: white;
                border-bottom: 1px solid #dbdbdb;
                padding: 8px 20px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                position: sticky;
                top: 0;
                z-index: 100;
            }
            
            .ig-logo {
                font-family: 'Brush Script MT', cursive;
                font-size: 28px;
                font-weight: bold;
            }
            
            .ig-search {
                padding: 6px 16px;
                background: #efefef;
                border: 1px solid #dbdbdb;
                border-radius: 8px;
                width: 250px;
                font-size: 14px;
            }
            
            .ig-nav {
                display: flex;
                gap: 20px;
                font-size: 24px;
            }
            
            .ig-nav i {
                cursor: pointer;
                color: #262626;
            }
            
            .ig-main {
                max-width: 935px;
                margin: 30px auto;
                display: flex;
                gap: 30px;
                padding: 0 20px;
            }
            
            .ig-feed {
                flex: 1;
                max-width: 614px;
            }
            
            .ig-stories {
                background: white;
                border: 1px solid #dbdbdb;
                border-radius: 8px;
                padding: 16px;
                margin-bottom: 24px;
                display: flex;
                gap: 16px;
                overflow-x: auto;
            }
            
            .ig-story {
                text-align: center;
                min-width: 66px;
            }
            
            .ig-story-avatar {
                width: 66px;
                height: 66px;
                border-radius: 50%;
                background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%);
                padding: 2px;
                margin-bottom: 6px;
                cursor: pointer;
            }
            
            .ig-story-avatar-inner {
                width: 100%;
                height: 100%;
                border-radius: 50%;
                background: white;
                display: flex;
                align-items: center;
                justify-content: center;
                overflow: hidden;
            }
            
            .ig-story-name {
                font-size: 12px;
                color: #262626;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
            }
            
            .ig-post {
                background: white;
                border: 1px solid #dbdbdb;
                border-radius: 8px;
                margin-bottom: 24px;
            }
            
            .ig-post-header {
                padding: 14px 16px;
                display: flex;
                align-items: center;
                justify-content: space-between;
            }
            
            .ig-post-user {
                display: flex;
                align-items: center;
                gap: 12px;
            }
            
            .ig-post-avatar {
                width: 32px;
                height: 32px;
                border-radius: 50%;
                background: #ccc;
            }
            
            .ig-post-username {
                font-weight: 600;
                font-size: 14px;
                color: #262626;
            }
            
            .ig-post-image {
                width: 100%;
                aspect-ratio: 1/1;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-size: 24px;
            }
            
            .ig-post-actions {
                padding: 6px 16px;
                display: flex;
                justify-content: space-between;
                font-size: 24px;
            }
            
            .ig-post-actions-left {
                display: flex;
                gap: 16px;
            }
            
            .ig-post-actions i {
                cursor: pointer;
            }
            
            .ig-post-likes {
                padding: 0 16px 8px;
                font-size: 14px;
                font-weight: 600;
            }
            
            .ig-post-caption {
                padding: 0 16px 8px;
                font-size: 14px;
            }
            
            .ig-post-caption .username {
                font-weight: 600;
                margin-right: 6px;
            }
            
            .ig-post-comments {
                padding: 0 16px 8px;
                font-size: 14px;
                color: #8e8e8e;
                cursor: pointer;
            }
            
            .ig-post-time {
                padding: 0 16px 16px;
                font-size: 10px;
                color: #8e8e8e;
                text-transform: uppercase;
            }
            
            .ig-sidebar {
                width: 320px;
                position: sticky;
                top: 84px;
                height: fit-content;
            }
            
            .ig-profile {
                display: flex;
                align-items: center;
                gap: 12px;
                margin-bottom: 24px;
            }
            
            .ig-profile-avatar {
                width: 56px;
                height: 56px;
                border-radius: 50%;
                background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%);
            }
            
            .ig-profile-info {
                flex: 1;
            }
            
            .ig-profile-username {
                font-weight: 600;
                font-size: 14px;
                color: #262626;
            }
            
            .ig-profile-name {
                font-size: 14px;
                color: #8e8e8e;
            }
            
            .ig-suggestions {
                margin-bottom: 24px;
            }
            
            .ig-suggestions-header {
                display: flex;
                justify-content: space-between;
                margin-bottom: 12px;
                font-size: 14px;
            }
            
            .ig-suggestions-title {
                font-weight: 600;
                color: #8e8e8e;
            }
            
            .ig-suggestion {
                display: flex;
                align-items: center;
                gap: 12px;
                margin-bottom: 12px;
            }
            
            .ig-suggestion-avatar {
                width: 32px;
                height: 32px;
                border-radius: 50%;
                background: #dbdbdb;
            }
            
            .ig-suggestion-info {
                flex: 1;
            }
            
            .ig-suggestion-username {
                font-weight: 600;
                font-size: 14px;
                color: #262626;
            }
            
            .ig-suggestion-relation {
                font-size: 12px;
                color: #8e8e8e;
            }
            
            .ig-suggestion-follow {
                color: #0095f6;
                font-size: 12px;
                font-weight: 600;
                cursor: pointer;
            }
            
            .ig-footer {
                padding: 20px 16px;
                font-size: 11px;
                color: #c7c7c7;
            }
        </style>
        
        <!-- Header -->
        <div class="ig-header">
            <div class="ig-logo">Instagram</div>
            <input type="text" class="ig-search" placeholder="搜索">
            <div class="ig-nav">
                <i class="fas fa-home"></i>
                <i class="far fa-paper-plane"></i>
                <i class="far fa-plus-square"></i>
                <i class="far fa-compass"></i>
                <i class="far fa-heart"></i>
            </div>
        </div>
        
        <!-- Main Content -->
        <div class="ig-main">
            <!-- Feed -->
            <div class="ig-feed">
                <!-- Stories -->
                <div class="ig-stories">
                    <div class="ig-story">
                        <div class="ig-story-avatar">
                            <div class="ig-story-avatar-inner">
                                <i class="fas fa-user" style="font-size: 30px; color: #dbdbdb;"></i>
                            </div>
                        </div>
                        <div class="ig-story-name">Your Story</div>
                    </div>
                    <div class="ig-story">
                        <div class="ig-story-avatar">
                            <div class="ig-story-avatar-inner">
                                <i class="fas fa-user" style="font-size: 30px; color: #dbdbdb;"></i>
                            </div>
                        </div>
                        <div class="ig-story-name">user_demo</div>
                    </div>
                    <div class="ig-story">
                        <div class="ig-story-avatar">
                            <div class="ig-story-avatar-inner">
                                <i class="fas fa-user" style="font-size: 30px; color: #dbdbdb;"></i>
                            </div>
                        </div>
                        <div class="ig-story-name">travel_life</div>
                    </div>
                </div>
                
                <!-- Posts -->
                <div class="ig-post">
                    <div class="ig-post-header">
                        <div class="ig-post-user">
                            <div class="ig-post-avatar"></div>
                            <span class="ig-post-username">demo_user</span>
                        </div>
                        <i class="fas fa-ellipsis-h"></i>
                    </div>
                    <div class="ig-post-image">
                        <i class="fas fa-image"></i>
                    </div>
                    <div class="ig-post-actions">
                        <div class="ig-post-actions-left">
                            <i class="far fa-heart"></i>
                            <i class="far fa-comment"></i>
                            <i class="far fa-paper-plane"></i>
                        </div>
                        <i class="far fa-bookmark"></i>
                    </div>
                    <div class="ig-post-likes">1,234 likes</div>
                    <div class="ig-post-caption">
                        <span class="username">demo_user</span>
                        Beautiful sunset 🌅 #nature #photography
                    </div>
                    <div class="ig-post-comments">View all 23 comments</div>
                    <div class="ig-post-time">2 hours ago</div>
                </div>
                
                <div class="ig-post">
                    <div class="ig-post-header">
                        <div class="ig-post-user">
                            <div class="ig-post-avatar"></div>
                            <span class="ig-post-username">travel_photos</span>
                        </div>
                        <i class="fas fa-ellipsis-h"></i>
                    </div>
                    <div class="ig-post-image" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);">
                        <i class="fas fa-camera"></i>
                    </div>
                    <div class="ig-post-actions">
                        <div class="ig-post-actions-left">
                            <i class="far fa-heart"></i>
                            <i class="far fa-comment"></i>
                            <i class="far fa-paper-plane"></i>
                        </div>
                        <i class="far fa-bookmark"></i>
                    </div>
                    <div class="ig-post-likes">2,567 likes</div>
                    <div class="ig-post-caption">
                        <span class="username">travel_photos</span>
                        Amazing view from the mountain top! 🏔️
                    </div>
                    <div class="ig-post-comments">View all 45 comments</div>
                    <div class="ig-post-time">5 hours ago</div>
                </div>
            </div>
            
            <!-- Sidebar -->
            <div class="ig-sidebar">
                <div class="ig-profile">
                    <div class="ig-profile-avatar"></div>
                    <div class="ig-profile-info">
                        <div class="ig-profile-username">your_username</div>
                        <div class="ig-profile-name">Your Name</div>
                    </div>
                </div>
                
                <div class="ig-suggestions">
                    <div class="ig-suggestions-header">
                        <span class="ig-suggestions-title">Suggestions For You</span>
                        <span style="font-size: 12px; font-weight: 600; cursor: pointer;">See All</span>
                    </div>
                    
                    <div class="ig-suggestion">
                        <div class="ig-suggestion-avatar"></div>
                        <div class="ig-suggestion-info">
                            <div class="ig-suggestion-username">user123</div>
                            <div class="ig-suggestion-relation">Followed by friend_name</div>
                        </div>
                        <span class="ig-suggestion-follow">Follow</span>
                    </div>
                    
                    <div class="ig-suggestion">
                        <div class="ig-suggestion-avatar"></div>
                        <div class="ig-suggestion-info">
                            <div class="ig-suggestion-username">photographer</div>
                            <div class="ig-suggestion-relation">Followed by 2 others</div>
                        </div>
                        <span class="ig-suggestion-follow">Follow</span>
                    </div>
                    
                    <div class="ig-suggestion">
                        <div class="ig-suggestion-avatar"></div>
                        <div class="ig-suggestion-info">
                            <div class="ig-suggestion-username">traveler_life</div>
                            <div class="ig-suggestion-relation">New to Instagram</div>
                        </div>
                        <span class="ig-suggestion-follow">Follow</span>
                    </div>
                </div>
                
                <div class="ig-footer">
                    © 2026 Instagram from Meta
                </div>
            </div>
        </div>
    `;
    
    return container;
}

// 工具栏按钮事件
document.querySelectorAll('.toolbar-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const title = btn.getAttribute('title');
        if (title === '关闭') {
            if (confirm('确定要关闭浏览器窗口吗？')) {
                window.close();
            }
        } else {
            console.log('工具栏操作:', title);
        }
    });
});

// URL输入框事件
const urlInput = document.getElementById('urlInput');
urlInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const url = urlInput.value;
        console.log('导航到:', url);
        // 这里可以更新iframe的src
        const iframe = document.querySelector('.browser-iframe');
        if (iframe) {
            iframe.src = url;
        }
    }
});

// 初始化
initBrowser();

console.log('浏览器窗口已加载，ID:', browserId, '名称:', browserName);

