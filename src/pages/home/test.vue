<template>
  <div class="chat-container">
    <!-- PC端新对话按钮 -->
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
          <div class="item-time">{{ timestampToDateTime(item.created_at) }}</div>
          <div class="item-preview">{{ item.name }}</div>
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
                <!-- 新增分享操作组 -->
                <div class="share-actions">
                    <button 
                    class="share-btn"
                    @click="copySelectedLink"
                    title="复制分享链接"
                    >
                    <svg class="icon" viewBox="0 0 24 24">
                        <path d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/>
                    </svg>
                    <span>复制链接</span>
                    </button>

                    <button
                    class="share-btn"
                    @click="generatePoster"
                    title="生成分享图片"
                    >
                    <svg class="icon" viewBox="0 0 24 24">
                        <path d="M8 17l4 4 4-4m-4-5v9m-6-13h12a2 2 0 012 2v10a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2"/>
                    </svg>
                    <span>图片分享</span>
                    </button>

                    <button class="close-batch" @click="cancelBatchSelection">
                    ×
                    </button>
                </div>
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
        :data-zgxh="message.zgxh"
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
                v-show="showBatchActions && !isOpeningMessage(message) && message.zgxh"
              >
            </div>
              <!-- 加载状态 -->
              <template v-if="message.loading" >
                <div class="ai-loading">
                  <div class="loading-spinner">
                    <div class="spinner-inner"></div>
                  </div>
                  <div class="loading-text">正在思考中...</div>
                </div>
              </template>
              <template v-else>
                  <div class="markdown-content" v-html="renderMarkdown(message.content)"></div>
                  <!-- 图表容器 -->
                  <!-- <div 
                    v-if="message.chartData"
                    class="chart-container"
                    :ref="el => setChartRef(el, message.id)"
                    style="height: 300px; margin: 20px 0;"
                  ></div> -->
                  <!-- 功能建议列表 -->
                <div class="feature-suggestions" v-if="isOpeningMessage(message) && openingFeatures.length">
                    <div 
                        v-for="(feature, index) in openingFeatures"
                        :key="index"
                        class="feature-item"
                        @click.stop="handleFeatureClick(feature)"
                    >
                        <span class="feature-icon">▷</span>
                        {{ feature }}
                    </div>
                </div>
                <!-- 示例代码区块 -->
                <div class="code-example" v-if="isOpeningMessage(message) && openingExample">
                    <pre><code>{{ openingExample }}</code></pre>
                </div>
                <div v-if="showMobileMenu === index && !message.error" class="mobile-context-menu">
                    <button @click="handleMobileAction('copy', message.content)">复制</button>
                    <button @click="handleMobileAction('share', message.zgxh)">分享</button>
                </div>
              <!-- PC端操作按钮 -->
              <div v-if="isPC && !isOpeningMessage(message) && !message.error" class="action-buttons">
                <button class="action-btn" @click="copyMessage(message.content)">
                  <span class="btn-text">复制</span>
                  <svg  class="icon" viewBox="0 0 24 24">
                    <path d="M8 4v12h12V4H8zm-2-2h16v16H6V2zm4 14H8V6h2v10zm2 0V6h2v10h-2zm4 0V6h2v10h-2z"/>
                  </svg>
                </button>
                <button class="action-btn" @click="shareMessage(message.zgxh)">
                  <span class="btn-text">分享</span>
                  <svg class="icon" viewBox="0 0 24 24">
                    <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z"/>
                  </svg>
                </button>
              </div>
              </template>
            </div>
          </div>
        </div>

        <!-- 用户消息 -->
        <div v-else class="user-message-wrap">
          <div class="message-content-wrap">
            <div class="message-bubble user" :style="{maxWidth: $bit.deviceType==='Mobile'?'300px':'600px'}">
            <!-- PC端选择框 -->
             <div v-if="isPC" class="select-checkbox">
              <input 
                type="checkbox" 
                v-model="selectedMessages"
                :value="index"
                v-show="showBatchActions&&message.zgxh"
              >
            </div>
              <div class="message-content">{{ message.content }}</div>
                <div v-if="showMobileMenu === index && !message.error" class="mobile-context-menu">
                    <button @click="handleMobileAction('copy', message.content)">复制</button>
                    <button @click="handleMobileAction('share', message.zgxh)">分享</button>
                </div>
              <!-- PC端操作按钮 -->
              <div v-if="isPC" class="action-buttons">
                <button class="action-btn" @click="copyMessage(message.content)">
                  <span class="btn-text">复制</span>
                  <svg class="icon" viewBox="0 0 24 24">
                    <path d="M8 4v12h12V4H8zm-2-2h16v16H6V2zm4 14H8V6h2v10zm2 0V6h2v10h-2zm4 0V6h2v10h-2z"/>
                  </svg>
                </button>
                <button class="action-btn" @click="shareMessage(message.zgxh)">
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
        <!-- 超时提升 -->
        <div v-if="message.error" class="message-error">
          {{ message.content }}
          <span v-if="message.content.includes('超时')" 
                class="timeout-retry"
                @click="retryMessage(message)">
            重新发送
          </span>
        </div>
      </div>
    </div>
    <!-- 优化后的海报预览弹窗 -->
    <div v-if="posterImage" class="poster-preview-overlay" @click.self="posterImage = ''" @keyup.esc="posterImage = ''">
      <div class="poster-preview-container">
        <div class="poster-header">
          <h3>对话分享</h3>
          <div class="header-meta">
            <span class="ai-mark">AI生成内容</span>
            <span class="time">{{ new Date().toLocaleDateString() }}</span>
          </div>
        </div>
        
        <div class="poster-content-wrapper">
          <!-- 新增对话气泡展示区 -->
        <div class="dialogue-container">
          <div v-for="(item, index) in hbPreview" :key="index">
            <!-- 成对的问题+答案 -->
            <template>
              <div class="dialogue-bubble user"  v-if="item.type === 'user'">
                {{ item.content | truncate(60) }}
              </div>
              <div 
                v-else
                class="dialogue-bubble ai"
              >
                {{ item.content | truncate(60) }}
              </div>
            </template>
          </div>
        </div>

          <!-- 优化后的二维码区域 -->
          <div class="qrcode-section" v-if="false">
            <div class="qrcode-card">
              <div class="qrcode-wrapper">
                <img :src="qrDataURL" alt="二维码" class="qrcode-img">
                <div class="qrcode-decoration"></div>
              </div>
              <p class="qrcode-tip">
                <svg class="icon" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
                扫码查看完整对话记录
              </p>
            </div>
          </div>
        </div>

        <!-- 底部操作按钮 -->
        <div class="poster-actions">
          <button @click="downloadPoster" class="action-btn download">
            <svg viewBox="0 0 24 24" class="animate-bounce"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>
            下载图片
          </button>
          <button @click="copyPosterImage" class="action-btn copy copy-btn" :disabled="isCopying || !posterImage">
            <svg viewBox="0 0 24 24" class="animate-pulse"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg>
              <span v-if="isCopying">复制中...</span>
              <span v-else>复制图片</span>
          </button>
        </div>
      </div>
    </div>
    <!-- 添加隐藏的二维码容器 -->
    <div ref="posterContainer" style="position:fixed;left:-9999px">
        <div ref="posterTemplate" class="poster-template"></div>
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
import { marked } from 'marked';
import DOMPurify from 'dompurify';
import html2canvas from 'html2canvas'
import QRCode from "qrcodejs2";
// import echarts from 'echarts'



export default {
  data() {
    return {
      showBatchActions: false,
      showHistory: false,
      historyList: [],
      messages: [],
      inputMessage: '',
      showCopyMenu: -1,
      longPressTimer: null,
      isPC: !('ontouchstart' in window),
      selectedMessages: [],
      viewportHeight: window.innerHeight,
      inputStyle: {},
      showMobileMenu: -1,
      lastAIMessageId: null,  // 跟踪最后AI消息ID,
      isResponding: false, // 根据实际响应状态更新,
      posterImage:'',
      openingFeatures: [],
      openingExample: '',
      openingMessageId: null, // 新增开场消息ID标识
      task_id:'',
      conversation_id:'',
      abortController: null, // 新增中止控制器,
      streamingMessages: new Map(), // 用于跟踪流式消息状态
      chartRefs: {}, // 新增 chartRefs 存储 DOM 引用
      //
      currentAIMsgId:'',
      currentUserMsgId :'',
      qrDataURL:'',
      touchMoved:false,
      //
      hbPreview:null,
      activeRequests: new Map(), // 追踪进行中的请求
      timeoutId: null,
      isClipboardSupported: false,
      copyRetryCount: 0,
      isCopying: false // 新增复制状态
    }
  },
  computed: {
    allSelected() {
      return this.selectedMessages.length === this.selectableMessages.length
    },
    selectableMessages() {
      return this.messages
        .map((msg, index) => ({
          index,
          selectable: !this.isOpeningMessage(msg) && msg.zgxh&& !msg.error
        }))
        .filter(m => m.selectable)
        .map(m => m.index)
    },
    sortedSelectedMessages() {
      return [...this.selectedMessages]
        .sort((a, b) => a - b)
        .filter(index => 
          this.isValidMessage(index) && 
          this.messages[index].type === 'user'
        );
    },

    orphanAIMessages() {
      const pairedAI = new Set();
      this.sortedSelectedMessages.forEach(userIndex => {
        const aiIndex = this.findAIResponse(userIndex);
        if (this.isValidMessage(aiIndex)) pairedAI.add(aiIndex);
      });
      
      return [...this.selectedMessages]
        .filter(index => 
          this.isValidMessage(index) &&
          this.messages[index].type === 'ai' && 
          !pairedAI.has(index)
        );
    },
      timelineMessages() {
    const result = []
    const processed = new Set()
    
    // 按时间排序所有选中消息
    const timeSorted = [...this.selectedMessages]
      .sort((a, b) => this.messages[a].timestamp - this.messages[b].timestamp)

    // 构建消息时间线
    timeSorted.forEach(index => {
      if (processed.has(index)) return
      
      const msg = this.messages[index]
      if (!msg.zgxh) {
        result.push({ type: 'single', index })
        processed.add(index)
        return
      }

      // 寻找关联消息对
      const pair = {}
      if (msg.type === 'user') {
        pair.question = index
        pair.answer = this.messages.findIndex(m => 
          m.zgxh === msg.zgxh && 
          m.type === 'ai' && 
          this.selectedMessages.includes(this.messages.indexOf(m))
        )
      } else {
        pair.answer = index
        pair.question = this.messages.findIndex(m => 
          m.zgxh === msg.zgxh && 
          m.type === 'user' && 
          this.selectedMessages.includes(this.messages.indexOf(m))
        )
      }

      // 验证配对有效性
      if (pair.question > -1 && pair.answer > -1) {
        result.push({
          type: 'pair',
          question: pair.question,
          answer: pair.answer
        })
        processed.add(pair.question)
        processed.add(pair.answer)
      } else {
        result.push({ type: 'single', index })
        processed.add(index)
      }
    })

    // 最终过滤处理
    return result.filter(item => {
      if (item.type === 'pair') {
        return this.isValidMessage(item.question) && 
              (item.answer === null || this.isValidMessage(item.answer))
      }
      return this.isValidMessage(item.index)
    })
  },
    pairedMessages() {
      const pairs = [];
      const processed = new Set();
      
      // 按时间排序选中消息
      const sorted = [...this.selectedMessages].sort((a, b) => a - b);
      
      sorted.forEach(index => {
        if (processed.has(index)) return;
        
        const msg = this.messages[index];
        if (!msg.zgxh) return;

        // 查找关联消息
        const pair = {
          questionIndex: -1,
          answerIndex: -1
        };

        if (msg.type === 'user') {
          pair.questionIndex = index;
          pair.answerIndex = this.messages.findIndex(m => 
            m.zgxh === msg.zgxh && m.type === 'ai'
          );
        } else {
          pair.answerIndex = index;
          pair.questionIndex = this.messages.findIndex(m => 
            m.zgxh === msg.zgxh && m.type === 'user'
          );
        }

        // 验证索引有效性
        if (pair.questionIndex > -1) processed.add(pair.questionIndex);
        if (pair.answerIndex > -1) processed.add(pair.answerIndex);
        
        pairs.push(pair);
      });

      return pairs.sort((a, b) => {
        const aTime = Math.max(
          a.questionIndex > -1 ? this.messages[a.questionIndex].timestamp : 0,
          a.answerIndex > -1 ? this.messages[a.answerIndex].timestamp : 0
        );
        const bTime = Math.max(
          b.questionIndex > -1 ? this.messages[b.questionIndex].timestamp : 0,
          b.answerIndex > -1 ? this.messages[b.answerIndex].timestamp : 0
        );
        return aTime - bTime;
      });
    },
    standaloneMessages() {
      const processed = new Set();
      this.pairedMessages.forEach(pair => {
        if (pair.questionIndex > -1) processed.add(pair.questionIndex);
        if (pair.answerIndex > -1) processed.add(pair.answerIndex);
      });
      
      return [...this.selectedMessages]
        .filter(index => !processed.has(index))
        .sort((a, b) => a - b);
    }
  },
  async created(){
    await this.fetchOpeningData();
    this.scrollToInitialMessage();
  },
  mounted() {
    window.addEventListener('resize', this.handleResize);
    this.checkClipboardSupport();
    // 在mounted中添加
    window.debugRequests = () => {
      console.log('Active Requests:', this.activeRequests);
      this.activeRequests.forEach((v, k) => {
        console.log(`Request ${k.description}:`, 
          `TimeoutID: ${v.timeoutId}`,
          `Aborted: ${v.controller.signal.aborted}`
        );
      });
    }
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.handleResize);
  // Object.keys(this.chartRefs).forEach(this.destroyChart);
    this.activeRequests.forEach(({ controller, timeoutId }) => {
      controller.abort();
      clearTimeout(timeoutId);
    });
    this.activeRequests.clear();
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
  filters: {
    truncate(value, length) {
      value = value || ''; // 新增空值处理
      return value.length > length 
        ? value.slice(0, length) + '...'
        : value;
    }
  },
  methods: {
    isValidMessage(index){
      return (
        Number.isInteger(index) &&
        index >= 0 &&
        index < this.messages.length &&
        this.messages[index]
      );
    },
    // 验证AI响应有效性
    isValidAIResponse(userIndex) {
      const aiIndex = this.findAIResponse(userIndex);
      return this.isValidMessage(aiIndex);
    },

    // 加强版findAIResponse
    findAIResponse(userIndex) {
      if (!this.isValidMessage(userIndex)) return null;
      
      const userMsg = this.messages[userIndex];
      if (!userMsg?.zgxh) return null;

      return this.messages.findIndex(
        msg => msg?.zgxh === userMsg.zgxh && msg?.type === 'ai'
      );
    },
    // 检测剪贴板支持情况
    checkClipboardSupport() {
      this.isClipboardSupported = !!(
        navigator.clipboard &&
        window.ClipboardItem &&
        navigator.clipboard.write
      );
    },
    setChartRef(el, messageId) {
      if (el) {
        this.$set(this.chartRefs, messageId, el)
      }
    },
    renderChart(messageId, data) {
      this.$nextTick(() => {
        // 1. 获取 DOM 元素
        const dom = this.chartRefs[messageId]
        // 2. 检查有效性
        if (!(dom instanceof HTMLElement)) {
          console.error('无效的图表容器', dom)
          return
        }
        // 3. 销毁旧实例
        if (dom._echarts_instance) {
          echarts.getInstanceByDom(dom)?.dispose()
        }
        // 4. 初始化新实例
        const chart = echarts.init(dom);
        // 5. 设置配置项
        const option = {
          color: ['#3b82f6', '#10b981'],
          tooltip: { trigger: 'axis' },
          grid: {
            left: '3%',
            right: '4%',
            bottom: '10%',
            containLabel: true
          },
          xAxis: {
            type: 'category',
            data: data.categories,
            axisLine: { lineStyle: { color: '#e5e7eb' } },
            splitLine: { show: false }
          },
          yAxis: {
            type: 'value',
            axisLine: { show: false },
            splitLine: { lineStyle: { color: '#f3f4f6' } }
          },
          series: [{
            type: 'bar',
            name: '库存面积 (万㎡)',
            data: data.area,
            barWidth: '30%',
            itemStyle: { borderRadius: [4, 4, 0, 0] }
          }, {
            type: 'line',
            name: '库存套数 (套)',
            data: data.count,
            symbol: 'circle',
            symbolSize: 8,
            lineStyle: { width: 3 }
          }]
        };
        chart.setOption(option);
        // 6.添加窗口resize监听
        const resizeHandler = () => chart.resize();
        window.addEventListener('resize', resizeHandler);
        // 7.清理监听器
        this.$once('hook:beforeDestroy', () => {
          window.removeEventListener('resize', resizeHandler);
          chart.dispose();
        });
    });
  },
    //时间戳转年月日时分秒
    timestampToDateTime(timestamp) {
        timestamp=timestamp*1000
        const date = new Date(timestamp);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const seconds = String(date.getSeconds()).padStart(2, '0');
        return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    },
    // 判断是否为开场消息
    isOpeningMessage(message) {
      return message.id === this.openingMessageId;
    },
    scrollToInitialMessage() {
        this.$nextTick(() => {
            const initialMsg = document.querySelector('.ai-message-wrap');
            if (initialMsg) {
            initialMsg.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            initialMsg.classList.add('animate__animated', 'animate__fadeInUp');
            }
        });
    },
    // 处理功能项点击
    handleFeatureClick(feature) {
      this.inputMessage = `${feature} `;
      this.$nextTick(() => {
        document.querySelector('input').focus();
        this.sendMessage()
      });
    },
    // 新增Markdown转纯文本方法
    mdToText(markdown) {
      let output = markdown;

      // 转换标题为文本
      output = output.replace(/^#{1,6}\s+(.*)$/gm, '$1\n');

      // 处理代码块（保留内容）
      output = output.replace(/```[\s\S]*?\n([\s\S]*?)```/g, '$1');

      // 处理表格（转换为对齐文本）
      output = output.replace(/(\|.*\|)\n(\|:?-+:?\|.*)\n((\|.*\|\n)*)/g, (match, header, divider, body) => {
        return header.replace(/\|/g, '') + '\n' + body.replace(/\|/g, '\t');
      });

      // 处理列表（保留层级）
      output = output.replace(/^(\s*)[-*+](\s+)/gm, '$1•$2');

      // 保留换行符但合并多余空行
      output = output.replace(/\n{3,}/g, '\n\n');
      return output
        // 移除标题
        .replace(/#+\s*/g, '')
        // 移除粗体
        .replace(/\*\*(.*?)\*\*/g, '$1')
        // 移除斜体
        .replace(/\*(.*?)\*/g, '$1')
        // 移除代码块
        .replace(/```[\s\S]*?```/g, '')
        // 移除行内代码
        .replace(/`(.*?)`/g, '$1')
        // 移除图片
        .replace(/!\[(.*?)\]\(.*?\)/g, '$1')
        // 移除链接
        .replace(/\[(.*?)\]\(.*?\)/g, '$1')
        // 移除列表符号
        .replace(/(\n\s*[-*+])\s+/g, '\n')
        // 移除引用
        .replace(/(\n\s*>\s*)/g, '\n')
        // 合并多个空行
        .replace(/\n{3,}/g, '\n\n')
        // 移除首尾空格
        .replace(/(\*\*|__)(.*?)\1/g, '$2')
        // 移除其他Markdown语法
        .replace(/(\*|_)(.*?)\1/g, '$2')
        .replace(/~~(.*?)~~/g, '$1')
        .replace(/!\[(.*?)\]\(.*?\)/g, '$1')
        .replace(/\[(.*?)\]\(.*?\)/g, '$1')
        .replace(/`{3,}.*?\n/g, '')
        .trim();
    },
    // 处理接口数据
    async fetchOpeningData() {
      try {
        //5.获取Dify开场白信息-ii-ui
        await this.$http.post('/dify/opening',{}).then(res=>{
            this.openingFeatures = res.suggested_questions || [];
            this.openingExample = res.example || '';
            // 构建Markdown内容
            const mdContent = `## ${res.opening_statement}`;
            const newMsg = {
            type: 'ai',
            content: mdContent,
            id: this.generateUniqueId()
            };
            this.openingMessageId = newMsg.id; // 存储开场消息ID
            this.messages.push(newMsg);
            //3.获取Dify用户对话列表-ii-ui
            this.$http.post('/dify/list',{}).then(res=>{
                this.historyList=res.data||[]
            })
        }); 
      } catch (error) {
        console.error('接口请求失败:', error);
        // 降级处理
        this.messages.push({
          type: 'ai',
          content: '**欢迎使用**\n\n请直接输入您要查询的内容',
          id: this.generateUniqueId()
        });
      }
    },
    async generatePoster() {
      try {
        // 获取有效选中项（防御性编程）
        const selected = Array.isArray(this.selectedMessages) 
          ? [...this.selectedMessages].filter(i => i >= 0 && i < this.messages.length)
          : [];

        // 构建消息关系映射表
        const messageMap = new Map();
        this.messages.forEach((msg, index) => {
          if (msg.zgxh) {
            const key = msg.type === 'user' ? `q_${msg.zgxh}` : `a_${msg.zgxh}`;
            messageMap.set(key, index);
          }
        });

        // 智能排序逻辑
        const finalOrder = selected.reduce((acc, index) => {
          const msg = this.messages[index];
          
          // 如果是AI消息，优先查找对应问题
          if (msg.type === 'ai') {
            const questionIndex = messageMap.get(`q_${msg.zgxh}`);
            if (questionIndex !== undefined && !acc.includes(questionIndex)) {
              acc.push(questionIndex);
            }
          }
          
          // 添加当前消息
          if (!acc.includes(index)) {
            acc.push(index);
          }

          // 如果是用户消息，查找对应回答
          if (msg.type === 'user') {
            const answerIndex = messageMap.get(`a_${msg.zgxh}`);
            if (answerIndex !== undefined && !acc.includes(answerIndex)) {
              acc.push(answerIndex);
            }
          }

          return acc;
        }, []).sort((a, b) => a - b); // 按时间顺序排序

        // --- 生成分享数据 ---
        // 提取有效的 zgxh 参数
        const zgxhs = finalOrder
          .map(index => this.messages[index]?.zgxh)
          .filter(zgxh => {
            if (!zgxh) {
              console.warn('发现无效消息索引:', index);
              return false;
            }
            return true;
          });

        if (zgxhs.length === 0) {
          this.$message.error('所选消息无法生成分享链接');
          return;
        }
        await this.$http.post('/dify/share/create',{
            conversation_id:this.conversation_id,
            zgxhs:zgxhs
        }).then(async res=>{
            const link = `${window.baseConfig.baseUrl.replace('ii-ui','ii/#')}/ai_share_info/?share_code=${res.split('share/')[1]}`

            // 生成二维码
            this.qrDataURL = await this.generateQRCode(link);
            
            // 生成海报内容
            //海报预览结果数据存储
            this.hbPreview=finalOrder.map(index => this.messages[index])
            this.$refs.posterTemplate.innerHTML = this.getPosterHTML(this.qrDataURL,
            finalOrder.map(index => this.messages[index]));
            await this.$nextTick();
            
            // 添加动态样式
            const style = document.createElement('style');
            style.textContent = `
              .poster-template {
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
                color: #333;
              }
              .suggestion {
                animation: fadeIn 0.3s ease;
              }
              @keyframes fadeIn {
                from { opacity: 0; transform: translateY(8px); }
                to { opacity: 1; transform: translateY(0); }
              }
            `;
            this.$refs.posterTemplate.appendChild(style);

            // 生成图片
            const canvas = await html2canvas(this.$refs.posterTemplate, {
              useCORS: true,
              scale: 2,
              allowTaint: true,
              backgroundColor: null
            });
            
            this.posterImage = canvas.toDataURL('image/png');
        })
      } catch (error) {
          console.error('生成海报失败:', error);
          this.$message.error('生成分享图片失败，请稍后重试');
      }
    },
    async generateQRCode(content) {
      return new Promise((resolve) => {
        // 创建临时容器
        const container = document.createElement('div')
        new QRCode(container, {
          text: content,
          width: 160,
          height: 160,
          colorDark: '#3b82f6',
          colorLight: '#F8FAFC',
          correctLevel: QRCode.CorrectLevel.H
        })

        // 等待渲染完成
        setTimeout(() => {
          const canvas = container.querySelector('canvas')
          resolve(canvas.toDataURL('image/png'))
        }, 300)
      })
    },
    getPosterHTML(qrData,sortedMessages) {
      console.log(55155,sortedMessages)
      return `
          <div class="poster-template">
            <!-- 头部 -->
            <div class="header" style="
              padding: 1.5rem;
              background: linear-gradient(135deg, #3b82f6 0%, #6366f1 100%);
              border-radius: 1rem 1rem 0 0;
              text-align: center;
            ">
              <h2 style="
                margin: 0;
                color: white;
                font-size: 1.8rem;
                font-weight: 600;
                text-shadow: 0 2px 4px rgba(0,0,0,0.1);
                position: relative;
                display: inline-block;
                padding: 0 1rem;
              ">
                <span style="
                  content: '';
                  position: absolute;
                  left: 0;
                  bottom: -0.5rem;
                  width: 100%;
                  height: 3px;
                  background: rgba(255,255,255,0.3);
                  border-radius: 2px;
                "></span>
                智能对话分享
              </h2>
              <p style="
                color: rgba(255,255,255,0.9);
                font-size: 0.9rem;
                margin: 0.5rem 0 0;
              ">${new Date().toLocaleDateString()} 生成</p>
            </div>

            <!-- 内容区 -->
            <div class="content" style="
              padding: 2rem;
              background: #f8fafc;
              min-height: 400px;
              position: relative;
            ">
              <!-- 对话气泡 -->
              <div class="dialogue-container" style="
                background: #f8fafc;
                border-radius: 12px;
                padding: 16px;
                margin-bottom: 24px;
              ">
              ${sortedMessages.map(msg => {
                return `
                  <div>
                    <!-- 根据消息类型显示不同内容 -->
                    ${msg.type === 'user' ? 
                      `<div style="display: flex;flex-wrap: nowrap;">
                        <div style="width:20%"></div>
                        <div class="user-bubble" style="
                            background: #3b82f6;
                            color: white;
                            margin: 12px 0;
                            padding: 12px 16px;
                            border-radius: 12px;
                            width: 80%;">${msg.content.length>60?msg.content.slice(0,60)+'...':msg.content}</div>
                      </div>` : 
                      `<div class="ai-bubble" style="
                            background: #f8fafc;
                            border: 1px solid #e5e7eb;
                            margin: 12px 0;
                            padding: 12px 16px;
                            border-radius: 12px;
                            width: 80%;
                      ">${msg.content.length>60?msg.content.slice(0,60)+'...':msg.content}</div>`
                    }
                  </div>
                `;
              }).join('')}
              </div>

              <!-- 二维码区域 -->
              <div style="
                text-align: center;
                margin-top: 3rem;
                padding: 1.5rem;
                background: white;
                border-radius: 1rem;
                box-shadow: 0 4px 12px rgba(0,0,0,0.06);
                display: inline-block;
                position: absolute;
                left: 50%;
                bottom: 2rem;
                transform: translateX(-50%);
              ">
                <div style="
                  padding: 1rem;
                  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
                  border-radius: 0.8rem;
                  display: inline-block;
                ">
                  <img src="${qrData}" 
                    style="
                      width: 140px;
                      height: 140px;
                      padding: 0.5rem;
                      background: white;
                      border-radius: 0.6rem;
                      box-shadow: 0 4px 12px rgba(0,0,0,0.08);
                    ">
                </div>
                <p style="
                  margin: 1rem 0 0;
                  color: #64748b;
                  font-size: 0.9rem;
                  display: flex;
                  align-items: center;
                  gap: 0.5rem;
                  justify-content: center;
                ">
                  <svg style="width:1em;height:1em;fill:#3b82f6" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                  </svg>
                  扫码查看完整对话
                </p>
              </div>
            </div>

            <!-- 底部装饰 -->
            <div style="
              padding: 1rem;
              text-align: center;
              background: #f8fafc;
              border-radius: 0 0 1rem 1rem;
              font-size: 0.8rem;
              color: #64748b;
              border-top: 1px solid #e2e8f0;
            ">
              Generated by xi'an bitservice
            </div>
          </div>
        `;
    },
    preloadResources() {
      return new Promise((resolve) => {
        // 确保所有图片加载完成
        const images = this.$refs.posterTemplate.querySelectorAll('img')
        let loaded = 0
        
        const checkLoad = () => {
          if (++loaded === images.length) resolve()
        }

        images.forEach(img => {
          if (img.complete) checkLoad()
          else img.onload = checkLoad
        })
        
        if (images.length === 0) resolve()
      })
    },
    async copyPosterImage() {
      if (this.isCopying) return;
      try {
        this.isCopying = true;
        if (!this.posterImage) {
          alert('请先生成分享图片');
          return;
        }

        // 现代浏览器方案
        if (navigator.clipboard?.write) {
          try {
            const blob = await fetch(this.posterImage).then(r => r.blob());
            await navigator.clipboard.write([
              new ClipboardItem({ [blob.type]: blob })
            ]);
            alert('图片已复制到剪贴板');
            return;
          } catch (error) {
            console.log('Modern API failed:', error);
          }
        }
        // 传统方案：创建可复制元素
        const tempDiv = document.createElement('div');
        tempDiv.style.position = 'fixed';
        tempDiv.style.left = '-9999px';
        tempDiv.innerHTML = `<img src="${this.posterImage}">`;
        document.body.appendChild(tempDiv);
        // 创建选中范围
        const range = document.createRange();
        range.selectNode(tempDiv);
        window.getSelection().removeAllRanges();
        window.getSelection().addRange(range);
        alert('图片已复制（右键粘贴即可）');
        // 执行复制
        try {
          const successful = document.execCommand('copy');
          if (successful) {
          } else {
            this.showManualCopyDialog();
          }
        } finally {
          document.body.removeChild(tempDiv);
          window.getSelection().removeAllRanges();
        }
      } catch (error) {
        console.error('复制失败:', error);
        alert(`复制失败: ${error.message}`);
      } finally{
          this.isCopying = false;
          this.posterImage = ''; // 无论成功失败都关闭蒙版
          this.showBatchAction=false
      }
    },
    // 获取图片Blob对象
    async fetchImageBlob() {
      try {
        const response = await fetch(this.posterImage);
        if (!response.ok) throw new Error('图片加载失败');
        return await response.blob();
      } catch (error) {
        throw new Error('获取图片数据失败: ' + error.message);
      }
    },
    // 写入剪贴板
    async writeToClipboard(blob) {
      try {
        await navigator.clipboard.write([
          new ClipboardItem({ 'image/png': blob })
        ]);
      } catch (error) {
        // 处理Chrome的安全限制
        if (this.copyRetryCount === 0) {
          this.copyRetryCount++;
          await this.delay(100);
          return this.writeToClipboard(blob);
        }
        throw new Error('剪贴板写入被拒绝: ' + error.message);
      }
    },
    // 显示手动复制对话框
    showManualCopyDialog() {
      const htmlContent = `
        1. 右键点击下方图片
        2. 选择"复制图像"
        <img src="${this.posterImage}" 
            style="max-width: 300px; margin-top: 12px;">
      `
      const newWindow = window.open()
      newWindow.document.write(htmlContent)
      newWindow.document.close()
      
      if (window.confirm('请在新窗口完成复制操作')) {
        newWindow.close()
      }
    },
    // 错误处理
    handleCopyError(error) {
      const errorMap = {
        'NotAllowedError': '请允许剪贴板权限',
        'TypeError': '图片数据异常，请重新生成',
        'default': `复制失败: ${error.message}`
      };

      const msg = errorMap[error.name] || errorMap.default;
      this.$message.error(msg);

      // 自动切换到降级方案
      if (!this.isClipboardSupported) {
        this.showManualCopyDialog();
      }
    },
      // 辅助方法：延迟
    delay(ms) {
      return new Promise(resolve => setTimeout(resolve, ms));
    },
    downloadPoster() {
      const link = document.createElement('a')
      link.download = `对话分享-${Date.now()}.png`
      link.href = dataURL
      link.click()
      this.posterImage = ''; // 关闭蒙版
    },
    copySelectedLink() {
      console.log(this.selectedMessages)
        if (this.selectedMessages.length === 0) {
          this.$message.warning('请先选择要分享的消息');
          return;
        }
        //6.生成分享链接-ii-ui
        const zgxhs = this.selectedMessages.map(index => this.messages[index].zgxh).filter(zgxh => zgxh);
        console.log(5255,zgxhs)
        this.$http.post('/dify/share/create',{
            conversation_id:this.conversation_id,
            zgxhs:zgxhs
        }).then(res=>{
           const link = `${window.baseConfig.baseUrl.replace('ii-ui','ii/#')}/ai_share_info/?share_code=${res.split('share/')[1]}`
           console.log(8855,link)
          //  navigator.clipboard.writeText(link).then(() => alert('复制成功')).catch(() => alert('复制失败'));
          // 兼容性写法
          const copyFallback = () => {
            const textarea = document.createElement('textarea');
            textarea.value = link;
            textarea.style.position = 'fixed'; // 避免滚动条跳动
            document.body.appendChild(textarea);
            textarea.select();
            try {
              document.execCommand('copy');
              this.$message.success('链接已复制');
            } catch (err) {
              this.$message.error('复制失败，请手动复制');
            } finally {
              document.body.removeChild(textarea);
            }
          };
          // 优先使用现代API
          if (navigator.clipboard) {
            navigator.clipboard.writeText(link)
              .then(() => this.$message.success('链接已复制'))
              .catch(() => copyFallback()); // 现代API失败时降级
          } else {
            copyFallback();
          }
        })
    },
    stopResponse() {
      // 停止逻辑实现 //流式返回才有效
      //2.给Dify下停止响应命令-ii-ui
      if (!this.abortController) {
        console.warn('AbortController未初始化');
        return;
      }
      try{
        this.abortController.abort();
        // 重置状态
        this.streamingMessages.forEach((_, id) => {
          this.updateMessageState(id, { loading: false, error: true });
        });
        if(this.task_id){
        this.$http.post('/dify/stop',{
          task_id:this.task_id,
          // user:'abc-123'
        }).then(res=>{
          this.updateMessageState(this.lastAIMessageId, { loading: false });
        })
      }else{
        this.$confirm('task_id不存在!',[{
          text:'知道了',
          onPress:()=>{
            this.updateMessageState(this.lastAIMessageId, { loading: false });
          }
        }])
      }
      }catch(e){
        console.error('中止请求失败:', e);
      }finally{
        // 添加状态清理
        this.streamingMessages.clear();
        this.isResponding = false;
        this.abortController = null;
      }
    },
    // 添加ID生成方法
    generateUniqueId(){
        return Date.now().toString(36) + Math.random().toString(36).substr(2, 5)
    },
    handleMobileAction (action, content) {
      if (action === 'copy') {
        this.copyMessage(content);
      } else {
        this.shareMessage(content);
      }
      this.showMobileMenu = -1; // 操作后隐藏菜单
    },
    startNewChat() {
      if (this.conversation_id) {
          this.messages = [];
          this.conversation_id=''
          this.showBatchActions = false;
          this.fetchOpeningData()
      }
    },
    cancelBatchSelection(){
      this.showBatchActions = false;
      // this.selectedMessages = [];
    },
    loadHistory(item) {
      //4.获取Dify会话中全部消息-ii-ui
      this.$http.post('/dify/messages',{
        // query:item.name,
        // userName:'abc-123',
        conversation_id:item.id
      }).then(res=>{
        console.log(8455,res)
        if(res.data&&res.data.length>0){
            // this.messages=[]
            res.data.forEach(v=>{
              if(v.query){
                const content = v.query.trim();
                if(!content) return;
                this.messages.push({
                  type: 'user',
                  content: content,
                  id: this.generateUniqueId(), // 添加唯一ID
                });
                // this.messages.push({ type: 'user', content: v.query ,id:this.generateUniqueId()})
              }
              if(v.answer){
                const aiMessage = {
                  type: 'ai',
                  content: v.answer||'正在思考中,请等待',
                  id: this.generateUniqueId(), // 添加唯一ID // 确保唯一ID
                  timestamp: Date.now(),
                  loading: false,  // 新增加载状态
                  error: false
                };
                this.messages.push(aiMessage);
                this.lastAIMessageId = aiMessage.id;
              }
            })
        }
        this.showHistory = false;
      })
    },
    toggleBatchActions(zgxh,obj) {
      this.showBatchActions = !this.showBatchActions;
      if (!this.showBatchActions) {
        if(obj){
          this.selectedMessages = []
          this.selectedMessages.push(obj.zgxh)
        }else{
          this.selectedMessages = [];
        }
       
      }
    },
    renderMarkdown(content) {
      return DOMPurify.sanitize(marked.parse(content,{
        breaks: true,
        gfm: true
      }));
    },
    handleResize() {
      this.viewportHeight = window.innerHeight;
      this.adjustInput();
    },
    adjustInput() {
      if (this.isPC) return;
      const visualViewport = window.visualViewport;
      if (visualViewport) {
        this.inputStyle = {
          position: 'fixed',
          bottom: `${window.innerHeight - visualViewport.height + 10}px`,
          'z-index': 1000,
          width: '90%'
        };
      }
    },
    destroyChart(messageId) {
      if (this.chartRefs[messageId]) {
        const chart = echarts.getInstanceByDom(this.chartRefs[messageId]);
        chart?.dispose();
        delete this.chartRefs[messageId];
      }
    },
    handleTouchStart(index) {
      if (!this.isPC) {
        this.touchMoved = false;
        this.longPressTimer = setTimeout(() => {
          if (!this.touchMoved) {
            this.showMobileMenu = index;
          }
        }, 500);
      }
    },
    handleTouchMove() {
      this.touchMoved = true;
    },
    handleTouchEnd() {
      clearTimeout(this.longPressTimer);
    },
    handleRequestTimeout(requestId) {
      const request = this.activeRequests.get(requestId);
      if (!request) return;

      // 终止请求和读取器
      request.controller.abort();
      this.updateMessageState(request.messageId, {
        loading: false,
        error: true,
        content: '请求超时：服务器响应时间超过3秒'
      });
    },
    handleAbortError(requestId) {
      const request = this.activeRequests.get(requestId);
      if (!request) return;

      const isTimeout = request.controller.signal.aborted;
      const errorMsg = isTimeout 
        ? '请求已超时终止' 
        : '用户主动取消';
      
      this.updateMessageState(request.messageId, {
        loading: false,
        error: true,
        content: errorMsg
      });
    },
    retryMessage(message) {
      const index = this.messages.findIndex(m => m.id === message.id);
      if (index > -1) {
        this.messages.splice(index, 1);
        this.inputMessage = message.originalContent; // 需要保存原始内容
        this.sendMessage();
      }
    },
    async sendMessage() {
      const content = this.inputMessage.trim();
      if(!content) return;
      const userMessage={
        type: 'user',
        content: content,
        id: this.generateUniqueId(), // 添加唯一ID
        timestamp: Date.now()/1000,
        zgxh: null // 初始化zgxh字段
      }
      this.currentUserMsgId = userMessage.id; // 记录当前用户消息ID
      this.messages.push(userMessage);
    // 模拟AI响应
    //1.发送消息给Dify流式调用-ii-ui 本地
    // 为每个请求创建独立控制器
    const abortController = new AbortController();
    let timeoutId = null;
    const requestId = Symbol('request');
    let aiMessage;
    try{
        aiMessage = {
          type: 'ai',
          content: '',
          id: this.generateUniqueId(), // 添加唯一ID // 确保唯一ID
          timestamp: Date.now(),
          loading: true,  // 新增加载状态
          error: false
        };
        this.messages.push(aiMessage);
        this.currentAIMsgId = aiMessage.id;
        this.streamingMessages.set(aiMessage.id, {
          content: ''
        });
        this.lastAIMessageId = aiMessage.id;
        // 请求超时控制（从发起请求开始计算）
        timeoutId = setTimeout(() => {
          abortController.abort();
          this.handleRequestTimeout(requestId);
        }, 3000); // 严格3秒超时
        // 存储当前请求
        this.activeRequests.set(requestId, {
          controller: abortController,
          timeoutId,
          messageId: aiMessage.id
        });
        fetch(`${window.baseConfig.baseUrl}/dify/chat?query=${content}&response_mode=streaming&${this.conversation_id?'conversation_id='+this.conversation_id:'conversation_id='}`,{
              method: 'GET',
              headers: {
                'Content-Type': 'application/json',
                'Aittusertoken':localStorage.getItem('isToken')
               },
              signal: abortController.signal
        }).then(response=>{
                // 请求成功建立后重置超时（改为数据接收超时）
                clearTimeout(timeoutId);
                timeoutId = setTimeout(() => {
                  this.handleStreamTimeout(requestId);
                }, 10000); // 数据接收超时10秒
                this.isResponding=true
                // 获取 ReadableStream 的读取器
                const reader = response.body.getReader();
                // this.activeReaders.set(requestId, reader); // 存储reader
                // 创建 TextDecoder 用于解码二进制数据（如文本流）
                const decoder = new TextDecoder();
                let buffer = '';
                const self = this; // 保存 this 引用
                function processChunk(chunk) {
                    buffer += chunk;
                    const lines = buffer.split('\n');
                    buffer = lines.pop() || ''; // 保留未完成的行
                    lines.forEach(line => {
                      //1.1.1
                        console.log(8888, line);
                        // console.log(1223352,line.data.answer)
                        if(line){
                          let jsonStr = line.replace('data:', '');
                          let newData=JSON.parse(jsonStr)
                          //判断消息内容是否可取
                          if(newData.event=='message'||newData.event=='error'){
                            if(!newData.answer_zgxh){
                              // 首次收到数据时移除loading状态
                              if (self.streamingMessages.get(aiMessage.id).content === '') {
                                self.updateMessageState(aiMessage.id, { loading: false });
                              }
                              self.task_id=newData.task_id
                              self.conversation_id=newData.conversation_id
                              const index = self.messages.findIndex(m => m.id === aiMessage.id);
                              if (index !== -1) {
                                self.$set(self.messages, index, {
                                  ...self.messages[index],
                                 content: self.messages[index].content + newData.answer
                                });
                              }
                              if(newData.event=='error'){
                                self.isResponding=false
                              }
                            }else{
                              //1234.需要将quesiton_zgxh和answer_zgxh绑定到对应聊天框
                              if (newData.question_zgxh) {
                                const userMsgIndex = self.messages.findIndex(
                                  m => m.id === self.currentUserMsgId
                                );
                                if (userMsgIndex > -1) {
                                  self.$set(self.messages[userMsgIndex], 'zgxh', newData.question_zgxh);
                                }
                              }
                              if (newData.answer_zgxh) {
                                const aiMsgIndex = self.messages.findIndex(
                                  m => m.id === self.currentAIMsgId
                                );
                                if (aiMsgIndex > -1) {
                                  self.$set(self.messages[aiMsgIndex], 'zgxh', newData.answer_zgxh);
                                }
                              }
                              //消息发送完成
                              self.isResponding=false
                              self.updateMessageState(aiMessage.id, { loading: false });
                              const index = self.messages.findIndex(m => m.id === aiMessage.id);
                              if (index !== -1) {
                                //加的测试echarts数据
                                self.messages[index].chartData={
                                    categories: ['朝阳区', '海淀区', '丰台区', '东城区', '西城区'],
                                    area: [45, 32, 22, 12, 9],
                                    count: [3200, 2400, 1600, 800, 500]
                                }
                                //
                                const history={
                                  created_at:Date.now()/1000,
                                  name:content,
                                  id:self.conversation_id
                                }
                                self.addToHistory(history);
                                // self.renderChart(self.messages[index].id,self.messages[index].chartData)
                              }
                            }

                          }
                        }
                    });
                }
                function read() {
                    return reader.read().then(({ done, value }) => {
                    if (done) {
                    // 重置数据接收超时
                    clearTimeout(timeoutId);
                    timeoutId = setTimeout(() => {
                      self.handleStreamTimeout(requestId);
                    }, 10000);
                        if (buffer) processChunk(buffer); // 处理剩余数据
                        return;
                    };
                    const chunk = decoder.decode(value, { stream: true });
                    processChunk(chunk);
                    // 继续读取下一块
                    return read();
                });
            }
            // 开始读取
            return read();
        })
    }catch(error){
      if (error.name === 'AbortError') {
        this.handleAbortError(requestId);
      } else {
        this.handleGeneralError(error, aiMessage.id);
      }
    }finally{
          clearTimeout(timeoutId);
          this.activeRequests.delete(requestId);
          this.timeoutId = null;
          this.inputMessage = '';
    }
    },
    handleStreamTimeout(requestId){
      const request = this.activeRequests.get(requestId);
      if (!request) return;

      // 终止数据流
      request.controller.abort();
      this.updateMessageState(request.messageId, {
        loading: false,
        error: true,
        content: '数据传输超时：超过10秒未收到新数据'
      });
    },
    // 新增更新消息状态的方法
    updateMessageState(messageId, state) {
      const index = this.messages.findIndex(m => m.id === messageId);
      if (index !== -1) {
        this.$set(this.messages, index, {
          ...this.messages[index],
          ...state
        });
      }
    },
    scrollToBottom() {
      this.$nextTick(() => {
        const container = this.$refs.container
        container.scrollTop = container.scrollHeight
      })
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
        created_at: message.created_at,
        name: message.name.length>30?message.name.substring(0, 30) + '...':message.name,
        conversation_id: message.conversation_id
      });
    },
    toggleSelectAll() {
      this.selectedMessages = this.allSelected ? [] 
        : this.selectedMessages = [...this.selectableMessages]
    },
    copyMessage(content) {
      const cleanText = this.mdToText(content);
            // 兼容性写法
      const copyFallback = () => {
        const textarea = document.createElement('textarea');
        textarea.value = cleanText;
        textarea.style.position = 'fixed'; // 避免滚动条跳动
        document.body.appendChild(textarea);
        textarea.select();
        try {
          document.execCommand('copy');
          this.$message.success('内容已复制');
        } catch (err) {
          this.$message.error('复制失败，请手动复制');
        } finally {
          document.body.removeChild(textarea);
        }
      };
      // 优先使用现代API
      if (navigator.clipboard) {
        navigator.clipboard.writeText(cleanText)
          .then(() => this.$message.success('内容已复制'))
          .catch(() => copyFallback()); // 现代API失败时降级
      } else {
        copyFallback();
      }
      this.showCopyMenu = -1;
    },
    shareMessage(zgxh) {
        if (!zgxh) {
          this.$message.error('该消息暂不可分享');
          return;
        }
        if (this.isPC) {
            // 找到当前点击的消息索引
            const currentIndex = this.messages.findIndex(m => m.zgxh === zgxh);
            if (currentIndex === -1) return;

            // 自动选择关联的问题和答案
            const selected = new Set();
            
            // 处理用户消息
            if (this.messages[currentIndex].type === 'user') {
              selected.add(currentIndex);
              // 查找后续的AI回复
              for (let i = currentIndex + 1; i < this.messages.length; i++) {
                if (this.messages[i].type === 'ai' && this.messages[i].zgxh) {
                  selected.add(i);
                  break;
                }
              }
            }
            
            // 处理AI消息
            if (this.messages[currentIndex].type === 'ai') {
              selected.add(currentIndex);
              // 查找前面的用户问题
              for (let i = currentIndex - 1; i >= 0; i--) {
                if (this.messages[i].type === 'user' && this.messages[i].zgxh) {
                  selected.add(i);
                  break;
                }
              }
            }

            // 更新选中状态
            this.selectedMessages = Array.from(selected);
            this.showBatchActions = true;
        } else {
            //移动端分享
            const shareUrl={
              imageUrl:''
            }
            let zgxhs = []
            zgxhs.push(zgxh)
            this.$http.post('/dify/share/create',{
              conversation_id:this.conversation_id,
              zgxhs:zgxhs
            }).then(res=>{
              shareUrl.imageUrl = `${window.baseConfig.baseUrl.replace('ii-ui','ii/#')}/ai_share_info/?share_code=${res.split('share/')[1]}`
              window.bitPlugins.bitShare({ imageUrl: shareUrl });
            })
        }
    },
  }
}
</script>

<style lang="scss" scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap');
.manual-copy-guide {
  line-height: 1.6;
  color: #666;
  
  p {
    margin: 8px 0;
    padding-left: 8px;
    position: relative;

    &::before {
      content: "•";
      position: absolute;
      left: -12px;
      color: #3b82f6;
    }
  }
}

.copy-preview {
  border: 1px solid #eee;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  display: block;
  cursor: pointer;
  transition: transform 0.2s;

  &:hover {
    transform: scale(1.02);
  }
}
/* 优化弹窗尺寸 */
.poster-preview-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}

.poster-preview-container {
  width: 90%;
  max-width: 600px;
  max-height: 800px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 12px 24px rgba(0,0,0,0.2);
  display: flex;
  flex-direction: column;
  max-height: 90vh; /* 限制最大高度 */
}

.poster-header {
  padding: 24px;
  border-bottom: 1px solid #eee;
  text-align: center;
  
  h3 {
    font-size: 22px;
    color: #1a1a1a;
    margin: 0 0 8px;
    font-weight: 600;
  }
  
  .header-meta {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    
    .ai-mark {
      background: #e6f4ff;
      color: #1677ff;
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 12px;
    }
    
    .time {
      color: #666;
      font-size: 12px;
    }
  }
}

.poster-content-wrapper {
  flex: 1;
  overflow-y: auto; /* 允许内容滚动 */
  padding: 20px;
}

/* 对话气泡样式 */
.dialogue-container {
  background: #f8fafc;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 24px;
  
  .dialogue-bubble {
    position: relative;
    max-width: 80%;
    margin: 12px 0;
    padding: 12px 16px;
    border-radius: 12px;
    
    &.user {
      background: #3b82f6;
      color: white;
      margin-left: auto;
      
      .bubble-tail {
        right: -8px;
        border-left-color: #3b82f6;
      }
    }
    
    &.ai {
      background: #fff;
      border: 1px solid #eee;
      margin-right: auto;
      
      .bubble-tail {
        left: -8px;
        border-right-color: #fff;
      }
    }
    
    .bubble-content {
      font-size: 14px;
      line-height: 1.5;
    }
    
    .bubble-tail {
      position: absolute;
      top: 12px;
      width: 0;
      height: 0;
      border: 8px solid transparent;
    }
  }
}

/* 二维码优化 */
.qrcode-section {
  text-align: center;
  
  .qrcode-card {
    background: #fff;
    border-radius: 12px;
    padding: 20px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    display: inline-block;
    
    .qrcode-wrapper {
      position: relative;
      padding: 12px;
      background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
      border-radius: 8px;
      
      .qrcode-img {
        width: 160px;
        height: 160px;
        padding: 8px;
        background: white;
        border-radius: 4px;
      }
      
      .qrcode-decoration {
        position: absolute;
        width: 48px;
        height: 48px;
        background: url('data:image/svg+xml;utf8,<svg ...>') no-repeat center; /* 自定义装饰图案 */
        background-size: contain;
        opacity: 0.1;
      }
    }
    
    .qrcode-tip {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      color: #666;
      font-size: 12px;
      margin: 12px 0 0;
      
      .icon {
        width: 16px;
        height: 16px;
        fill: #3b82f6;
      }
    }
  }
}

/* 美化按钮样式 */
.poster-actions {
  display: flex;
  gap: 16px;
  padding: 20px;
  justify-content: center;
  background: linear-gradient(145deg, #f8fafc 0%, #f1f5f9 100%);
  border-top: 1px solid #e2e8f0;
  border-radius: 0 0 16px 16px;

  .action-btn {
    flex: 1;
    max-width: 200px;
    padding: 14px 24px;
    border: none;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    font-size: 15px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    position: relative;
    overflow: hidden;

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(255,255,255,0.1);
      opacity: 0;
      transition: opacity 0.3s;
    }

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 12px rgba(0,0,0,0.1);

      &::before {
        opacity: 1;
      }

      svg {
        transform: scale(1.1);
      }
    }

    svg {
      width: 20px;
      height: 20px;
      transition: transform 0.3s;
    }

    &.download {
      background: linear-gradient(135deg, #3B82F6 0%, #2563EB 100%);
      color: white;
      
      svg {
        fill: white;
      }
    }

    &.copy {
      background: white;
      color: #3B82F6;
      border: 1px solid #3B82F6;
      
      svg {
        fill: #3B82F6;
      }
      
      &:hover {
        background: #3B82F6;
        color: white;
        
        svg {
          fill: white;
        }
      }
    }
  }
}
/* 添加动画 */
@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-4px); }
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.animate-bounce {
  animation: bounce 1.5s infinite;
}

.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
/* 功能建议列表样式 */
.feature-suggestions {
  margin: 1.2rem 0;
  border-left: 3px solid #3b82f6;
  padding-left: 1.2rem;
}

.feature-item {
  padding: 0.8rem 1rem;
  margin: 0.6rem 0;
  background: rgba(59, 130, 246, 0.05);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  border: 1px solid rgba(59, 130, 246, 0.1);
}

.feature-item:hover {
  background: rgba(59, 130, 246, 0.1);
  transform: translateX(5px);
  box-shadow: 0 2px 8px rgba(59, 130, 246, 0.1);
}

.feature-icon {
  color: #3b82f6;
  margin-right: 0.8rem;
  font-size: 0.9em;
  transition: transform 0.2s;
}

.feature-item:hover .feature-icon {
  transform: rotate(90deg);
}

/* 代码示例样式 */
.code-example {
  background: #f8fafc;
  border-radius: 8px;
  padding: 1rem;
  margin-top: 1.5rem;
  position: relative;
}

.code-example::before {
  content: "示例查询";
  position: absolute;
  top: -10px;
  left: 15px;
  background: white;
  padding: 0 8px;
  color: #64748b;
  font-size: 0.85em;
}

.code-example pre {
  margin: 0;
  font-family: 'JetBrains Mono', monospace;
  color: #334155;
}
/* 海报模板样式 */
.poster-template {
  width: 800px;
  min-height: 1200px;
  background: white;
  padding: 40px;
  box-sizing: border-box;
  font-family: 'Helvetica Neue', sans-serif;
}

.poster-content {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.header {
  text-align: center;
  border-bottom: 2px solid #3b82f6;
  padding-bottom: 20px;
}

.suggestions {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.suggestion {
  padding: 15px;
  border-radius: 8px;
  background: #f8fafc;
}

.suggestion.user {
  background: #dbeafe;
  align-self: flex-end;
}

.qrcode-section {
  text-align: center;
  margin-top: auto;
}

.qrcode-section img {
  width: 160px;
  height: 160px;
  border: 8px solid white;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}
/* 海报预览 */
.poster-preview {
  margin-top: 24px;
  text-align: center;
}

.poster-preview img {
  max-width: 100%;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.poster-actions {
  margin-top: 16px;
  display: flex;
  gap: 12px;
  justify-content: center;
}
/* 分享按钮样式优化 */
.share-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-left: auto;
}

.share-btn {
  display: flex;
  align-items: center;
  padding: 8px 16px;
  border: none;
  border-radius: 8px;
  background: rgba(59, 130, 246, 0.1);
  color: #3b82f6;
  transition: all 0.2s;
}

.share-btn:hover {
  background: rgba(59, 130, 246, 0.2);
  transform: translateY(-1px);
}

.share-btn .icon {
  width: 18px;
  height: 18px;
  margin-right: 8px;
  fill: currentColor;
}

/* 图标颜色优化 */
.share-btn:nth-child(1) .icon {
  color: #10b981; /* 链接图标绿色 */
}

.share-btn:nth-child(2) .icon {
  color: #f59e0b; /* 图片图标橙色 */
}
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
  height: 48px; /* 固定高度保持对齐 */
  .select-all{
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
  }
  .select-all input[type="checkbox"] {
    width: 18px;
    height: 18px;
    margin: 0;
    accent-color: #3b82f6;
  }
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

/* 加载动画样式 */
.ai-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1.5rem 0;
}

.loading-spinner {
  $size: 48px;
  width: $size;
  height: $size;
  position: relative;
  margin-bottom: 1rem;
  
  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    border: 3px solid rgba(59, 130, 246, 0.1);
    border-radius: 50%;
  }
}

.spinner-inner {
  position: absolute;
  top: -3px;
  left: -3px;
  right: -3px;
  bottom: -3px;
  border: 3px solid transparent;
  border-top-color: #3b82f6;
  border-radius: 50%;
  animation: spinner 1.2s cubic-bezier(0.5, 0.1, 0.5, 0.9) infinite;
  
  &::after {
    content: "";
    position: absolute;
    top: 2px;
    left: 2px;
    right: 2px;
    bottom: 2px;
    border: 3px solid transparent;
    border-top-color: #60a5fa;
    border-radius: 50%;
    animation: spinner 0.8s cubic-bezier(0.5, 0.1, 0.5, 0.9) infinite;
  }
}

@keyframes spinner {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.loading-text {
  color: #64748b;
  font-size: 0.9em;
  letter-spacing: 0.05em;
  position: relative;
  padding-left: 24px;
  
  &::before {
    content: "✨";
    position: absolute;
    left: 0;
    animation: sparkle 1.5s ease-in-out infinite;
  }
}

@keyframes sparkle {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(0.9); }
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
  // font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
  font-size: 15px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
  line-height: 1.6;
  overflow-wrap: break-word;
  color: #334155;
  letter-spacing: 0.02em;
}

/* Markdown渲染优化 */
::v-deep .markdown-content {
  table {
    width: 100%;
    max-width: 800px;
    margin: 1.5rem auto;
    border-collapse: collapse;
    box-shadow: 0 1px 3px rgba(0,0,0,0.12);
    background: white;
    border-radius: 8px;
    overflow: hidden;
    
    th, td {
      padding: 12px 15px;
      text-align: left;
      border-bottom: 1px solid #e2e8f0;
      &:first-child { padding-left: 24px; }
      &:last-child { padding-right: 24px; }
    }

    th {
      background-color: #f8fafc;
      font-weight: 600;
      color: #1e293b;
      letter-spacing: 0.03em;
    }

    tr:last-child td {
      border-bottom: none;
    }

    /* 数值列特殊样式 */
    td:nth-child(2) {
      font-family: 'JetBrains Mono', monospace;
      color: #3b82f6;
      font-weight: 500;
    }
        }
  h3 {
    color: #3b82f6;
    border-bottom: 1px solid #e2e8f0;
    padding-bottom: 0.5rem;
    margin-bottom: 1rem;
  }
  /* 修复有序列表计数器 */
  ol {
    counter-reset: top-level;  /* 重置主计数器 */
    padding-left: 2.8rem;  /* 增加左侧间距 */
    margin: 1.2rem 0;
    
    > li {
      counter-increment: top-level;  /* 仅递增主计数器 */
      position: relative;
      padding-left: 0.5rem;
      margin: 0.6rem 0;
      line-height: 1.6;

      &::before {
        content: counter(top-level) ". ";  /* 显示主计数器 */
        position: absolute;
        left: -2.8rem;  /* 对齐新间距 */
        top: 0;
        width: 2.4rem;
        color: #3b82f6;
        font-weight: 500;
        text-align: right;
        font-feature-settings: "tnum";
        font-variant-numeric: tabular-nums;
      }
    }

    /* 子列表特殊处理 */
    ol {
      counter-reset: sub-level;  /* 子列表独立计数器 */
      padding-left: 2.4rem;
      
      > li{
        counter-increment: sub-level;
        &::before {
          left: -2.4rem;
          width: 2rem;
          content: counter(sub-level) ". ";  /* 显示子计数器 */
        }
      }
    }
  }
  /* 修复无序列表对齐 */
  ul {
    padding-left: 2rem;
    margin: 1.2rem 0;
    position: relative;
    
    li {
      position: relative;
      padding-left: 1.5rem;
      margin: 0.6rem 0;
      line-height: 1.7;
      &::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0.65em;
        width: 6px;
        height: 6px;
        background: #3b82f6;
        border-radius: 50%;
        transform: translateY(-50%);
        box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.2);
      }
    }
  }
  pre {
    background: #f8fafc;
    border-radius: 8px;
    padding: 1rem;
    margin: 1rem 0;
    overflow-x: auto;
    
    code {
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.9em;
    }
  }
}
.user .message-content {
  color: rgba(255, 255, 255, 0.95);
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
  word-wrap: break-word;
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

.markdown-content h2 { font-size: 1.2em; }
.markdown-content h3 { font-size: 1.2em; }

.markdown-content p {
  margin: 0.8em 0;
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
  table {
      min-width: 500px;
      display: block;
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
      
      th, td {
        white-space: nowrap;
        &:first-child { padding-left: 15px; }
        &:last-child { padding-right: 15px; }
      }
  }
  .loading-spinner {
    $size: 36px;
    width: $size;
    height: $size;
  }
  
  .loading-text {
    font-size: 0.85em;
    padding-left: 20px;
  }
  .feature-item {
    padding: 0.6rem;
    font-size: 0.95em;
  }

  .code-example {
    font-size: 0.9em;
  }
  .share-btn span {
    display: none;
  }
  
  .share-btn {
    padding: 8px;
    border-radius: 50%;
  }
  
  .share-btn .icon {
    margin-right: 0;
  }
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
  margin-bottom: 40px;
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

.cancel {
    width: 100%;
    padding: 16px;
    background: #f8f9fa;
    border: none;
    border-radius: 8px;
    margin-top: 15px;
}
/* 增加超时提示样式 */
.message-error {
  color: #ef4444;
  background: #fef2f2;
  border: 1px solid #fecaca;
  padding: 12px;
  border-radius: 8px;
  margin-top: 8px;
}

.timeout-retry {
  color: #3b82f6;
  cursor: pointer;
  text-decoration: underline;
  margin-top: 8px;
  display: inline-block;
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
}
/* 海报预览优化 */
.poster-preview-container {
/* 强制对话顺序 */
.dialogue-container {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

/* 用户消息始终在前 */
.dialogue-bubble.user {
  order: 1;
  margin-left: auto;
  background: #3b82f6;
  color: white;
}

/* AI消息在后 */
.dialogue-bubble.ai {
  order: 2;
  margin-right: auto;
  background: #f8fafc;
  border: 1px solid #e5e7eb;
}

/* 时间线装饰 */
.dialogue-bubble.user::after {
  content: '';
  position: absolute;
  right: -15px;
  top: 50%;
  width: 10px;
  height: 2px;
  background: #e5e7eb;
}
}
/* 复制按钮状态指示 */
.copy-btn {
  transition: all 0.3s;
  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
}
</style>