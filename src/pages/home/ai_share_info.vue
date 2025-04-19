<template>
<div class="chat-container">
      <!-- 主聊天区域 -->
  <div class="main-content">
      <!-- 消息列表 -->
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
              <template >
                <div class="markdown-content" v-html="renderMarkdown(message.content)"></div>
                  <!-- 图表容器 -->
                  <div 
                    v-if="false"
                    class="chart-container"
                    :ref="el => setChartRef(el, message.id)"
                    style="height: 300px; margin: 20px 0;"
                  ></div>
              </template>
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
 import { marked } from 'marked';
import DOMPurify from 'dompurify';
 import axios from "axios";
 import echarts from 'echarts'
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

        chartRefs: {}, // 新增 chartRefs 存储 DOM 引用
      }
    },
 
    async created(){
      this.messages=[]
    },
    mounted() {
        this.share_code = this.$route.query.share_code
        axios.post('http://yth.bit-service.com:30770/ii-ui/' + 'dify/share/'+this.share_code, {}).then(res=>{
          try{
            res.data.data.data.forEach(e => {
                let qery = {
                    type: 'user', 
                    content:e.query
                }
                let answer = {
                    type: 'ai', 
                    content:e.answer
                }
                if(e.query == ''){
                  this.messages.push(answer)
                }
                if(e.answer == ''){
                  this.messages.push(qery)
                }
            });
        
          }catch(e){
            this.$confirm('对话分享失败', [{ text: '好的' ,onPress: () =>{this.$router.replace('/login?ai_share=ai_share')}}]);
          }
           
        })
    },

    watch: {
   
    },
    methods: {
      login(){
        this.$router.replace('/login?ai_share=ai_share')
      },
      renderMarkdown(content) {
        return DOMPurify.sanitize(marked.parse(content));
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
    }
  }
  </script>
  
  <style lang="scss" scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap');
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
    counter-reset: ol-counter;
    padding-left: 2.8rem;  /* 增加左侧间距 */
    margin: 1.2rem 0;
    
    li {
      counter-increment: ol-counter;
      position: relative;
      padding-left: 0.5rem;
      margin: 0.6rem 0;
      line-height: 1.6;

      &::before {
        content: counter(ol-counter) ".";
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

    /* 修复嵌套列表 */
    ol {
      counter-reset: sub-ol-counter;
      padding-left: 2.4rem;
      
      li::before {
        left: -2.4rem;
        width: 2rem;
        content: counter(sub-ol-counter) ".";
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
    min-height: 100vh;
    display: flex;
    justify-content: center;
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
    height: calc(100vh - 10px);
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
    padding-bottom: 60px;
  }
    /* .main-content {
        margin-left: 280px;
        max-width: calc(100% - 280px);
    } */
    .history-toggle {
        display: none;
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