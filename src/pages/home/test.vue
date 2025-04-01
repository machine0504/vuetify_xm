<template>
  <div class="chat-container">
    <!-- 新对话按钮 -->
    <button v-if="isPC" class="new-chat-btn" @click="startNewChat">
      <svg viewBox="0 0 24 24" class="icon">
        <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
      </svg>
      {{ isPC ? '新对话' : '' }}
    </button>
    <!-- 移动端新对话按钮 -->
    <button 
    v-if="!isPC" 
    class="new-chat-btn mobile"
    @click="startNewChat"
    >
    <!-- <svg viewBox="0 0 24 24">
        <path fill="currentColor" d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
    </svg> -->
    <v-icon size="24" style="color:#fff">mdi-bookmark-plus</v-icon>
    </button>
    <!-- 移动端历史记录切换按钮 -->
    <button 
      v-if="!isPC" 
      class="history-toggle"
      @click="showHistory = !showHistory"
      :style="{ left: showHistory ? 'calc(80% + 20px)' : '20px' }"
    >
      <svg viewBox="0 0 24 24" class="toggle-icon">
        <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
      </svg>
    </button>
    <!-- 历史消息侧边栏 -->
    <div class="history-sidebar" :class="{ 'mobile-show': showHistory }">
      <div class="history-header">
        <h3>历史会话</h3>
        <button v-if="!isPC" class="close-history" @click="showHistory = false">
          ×
        </button>
      </div>
      <div class="history-list">
        <div 
          v-for="item in historyList"
          :key="item.id"
          class="history-item"
          @click="loadHistory(item)"
        >
          <div class="item-time">{{ item.time }}</div>
          <div class="item-preview">{{ item.preview }}</div>
        </div>
      </div>
    </div>
    <!-- 主聊天区域 -->
    <div class="main-content">
      <!-- PC端全选工具栏 -->
      <div v-if="isPC  && showBatchActions" class="batch-toolbar">
        <div class="batch-actions">
            <label class="select-all">
                <input 
                    type="checkbox" 
                    :checked="allSelected" 
                    @change="toggleSelectAll"
                >
                全选（{{ selectedMessages.length }}）
                </label>
                <button class="batch-share" @click="handleBatchShare">
                    <svg viewBox="0 0 24 24" class="icon">
                    <path fill="currentColor" d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z"/>
                    </svg>
                    分享选中内容
                </button>
                <button class="close-batch" @click="cancelBatchSelection">
                    ×
                </button>
            </div>
        </div>

    <!-- 消息列表 -->
    <div class="messages">
      <div 
        v-for="(message, index) in messages" 
        :key="index"
        class="message-wrap"
        @touchstart="handleTouchStart(index)"
        @touchend="handleTouchEnd"
      >
        <!-- AI消息 -->
        <div v-if="message.type === 'ai'" class="ai-message-wrap" :id="'ai-msg-' + index" :data-msg-id="message.id">
          <img src="../../assets/logo.png" class="ai-avatar" alt="AI助手">
          <div class="message-content-wrap">
            <div class="message-bubble ai" :style="{maxWidth: $bit.deviceType==='Mobile'?'300px':'600px'}">
                <!-- PC端选择框 -->
             <div v-if="isPC" class="select-checkbox">
              <input 
                type="checkbox" 
                v-model="selectedMessages"
                :value="index"
                v-show="showBatchActions"
              >
            </div>
              <div v-if="false" class="markdown-content" v-html="renderMarkdown(message.content)"></div>
                <div v-if="showMobileMenu === index" class="mobile-context-menu">
                    <button @click="handleMobileAction('copy', message.content)">复制</button>
                    <button @click="handleMobileAction('share', message.content)">分享</button>
                </div>
              <!-- PC端操作按钮 -->
              <div v-if="isPC" class="action-buttons">
                <button class="action-btn" @click="copyMessage(message.content)">
                  <span class="btn-text">复制</span>
                  <svg  class="icon" viewBox="0 0 24 24">
                    <path d="M8 4v12h12V4H8zm-2-2h16v16H6V2zm4 14H8V6h2v10zm2 0V6h2v10h-2zm4 0V6h2v10h-2z"/>
                  </svg>
                </button>
                <button class="action-btn" @click="shareMessage(message.content)">
                  <span class="btn-text">分享</span>
                  <svg class="icon" viewBox="0 0 24 24">
                    <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- 用户消息 -->
        <div v-else class="user-message-wrap">
          <div class="message-content-wrap">
            <div class="message-bubble user" :style="{maxWidth: $bit.deviceType==='Mobile'?'300px':'600px'}">
              <div class="message-content">{{ message.content }}</div>
                <div v-if="showMobileMenu === index" class="mobile-context-menu">
                    <button @click="handleMobileAction('copy', message.content)">复制</button>
                    <button @click="handleMobileAction('share', message.content)">分享</button>
                </div>
              <!-- PC端操作按钮 -->
              <div v-if="isPC" class="action-buttons">
                <button class="action-btn" @click="copyMessage(message.content)">
                  <span class="btn-text">复制</span>
                  <svg class="icon" viewBox="0 0 24 24">
                    <path d="M8 4v12h12V4H8zm-2-2h16v16H6V2zm4 14H8V6h2v10zm2 0V6h2v10h-2zm4 0V6h2v10h-2z"/>
                  </svg>
                </button>
                <button class="action-btn" @click="shareMessage(message.content)">
                  <span class="btn-text">分享</span>
                  <svg class="icon" viewBox="0 0 24 24">
                    <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
          <img src="../../assets/avtar.png" class="user-avatar" alt="用户">
        </div>
      </div>
    </div>

    <!-- 分享面板 -->
    <div 
      v-if="showShare"
      class="share-overlay"
      @click.self="closeSharePanel"
    >
      <div class="share-panel">
        <h3>分享到</h3>
        <div class="share-options">
          <button @click="shareToWeChat">
            <img src="../../assets/logo.png" alt="微信">
          </button>
          <button @click="shareToQQ">
            <img src="../../assets/logo.png" alt="QQ">
          </button>
          <button @click="shareToWeibo">
            <img src="../../assets/logo.png" alt="微博">
          </button>
        </div>
        <button class="cancel" @click="closeSharePanel">取消</button>
      </div>
    </div>
    <!-- 在输入框附近添加停止按钮 -->
    <transition name="stop-btn">
        <button 
        v-if="isResponding"
        class="stop-btn"
        @click="stopResponse"
        :class="{ 'mobile': !isPC }"
        >
        <svg class="stop-icon" viewBox="0 0 24 24">
            <path d="M6 6h12v12H6z"/>
        </svg>
        <span v-if="isPC">停止响应</span>
        </button>
    </transition>
    <!-- 输入框 -->
    <div class="input-wrapper">
      <input 
        v-model="inputMessage"
        placeholder="输入消息..."
        @keyup.enter="sendMessage"
        :style="inputStyle"
      >
      <button class="send-btn" @click="sendMessage">
        <svg viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
      </button>
    </div>
    </div>
  </div>
</template>

<script>
// import { marked } from 'marked';
// import DOMPurify from 'dompurify';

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
      isResponding: false // 根据实际响应状态更新
    }
  },
  computed: {
    allSelected() {
      return this.selectedMessages.length === this.messages.length
    }
  },
  async created(){
    //5.获取Dify开场白信息-ii-ui 本地
    // try{
    //    await this.$http.post('/dify/opening',{}).then(res=>{
    //         let aiMessage = {
    //             type: 'ai',
    //             content: res.data
    //         };
    //         this.messages.push(aiMessage)
    //     })
    // }catch(err){
        this.messages=[
        { 
          type: 'ai', 
          content: `**欢迎使用智能助手**\n\n支持以下功能：\n- Markdown格式\n- 代码块显示\n- 链接嵌入\n\`\`\`js\nconsole.log("Hello World!");\n\`\`\``,
          id:this.generateUniqueId()
        }
      ]
    // }
    //3.获取Dify用户对话列表-ii-ui
    // await this.$http.post('/dify/list',{}).then(res=>{
    //     this.historyList=res.data
    // })
  },
  mounted() {
    // marked.setOptions({
    //   breaks: true,
    //   gfm: true
    // });
    window.addEventListener('resize', this.handleResize);
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.handleResize);
  },
  watch: {
    // 监听消息列表变化
    messages: {
      deep: true,
      handler(newVal) {
        this.$nextTick().then(() => {
          if (this.lastAIMessageId) {
            this.scrollToAIMessage(this.lastAIMessageId);
          }
        });
      }
    }
  },
  methods: {
    stopResponse() {
      // 停止逻辑实现
      //2.给Dify下停止响应命令-ii-ui
    //   this.$http.post('/dify/stop',{
    //     task_id:'',
    //     user:''
    //   }).then(res=>{

    //   })
      this.isResponding = false
    },
    // 添加ID生成方法
    generateUniqueId(){
        return Date.now().toString(36) + Math.random().toString(36).substr(2, 5)
    },
     handleMobileAction(action, content) {
      if (action === 'copy') {
        this.copyMessage(content);
      } else {
        this.shareMessage(content);
      }
      this.showMobileMenu = -1; // 操作后隐藏菜单
    },
    startNewChat() {
      if (this.messages.length > 0) {
        this.saveCurrentConversation();
      }
      this.messages = [];
      this.currentConversationId++;
      this.showBatchActions = false;
    },
    saveCurrentConversation() {
        if (this.messages.length > 0) {
            this.historyList.unshift({
            id: this.currentConversationId,
            time: new Date().toLocaleString(),
            preview: this.getConversationPreview(),
            messages: [...this.messages]
      });
        }
    },
    cancelBatchSelection(){
      this.showBatchActions = false;
      this.selectedMessages = [];
    },
    getConversationPreview() {
      const firstUserMessage = this.messages.find(m => m.type === 'user');
      return firstUserMessage ? firstUserMessage.content.substring(0, 30) + '...' : '新对话';
    },
    loadHistory(item) {
      //4.获取Dify会话中全部消息-ii-ui
    //   this.$http.post('/dify/messages',{
    //     query:'',
    //     userName:'',
    //     conversationId:''
    //   }).then(res=>{

    //   })
      this.messages = [
        { type: 'ai', content: item.fullContent }
      ];
      this.showHistory = false;
    },
    toggleBatchActions() {
      this.showBatchActions = !this.showBatchActions;
      if (!this.showBatchActions) {
        this.selectedMessages = [];
      }
    },
    renderMarkdown(content) {
      return DOMPurify.sanitize(marked.parse(content));
    },
    handleResize() {
      this.viewportHeight = window.innerHeight;
      this.adjustInput();
    },
    adjustInput() {
      if(this.isPC) return;
      const keyboardActive = window.innerHeight < this.viewportHeight;
      this.inputStyle = keyboardActive ? {
        position: 'absolute',
        bottom: '60px',
        'z-index': 1000
      } : {};
    },
    handleTouchStart(index) {
      if (!this.isPC) {
        this.longPressTimer = setTimeout(() => {
          this.showMobileMenu = index;
        }, 500);
      }
    },
    handleTouchEnd() {
      clearTimeout(this.longPressTimer);
    },
    async sendMessage() {
      const content = this.inputMessage.trim();
      if(!content) return;
      this.messages.push({
        type: 'user',
        content: content,
        id: this.generateUniqueId() // 添加唯一ID
      });
    // 模拟AI响应
    //1.发送消息给Dify流式调用-ii-ui 本地
    // try{
    //     await this.$http.post('/dify/chat',{
    //         inputs:{},
    //         query:'',
    //         response_mode:'streaming',
    //         conversation_id:''
    //     }).then(res=>{
    //         const aiMessage = {
    //             type: 'ai',
    //             content: res.data,
    //             id: Date.now()
    //         };
    //         this.lastAIMessageId = aiMessage.id;
    //         this.messages.push(aiMessage)
    //     })
    // }catch(err){
        setTimeout(() => {
            const aiResponse = {
            type: 'ai',
            content: `**已收到您的消息**\n\n我们已记录您的问题：\n> ${content}\n\n请耐心等待回复`,
            id: this.generateUniqueId() // 添加唯一ID // 确保唯一ID
            };
            this.lastAIMessageId = aiResponse.id; // 记录最后AI消息ID
            this.messages.push(aiResponse);
            this.addToHistory(aiResponse);
      }, 800);
    // }
      this.inputMessage = '';
    },
    scrollToAIMessage(msgId){
      const targetElement = this.$el.querySelector(`[data-msg-id="${msgId}"]`);
      if (targetElement) {
        const config = {
          behavior: 'smooth',
          block: 'nearest',
          inline: 'start'
        };

        // 移动端优化
        if (!this.isPC) {
          config.block = 'center';
          config.behavior = 'instant';
        }

        targetElement.scrollIntoView(config);
        
        // 添加视觉反馈
        targetElement.classList.add('highlight');
        setTimeout(() => {
          targetElement.classList.remove('highlight');
        }, 1000);
      }
    },
    addToHistory(message) {
      this.historyList.unshift({
        time: new Date().toLocaleString(),
        preview: message.content.substring(0, 30) + '...',
        fullContent: message.content
      });
    },
    toggleSelectAll() {
      this.selectedMessages = this.allSelected ? [] 
        : this.messages.map((_, i) => i);
    },
    handleBatchShare() {
      const contents = this.selectedMessages
        .sort((a, b) => a - b)
        .map(i => `${this.messages[i].type}: ${this.messages[i].content}`)
        .join('\n\n');
      this.shareMessage(contents);
      this.selectedMessages = [];
    },
    copyMessage(content) {
      navigator.clipboard.writeText(content)
        .then(() => alert('复制成功'))
        .catch(() => alert('复制失败'));
      this.showCopyMenu = -1;
    },
    shareMessage(content) {
        if (this.isPC) {
            console.log(234,content)
            //6.生成分享链接-ii-ui
            // this.$http.post('/dify/share/create',{
            //     conversation_id:'',
            //     message_ids:[]
            // }).then(res=>{

            // })
            this.toggleBatchActions();
        } else {
            this.currentShareContent = content;
            this.showShare = true;
        }
    },
    closeSharePanel() {
      this.showShare = false;
      this.currentShareContent = '';
    },
    shareToWeChat() {
      console.log('分享到微信:', this.currentShareContent);
      this.closeSharePanel();
    },
    shareToQQ() {
      console.log('分享到QQ:', this.currentShareContent);
      this.closeSharePanel();
    },
    shareToWeibo() {
      console.log('分享到微博:', this.currentShareContent);
      this.closeSharePanel();
    }
  }
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap');
/* 基础样式 */
.stop-btn {
  position: fixed;
  bottom: 100px;
  right: 30px;
  display: inline-flex;
  align-items: center;
  padding: 12px 24px;
  border: none;
  border-radius: 28px;
  background: linear-gradient(135deg, #ff4757 0%, #ff6b6b 100%);
  color: white;
  font: 500 15px 'Inter', sans-serif;
  cursor: pointer;
  box-shadow: 0 6px 12px rgba(255, 71, 87, 0.25);
  z-index: 1000;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* 图标样式 */
.stop-icon {
  width: 20px;
  height: 20px;
  margin-right: 10px;
  flex-shrink: 0;
}

/* 移动端样式 */
.stop-btn.mobile {
  bottom: 100px;
  right: 50%;
  transform: translateX(50%);
  padding: 14px;
  border-radius: 50%;
  box-shadow: 0 4px 15px rgba(255, 71, 87, 0.3);
}

.stop-btn.mobile span {
  display: none;
}
/* 动画效果 */
.stop-btn-enter-active,
.stop-btn-leave-active {
  transition: all 0.3s ease;
}

.stop-btn-enter-from,
.stop-btn-leave-to {
  opacity: 0;
  transform: translateY(20px);
}

.stop-btn-enter-to,
.stop-btn-leave-from {
  opacity: 1;
  transform: translateY(0);
}
/* 悬停效果 */
@media (hover: hover) {
  .stop-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 16px rgba(255, 71, 87, 0.35);
  }
  
  .stop-btn.mobile:hover {
    transform: translate(50%, -2px);
  }
}

/* 点击动效 */
.stop-btn:active {
  transform: scale(0.95);
}

.stop-btn.mobile:active {
  transform: translate(50%, 0) scale(0.95);
}

/* 加载状态指示 */
@keyframes ripple {
  0% { box-shadow: 0 0 0 0 rgba(255,255,255,0.4); }
  100% { box-shadow: 0 0 0 12px rgba(255,255,255,0); }
}

.stop-btn::after {
  content: '';
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: inherit;
  animation: ripple 1.5s infinite;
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
  padding: 20px;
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

  .stop-btn {
    padding: 14px;
    border-radius: 50%;
    box-shadow: 0 4px 12px rgba(255, 71, 87, 0.3);
  }

  .stop-icon {
    margin-right: 0;
  }

  /* 隐藏文字 */
  .stop-btn span {
    display: none;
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
  .main-content {
    padding: 30px 15px 15px 15px;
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
    padding-bottom: 80px;
    display: flex;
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
    height: calc(100vh - 160px);
    overflow-y: auto;
    padding-bottom: 20px;
    padding-right: 16px; /* 补偿隐藏的滚动条宽度 */
    margin-right: -16px; /* 抵消padding带来的偏移 */
    scroll-behavior: smooth;
    scroll-padding-bottom: 80px; /* 防止底部遮挡 */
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
    margin-left: 80px;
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
        padding: 20px 40px;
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
</style>