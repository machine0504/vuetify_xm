<template>
    <div class="chat-container">
      <!-- 主聊天区域 -->
      <div class="main-content">
      <!-- 消息列表 -->
      <div class="messages">
        <div 
          v-for="(message, index) in messages" 
          :key="index"
          class="message-wrap"
        >
          <!-- AI消息 -->
          <div v-if="message.type === 'ai'" class="ai-message-wrap" :id="'ai-msg-' + index" :data-msg-id="message.id">
            <img src="../../assets/logo.png" class="ai-avatar" alt="AI助手">
            <div class="message-content-wrap">
              <div class="message-bubble ai" :style="{maxWidth: $bit.deviceType==='Mobile'?'300px':'600px'}">
                <div  class="markdown-content" v-html="message.content"></div>
              </div>
            </div>
          </div>
  
          <!-- 用户消息 -->
          <div v-else class="user-message-wrap">
            <div class="message-content-wrap">
              <div class="message-bubble user" :style="{maxWidth: $bit.deviceType==='Mobile'?'300px':'600px'}">
                <div class="message-content">{{ message.content }}</div>
              </div>
            </div>
            <img src="../../assets/avtar.png" class="user-avatar" alt="用户">
          </div>
        </div>
      </div>
      </div>
      <div class="bottom-button" @click="login">继续对话</div>
    </div>
  </template>
  
  <script>
 
 import axios from "axios";
  export default {
    data() {
      return {
        currentConversationId:1,
        showBatchActions: false,
        showHistory: false,
        historyList: [
          { 
            time: "2023-08-20 14:30",
            preview: "如何学习Vue3的最佳实践？...",
            fullContent: "..." 
          },
          {
            time: "2023-08-19 09:15", 
            preview: "推荐几个前端开发工具...",
            fullContent: "..."
          }
        ],
        messages: [],
        inputMessage: '',
        showCopyMenu: -1,
        hoverIndex: -1,
        longPressTimer: null,
        isPC: !('ontouchstart' in window),
        selectedMessages: [],
        showShare: false,
        currentShareContent: '',
        viewportHeight: window.innerHeight,
        inputStyle: {},
        showMobileMenu: -1,
        lastAIMessageId: null,  // 跟踪最后AI消息ID,
        isResponding: false ,// 根据实际响应状态更新，
        share_code:'',
      }
    },
 
    async created(){
          this.messages=[
          { 
            type: 'ai', 
            content: `**欢迎使用智能助手**\n\n支持以下功能：\n- Markdown格式\n- 代码块显示\n- 链接嵌入\n\`\`\`js\nconsole.log("Hello World!");\n\`\`\``,
          },
          { 
            type: 'user', 
            content: `**欢迎使用智能助手**\n\n支持以下功能：\n- Markdown格式\n- 代码块显示\n- 链接嵌入\n\`\`\`js\nconsole.log("Hello World!");\n\`\`\``,
          },  { 
            type: 'ai', 
            content: `**欢迎使用智能助手**\n\n支持以下功能：\n- Markdown格式\n- 代码块显示\n- 链接嵌入\n\`\`\`js\nconsole.log("Hello World!");\n\`\`\``,
          },
          { 
            type: 'user', 
            content: `**欢迎使用智能助手**\n\n支持以下功能：\n- Markdown格式\n- 代码块显示\n- 链接嵌入\n\`\`\`js\nconsole.log("Hello World!");\n\`\`\``,
          },
        ]
    },
    mounted() {
        let content = '1等于几'
    
      // fetch(`http://yth.bit-service.com:30770/ii-ui/dify/chat?query=${content}&response_mode=streaming&conversation_id=null`,{
      //           method: 'GET',
      //           headers: {
      //             'Content-Type': 'application/json',
      //             'Aittusertoken':'HY5jBoEUoOGOHgAG81AmjE29oFRnF__9wG80X2Hwz22qSAFHTAYOtYBHoop-1KnsW'
      //           }
      //     }).then(res=>{
      //       console.log(res)
      //     })
        this.share_code = this.$route.query.share_code
        axios.post('http://yth.bit-service.com:30770/ii-ui/' + 'dify/share/'+this.share_code, {}).then(res=>{
            res.data.data.data.forEach(e => {
                let qery = {
                    type: 'user', 
                    content:e.query
                }
                let answer = {
                    type: 'ai', 
                    content:e.answer
                }
                this.messages.push(qery)
                this.messages.push(answer)
            });
        })
    },

    watch: {
   
    },
    methods: {
      login(){
        this.$router.replace('/login?share=share')
      },
    }
  }
  </script>
  
  <style scoped>
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap');
  /* 基础样式 */

  
  /* 图标样式 */
  .stop-icon {
    width: 20px;
    height: 20px;
    margin-right: 10px;
    flex-shrink: 0;
  }
  

  
 


  
  /* 加载状态指示 */
  @keyframes ripple {
    0% { box-shadow: 0 0 0 0 rgba(255,255,255,0.4); }
    100% { box-shadow: 0 0 0 12px rgba(255,255,255,0); }
  }
  

  /* 添加高亮动画 */
  @keyframes highlight {
    0% { box-shadow: 0 0 0 0 rgba(99, 102, 241, 0.2); }
    50% { box-shadow: 0 0 0 8px rgba(99, 102, 241, 0); }
  }
  
  .highlight {
    animation: highlight 1s ease;
  }
  /* 新对话按钮 */
  .new-chat-btn {
    position: fixed;
    top: 20px;
    right: 30px;
    background: linear-gradient(135deg, #3b82f6, #6366f1);
    color: white;
    border: none;
    border-radius: 25px;
    padding: 10px 20px;
    display: flex;
    align-items: center;
    gap: 8px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    z-index: 1000;
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  }
  .new-chat-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 12px rgba(59, 130, 246, 0.3);
  }
  
  .new-chat-btn .icon {
    width: 20px;
    height: 20px;
  }
  
  /* 批量操作栏 */
  .batch-toolbar {
    position: sticky;
    top: 0;
    background: rgba(255, 255, 255, 0.98);
    backdrop-filter: blur(8px);
    padding: 12px 24px;
    border-bottom: 1px solid #e2e8f0;
    z-index: 100;
  }
  
  .batch-actions {
    max-width: 800px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    gap: 16px;
  }
  
  .batch-share {
    background: #3b82f6;
    color: white;
    border: none;
    border-radius: 20px;
    padding: 8px 16px;
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
  }
  
  .batch-share .icon {
    width: 18px;
    height: 18px;
  }
  
  .close-batch {
    margin-left: auto;
    background: none;
    border: none;
    color: #64748b;
    font-size: 20px;
  }
  
  /* 历史项优化 */
  .history-item {
    padding: 12px;
    margin-bottom: 8px;
    background: white;
    border-radius: 12px;
    cursor: pointer;
    transition: all 0.2s ease;
  }
  .history-item:hover {
    background: #f8fafc;
    transform: translateX(4px);
  }
  .chat-title {
    font-weight: 500;
    color: #1e293b;
    margin-bottom: 4px;
  }
  .chat-meta {
    display: flex;
    justify-content: space-between;
    font-size: 12px;
    color: #64748b;
  }
  /* .history-item::after {
    content: "›";
    position: absolute;
    right: 15px;
    top: 50%;
    transform: translateY(-50%);
    color: #999;
  } */
   /* 选择复选框 */
  .select-checkbox {
    margin-right: 12px;
  }
  /* 主内容区域 */
  .main-content {
    flex: 1;
    display: flex;
    flex-direction: column;
  
    max-width: 800px;
  
  }
  /* 头像样式 */
  .ai-avatar, .user-avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    flex-shrink: 0;
    object-fit: cover;
    border: 2px solid rgba(255, 255, 255, 0.9);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }
  
  /* 消息布局优化 */
  .ai-message-wrap {
    display: flex;
    gap: 12px;
    margin: 20px 0;
    max-width: 65%;
    margin-right: auto;
  }
  
  .user-message-wrap {
    display: flex;
    gap: 12px;
    margin: 20px 0;
    max-width: 65%;
    margin-left: auto;
    flex-direction: row-reverse;
  }
  
  /* 消息气泡样式优化 */
  .message-bubble {
    min-width: 225px;  
    padding: 0.8rem 0.9rem;
    border-radius: 0.8rem;
    line-height: 1.7;
    font-family: 'Inter', system-ui;
    position: relative;
    box-shadow: 0 3px 12px rgba(0, 0, 0, 0.08);
    transition: transform 0.2s ease;
  }
  /* 交互动效优化 */
  .message-bubble:hover {
    transform: translateY(-2px);
  }
  .ai {
    background: 
      linear-gradient(145deg, #ffffff 0%, #f8fafc 100%);
    border: 1px solid rgba(224, 231, 255, 0.6);
    color: #1e293b;
    border-radius: 0.4rem 1.5rem 1.5rem 1.5rem;
    box-shadow:
      0 4px 6px rgba(0, 0, 0, 0.03),
      0 1px 2px rgba(0, 0, 0, 0.02);
  }
  
  .user{
    background: linear-gradient(135deg, #6366f1 0%, #3b82f6 100%);
    color: white;
    border-radius: 1.5rem 0.4rem 1.5rem 1.5rem;
    box-shadow: 
      0 4px 6px rgba(59, 130, 246, 0.15),
      0 2px 4px rgba(59, 130, 246, 0.1);
  }
  /* AI消息装饰元素 */
  .ai::before {
    content: "";
    position: absolute;
    left: -8px;
    top: 12px;
    width: 16px;
    height: 16px;
    background: inherit;
    border-left: 1px solid rgba(224, 231, 255, 0.6);
    border-bottom: 1px solid rgba(224, 231, 255, 0.6);
    clip-path: polygon(0 0, 100% 0, 0 100%);
    transform: rotate(-45deg);
  }
  /* 移动端上下文菜单 */
  .mobile-context-menu {
    position: absolute;
    bottom: -3rem;
    right: 0;
    background: white;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    display: flex;
    z-index: 100;
  }
  
  .mobile-context-menu button {
    padding: 0.8rem 1.2rem;
    font-size: 14px;
    color: #3b82f6;
    background: none;
    border: none;
  }
  
  /* 操作按钮样式 */
  .action-buttons {
    display: flex;
    gap: 12px;
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1px solid rgba(0, 0, 0, 0.08);
  }
  .user .action-buttons {
    border-color: rgba(255, 255, 255, 0.15);
    display: flex;
    gap: 12px;
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1px solid rgba(0, 0, 0, 0.08);
  }
  
  .action-btn {
    display: flex;
    align-items: center;
    gap: 6px;
    background: none;
    border: none;
    padding: 6px 12px;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s ease;
  }
  
  .ai .action-btn {
    background: rgba(241, 245, 249, 0.8);
    color: #475569;
  }
  
  .user .action-btn {
    background: rgba(255, 255, 255, 0.15);
    backdrop-filter: blur(4px);
    color: rgba(255, 255, 255, 0.9);
  }
  
  .action-btn:hover {
    transform: translateY(-1px);
  }
  
  .ai .action-btn:hover {
    background: rgba(241, 245, 249, 0.9);
  }
  
  .user .action-btn:hover {
    background: rgba(255, 255, 255, 0.25);
  }
  
  .btn-text {
    font-size: 13px;
    font-weight: 500;
  }
  
  .icon {
    width: 16px;
    height: 16px;
  }
  
  /* 文字优化 */
  .markdown-content {
    font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
    font-size: 15px;
    line-height: 1.7;
    color: #334155;
    letter-spacing: 0.02em;
  }
  
  .user .message-content {
    color: rgba(255, 255, 255, 0.95);
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
    word-wrap: break-word;
  }
  /* Markdown样式 */
  .markdown-content {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
    line-height: 1.6;
    overflow-wrap: break-word;
  }
  
  .markdown-content table {
    border-collapse: collapse;
    margin: 1em 0;
    width: 100%;
  }
  
  .markdown-content th,
  .markdown-content td {
    border: 1px solid #dfe2e5;
    padding: 0.6em 1em;
  }
  
  .markdown-content tr:nth-child(2n) {
    background-color: #f6f8fa;
  }
  @media (max-width: 768px) {
    .message-bubble {
      border-radius: 1.2rem;
      padding: 1rem;
    }
    .user .message-bubble::after,
    .ai .message-bubble::before {
      display: none;
    }
    .chat-container {
      position: relative;
      overflow: hidden;
   
    }
    .new-chat-btn {
      right: 15px;
      padding: 10px;
      border-radius: 50%;
    }
    
    .new-chat-btn span {
      display: none;
    }
    .markdown-content table {
      display: block;
      overflow-x: auto;
    }
  }
  
  .markdown-content h1, 
  .markdown-content h2, 
  .markdown-content h3 {
    margin: 1em 0 0.5em;
    font-weight: 600;
  }
  
  .markdown-content h1 { 
    font-size: 1.6em; 
    border-bottom: 1px solid #eee; 
    padding-bottom: 0.3em;
  }
  
  .markdown-content h2 { font-size: 1.4em; }
  .markdown-content h3 { font-size: 1.2em; }
  
  .markdown-content p {
    margin: 0.8em 0;
  }
  
  .markdown-content ul,
  .markdown-content ol {
    padding-left: 2em;
    margin: 0.8em 0;
  }
  
  .markdown-content li {
    margin: 0.4em 0;
  }
  
  .markdown-content code {
    background-color: rgba(27,31,35,0.05);
    padding: 0.2em 0.4em;
    border-radius: 3px;
    font-family: SFMono-Regular,Consolas,Liberation Mono,Menlo,monospace;
  }
  
  .markdown-content pre {
    background: rgba(241, 245, 249, 0.8);
    border: 1px solid rgba(226, 232, 240, 0.6);
  }
  
  .markdown-content pre code {
    background: none;
    padding: 0;
    font-size: 14px;
  }
  
  .markdown-content a {
    color: #0366d6;
    text-decoration: none;
  }
  
  .markdown-content a:hover {
    text-decoration: underline;
  }
  
  .markdown-content blockquote {
    border-left: 4px solid #dfe2e5;
    color: #6a737d;
    padding: 0 1em;
    margin: 1em 0;
  }
  
  /* 移动端适配 */
  @media (max-width: 768px) {
        .stop-response-container {
      bottom: 100px;
      right: 50%;
      transform: translate(50%, 20px);
    }
  

    .new-chat-btn {
      bottom: 20px;
      right: 20px;
      padding: 12px;
      border-radius: 50%;
    }
    
    .new-chat-btn .icon {
      width: 24px;
      height: 24px;
    }
   
    /* 历史侧边栏滚动容器 */
    .history-sidebar {
      position: fixed;
      top: 0;
      left: 0;
      bottom: 0;
      width: 85%;
      transform: translateX(-100%);
      transition: transform 0.3s ease;
      z-index: 1000;
      background: rgba(255, 255, 255, 0.98);
      box-shadow: 4px 0 12px rgba(0, 0, 0, 0.1);
    }
  
    .history-sidebar.mobile-show {
      transform: translateX(0);
    }
    .history-list {
      height: calc(100vh - 120px);
      overflow-y: auto;
      padding-bottom: 80px;
    }
      /* 主聊天区域滚动容器 */
    .messages {
      padding-right: 0;
      margin-right: 0;
      scroll-padding-bottom: 120px;
    }
    /* 新对话按钮定位 */
    .new-chat-btn.mobile {
      position: fixed;
      bottom: 80px;
      left: 50%;
      transform: translateX(-50%);
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: #3b82f6;
      color: white;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
      z-index: 900;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  
    .input-wrapper {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      z-index: 900;
      background: white;
      padding: 10px;
      box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05);
    }
    .history-toggle {
      position: fixed;
      left: 12px;
      top: 12px;
      z-index: 1001;
      background: rgba(255, 255, 255, 0.9);
      border: none;
      border-radius: 8px;
      padding: 8px;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
    }
  
    .toggle-icon {
      width: 24px;
      height: 24px;
      fill: #3b82f6;
    }
    .markdown-content {
      font-size: 15px;
    }
    .markdown-content pre {
      font-size: 13px;
      padding: 0.8em;
    }
    .markdown-content h1 { font-size: 1.3em; }
    .markdown-content h2 { font-size: 1.2em; }
    .markdown-content h3 { font-size: 1.1em; }
  }
  
  /* 其他样式保持原样... */
  /* 基础样式 */
  * {
      box-sizing: border-box;
      touch-action: manipulation;
  }
  /* 全局隐藏滚动条 */
  .chat-container ::-webkit-scrollbar {
    width: 0 !important;
    height: 0 !important;
    display: none;
  }
  .chat-container {
      /* max-width: 1000px; */
      scrollbar-width: none; /* Firefox */
      -ms-overflow-style: none; /* IE */
      overflow: -moz-scrollbars-none; /* 旧版 Firefox */
      margin: 0 auto;
      padding: 10px;
      min-height: 100vh;
      display: flex;
      justify-content: center;

  }
  /* 历史消息侧边栏 */
  .history-sidebar {
    width: 280px;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(8px);
    border-right: 1px solid rgba(0, 0, 0, 0.08);
    padding: 20px;
    overflow-y: auto;
    transition: transform 0.3s ease;
  }
  
  .history-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    padding-bottom: 15px;
    border-bottom: 1px solid #eee;
  }
  
  .history-header h3 {
    font-size: 16px;
    color: #1a1a1a;
    margin: 0;
  }
  
  .close-history {
    background: none;
    border: none;
    font-size: 24px;
    color: #666;
    cursor: pointer;
    padding: 0 8px;
  }
  
  .history-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  
  .history-item {
    background: white;
    padding: 12px;
    border-radius: 8px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
    cursor: pointer;
    transition: all 0.2s ease;
  }
  
  .history-item:hover {
    transform: translateX(4px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
  
  .item-time {
    font-size: 12px;
    color: #666;
    margin-bottom: 4px;
  }
  
  .item-preview {
    font-size: 14px;
    color: #333;
    line-height: 1.4;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  
  /* 消息列表 */
  .messages {
      /* padding: 10px 0 80px; */
      height: calc(100vh - 10px);
      overflow-y: auto;
      padding-bottom: 20px;
      padding-right: 16px; /* 补偿隐藏的滚动条宽度 */
      margin-right: -16px; /* 抵消padding带来的偏移 */
      scroll-behavior: smooth;
      scroll-padding-bottom: 80px; /* 防止底部遮挡 */
      padding-bottom: 70px;

  }
  
  .message-wrap {
      display: flex;
      flex-direction: column;
      margin: 15px 0;
      position: relative;
      min-height: 40px;
  }
  
  /* AI图标 */
  .ai-icon {
      width: 32px;
      height: 32px;
      position: absolute;
      left: 10px;
      top: 50%;
      transform: translateY(-50%);
  }
  
  /* 消息气泡 */
  .message {
      max-width: 80%;
      padding: 12px 16px;
      border-radius: 18px;
      line-height: 1.4;
      position: relative;
      transition: transform 0.2s;
  }
  
  .message.user {
      background: #dcf8c6;
      margin-left: auto;
      margin-right: 10px;
  }
  
  .message.ai {
      background: #f0f0f0;
      margin-left: 50px;
  }
  
  /* PC端操作按钮 */
  .pc-actions {
      position: absolute;
      right: -70px;
      top: 50%;
      transform: translateY(-50%);
      display: flex;
      gap: 8px;
      opacity: 0;
      transition: opacity 0.3s;
  }
  
  .message.active .pc-actions {
      opacity: 1;
  }
  
  .pc-actions button {
      background: white;
      border: 1px solid #ddd;
      border-radius: 8px;
      padding: 6px;
      cursor: pointer;
  }
  
  .pc-actions button:hover {
      background: #f5f5f5;
  }
  
  .pc-actions svg {
      width: 20px;
      height: 20px;
      display: block;
  }
  
  /* 移动端菜单 */
  .mobile-menu {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      background: white;
      border-radius: 12px 12px 0 0;
      box-shadow: 0 -4px 12px rgba(0,0,0,0.1);
      padding: 15px;
      z-index: 1000;
      display: flex;
      flex-direction: column;
      gap: 10px;
  }
  
  .mobile-menu button {
      padding: 16px;
      font-size: 16px;
      border-radius: 8px;
      background: #f8f9fa;
      border: none;
  }
  
  /* 输入框 */
  .input-wrapper {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      background: white;
      padding: 10px;
      border-top: 1px solid #ddd;
      display: flex;
      gap: 10px;
      z-index: 100;
  }
  
  input {
      flex: 1;
      padding: 12px 18px;
      border: 1px solid #ddd;
      border-radius: 25px;
      font-size: 16px;
      min-height: 44px;
  }
  
  .send-btn {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: #007aff;
      border: none;
      padding: 10px;
  }
  
  .send-btn svg {
      width: 100%;
      height: 100%;
      fill: white;
  }
  
  /* 分享面板 */
  .share-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0,0,0,0.5);
      display: flex;
      align-items: flex-end;
      z-index: 2000;
  }
  
  .share-panel {
      background: white;
      width: 100%;
      padding: 20px;
      border-radius: 16px 16px 0 0;
  }
  
  .share-options {
      display: flex;
      justify-content: center;
      gap: 30px;
      margin: 20px 0;
  }
  
  .share-options button {
      background: none;
      border: none;
      padding: 0;
  }
  
  .share-options img {
      width: 50px;
      height: 50px;
  }
  
  .cancel {
      width: 100%;
      padding: 16px;
      background: #f8f9fa;
      border: none;
      border-radius: 8px;
      margin-top: 15px;
  }
  
  /* PC端样式 */
  @media (min-width: 768px) {
    .history-sidebar {
      width: 280px;
      height: 100vh;
      overflow-y: auto;
    }
  
    .main-content {
   
      height: 100vh;
      display: flex;
      flex-direction: column;
    }
  
    .messages {
      flex: 1;
      overflow-y: auto;
      padding-bottom: 20px;
    }
      /* .main-content {
          margin-left: 280px;
          max-width: calc(100% - 280px);
      } */
      .history-toggle {
          display: none;
      }
      .chat-container {
          margin: auto;
      }
  
      .ai-icon {
          left: -40px;
      }
  
      .message.ai {
          margin-left: 60px;
      }
  
      .pc-toolbar {
          position: sticky;
          top: 0;
          background: rgba(255,255,255,0.9);
          backdrop-filter: blur(5px);
          padding: 12px;
          border-bottom: 1px solid #eee;
          display: flex;
          gap: 20px;
          z-index: 100;
      }
  
      .checkbox {
          position: absolute;
          left: -30px;
          top: 50%;
          transform: translateY(-50%);
      }
  
      .batch-share {
          background: #007aff;
          color: white;
          border: none;
          padding: 8px 16px;
          border-radius: 6px;
          cursor: pointer;
      }
  
      .batch-share:disabled {
          opacity: 0.6;
          cursor: not-allowed;
      }
  
      .share-overlay {
          align-items: center;
          justify-content: center;
      }
  
      .share-panel {
          width: 400px;
          border-radius: 12px;
          padding: 30px;
      }
  }
  .bottom-button{
    height: 44px;
    width: 128px;
    border-radius: 15px;
    background: #06f;
    color: #fff;
    font-size: 15px;
    line-height: 44px;
    text-align: center;
    position: fixed;
    left: calc(50% - 64px);
    bottom: 40px;

  }
  </style>