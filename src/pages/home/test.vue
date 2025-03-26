<template>
  <div class="chat-container">
    <!-- PC端全选工具栏 -->
    <div v-if="isPC && messages.length > 0" class="pc-toolbar">
      <label class="select-all">
        <input 
          type="checkbox" 
          :checked="allSelected" 
          @change="toggleSelectAll"
        >
        全选（{{ selectedMessages.length }}）
      </label>
      <button 
        class="batch-share"
        :disabled="!selectedMessages.length"
        @click="handleBatchShare"
      >
        分享选中内容
      </button>
    </div>

    <!-- 消息列表 -->
    <div class="messages">
      <div 
        v-for="(message, index) in messages" 
        :key="index"
        class="message-wrap"
        @touchstart="handleTouchStart(index)"
        @touchend="handleTouchEnd"
        @touchcancel="handleTouchEnd"
        @mouseenter="hoverIndex = index"
        @mouseleave="hoverIndex = -1"
      >
        <!-- PC端选择框 -->
        <div v-if="isPC" class="checkbox">
          <input 
            type="checkbox" 
            v-model="selectedMessages"
            :value="index"
          >
        </div>

        <!-- AI图标 -->
        <img 
          v-if="message.type === 'ai'"
          src="../../assets/ai-icon.png"
          class="ai-icon"
          alt="AI助手"
        >

        <!-- 消息内容 -->
        <div 
          :class="[
            'message',
            message.type === 'user' ? 'user' : 'ai',
            { 'active': hoverIndex === index }
          ]"
        >
          <!-- Markdown内容 -->
          <div 
            v-if="message.type === 'ai'"
            class="markdown-content"
            v-html="renderMarkdown(message.content)"
          ></div>
          <!-- 用户消息 -->
          <div v-else>
            {{ message.content }}
          </div>

          <!-- PC端操作按钮 -->
          <div v-if="isPC" class="pc-actions">
            <button @click.stop="copyMessage(message.content)">
              <svg viewBox="0 0 24 24"><path d="M19 21H8V7h11m0-2H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2m-3-4H4a2 2 0 0 0-2 2v14h2V3h12V1z"/></svg>
            </button>
            <button @click.stop="showSharePanel(message.content)">
              <svg viewBox="0 0 24 24"><path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z"/></svg>
            </button>
          </div>
        </div>

        <!-- 移动端长按菜单 -->
        <div 
          v-if="!isPC && showCopyMenu === index"
          class="mobile-menu"
        >
          <button @click="copyMessage(message.content)">📋 复制</button>
          <button @click="shareMessage(message.content)">↗️ 分享</button>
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
            <img src="../../assets/ai-icon.png" alt="微信">
          </button>
          <button @click="shareToQQ">
            <img src="../../assets/ai-icon.png" alt="QQ">
          </button>
          <button @click="shareToWeibo">
            <img src="../../assets/ai-icon.png" alt="微博">
          </button>
        </div>
        <button class="cancel" @click="closeSharePanel">取消</button>
      </div>
    </div>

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
</template>

<script>
import { marked } from 'marked';
import DOMPurify from 'dompurify';

export default {
  data() {
    return {
      messages: [
        { 
          type: 'ai', 
          content: `**欢迎使用智能助手**\n\n支持以下功能：\n- Markdown格式\n- 代码块显示\n- 链接嵌入\n\`\`\`js\nconsole.log("Hello World!");\n\`\`\``
        }
      ],
      inputMessage: '',
      showCopyMenu: -1,
      hoverIndex: -1,
      longPressTimer: null,
      isPC: !('ontouchstart' in window),
      selectedMessages: [],
      showShare: false,
      currentShareContent: '',
      viewportHeight: window.innerHeight,
      inputStyle: {}
    }
  },
  computed: {
    allSelected() {
      return this.selectedMessages.length === this.messages.length
    }
  },
  mounted() {
    window.addEventListener('resize', this.handleResize);
    this.handleResize();
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.handleResize);
  },
  methods: {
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
      this.longPressTimer = setTimeout(() => {
        this.showCopyMenu = index;
      }, 500);
    },
    handleTouchEnd() {
      clearTimeout(this.longPressTimer);
    },
    sendMessage() {
      const content = this.inputMessage.trim();
      if(!content) return;

      this.messages.push({
        type: 'user',
        content: content
      });

      setTimeout(() => {
        this.messages.push({
          type: 'ai',
          content: `**已收到您的消息**\n\n我们已记录您的问题：\n> ${content}\n\n请耐心等待回复`
        });
        this.$nextTick(() => {
          window.scrollTo(0, document.body.scrollHeight);
        });
      }, 800);

      this.inputMessage = '';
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
      if(navigator.share) {
        navigator.share({
          title: '聊天内容分享',
          text: content
        }).catch(console.error);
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
/* Markdown样式 */
.markdown-content {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
  line-height: 1.6;
  overflow-wrap: break-word;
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
  background: #f6f8fa;
  padding: 1em;
  border-radius: 6px;
  overflow-x: auto;
  margin: 1em 0;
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

.chat-container {
    max-width: 800px;
    margin: 0 auto;
    padding: 10px;
    min-height: 100vh;
    padding-bottom: 80px;
}

/* 消息列表 */
.messages {
    padding: 10px 0 80px;
}

.message-wrap {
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