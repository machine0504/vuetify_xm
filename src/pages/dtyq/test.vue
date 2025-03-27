<template>
    <div class="app-container">
        <div class="sidebar">
            <div class="sidebar-header">
                <h2>历史对话</h2>
            </div>
            <div class="sidebar-history">
                <ul>
                    <li v-for="(history, index) in chatHistory" :key="index">{{ history }}</li>
                </ul>
            </div>
        </div>
        <div class="chat-container">
            <div class="chat-header">
                <h1>智能对话</h1>
            </div>
            <div class="chat-messages">
                <div v-for="(message, index) in chatMessages" :key="index" class="message"
                    :class="{ 'user-message': message.sender === 'user', 'ai-message': message.sender === 'ai' }">
                    <input v-if="isSelectingMessages" type="checkbox" v-model="selectedMessages[index]" />
                    <div class="message-content">
                        {{ message.content }}
                    </div>
                    <div v-if="message.sender === 'ai' &&!isSelectingMessages" class="share-button" @click="startSelectingMessages">
                        分享
                    </div>
                </div>
            </div>
            <div v-if="isSelectingMessages" class="selection-actions">
                <button @click="cancelSelection">取消</button>
                <button @click="copyCurrentUrl">分享选中</button>
            </div>
            <div v-if="!isSelectingMessages" class="input-container">
                <input v-model="inputValue" type="text" placeholder="输入你的问题">
                <button @click="sendMessage">发送</button>
            </div>
        </div>
        <div v-if="showShareModal" class="share-modal">
            <div class="share-modal-content">
                <span class="close" @click="showShareModal = false">&times;</span>
                <h2>分享对话</h2>
                <p>选择分享渠道：</p>
                <div class="share-icons">
                    <a href="#" @click.prevent="shareTo('wechat')">
                        <img src="https://dummyimage.com/40x40/00ff00/ffffff&text=WX" alt="微信">
                    </a>
                    <a href="#" @click.prevent="shareTo('qq')">
                        <img src="https://dummyimage.com/40x40/0000ff/ffffff&text=QQ" alt="QQ">
                    </a>
                    <a href="#" @click.prevent="shareTo('weibo')">
                        <img src="https://dummyimage.com/40x40/ff0000/ffffff&text=WB" alt="微博">
                    </a>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            chatMessages: [],
            chatHistory: [],
            inputValue: '',
            showShareModal: false,
            isSelectingMessages: false,
            selectedMessages: []
        };
    },
    methods: {
        sendMessage() {
            if (this.inputValue.trim() === '') return;
            this.chatMessages.push({ sender: 'user', content: this.inputValue });
            this.chatHistory.push(this.inputValue);
            setTimeout(() => {
                this.chatMessages.push({ sender: 'ai', content: '这是一个模拟的 AI 回复。' });
            }, 500);
            this.inputValue = '';
        },
        startSelectingMessages() {
            this.isSelectingMessages = true;
            this.selectedMessages = new Array(this.chatMessages.length).fill(false);
        },
        cancelSelection() {
            this.isSelectingMessages = false;
            this.selectedMessages = [];
        },
        confirmShare() {
            const selected = this.chatMessages.filter((_, index) => this.selectedMessages[index]);
            if (selected.length > 0) {
                this.showShareModal = true;
            }
            this.isSelectingMessages = false;
            this.selectedMessages = [];
        },
        shareTo(platform) {
            // 这里可以添加实际的分享逻辑，例如调用第三方分享 SDK
            console.log(`分享到 ${platform}`);
            this.showShareModal = false;
        },
        copyCurrentUrl() {
            const url = window.location.href;
            navigator.clipboard.writeText(url).then(() => {
                console.log('链接已复制到剪贴板');
            }).catch((err) => {
                console.error('复制链接时出错: ', err);
            });
        },
    }
};
</script>

<style scoped>
body {
    font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    margin: 0;
    padding: 0;
    background-color: #f9fafb;
    letter-spacing: 0.02em; /* 增加字母间距 */
}

.app-container {
    display: flex;
    height: 100vh;
}

.sidebar {
    width: 280px;
    background-color: #fff;
    border-right: 1px solid #eaeaea;
    box-shadow: 2px 0 5px rgba(0, 0, 0, 0.05);
}

.sidebar-header {
    padding: 20px;
    border-bottom: 1px solid #eaeaea;
}

.sidebar-header h2 {
    margin: 0;
    font-size: 20px; /* 增大标题字体大小 */
    font-weight: 700; /* 增加标题字体粗细 */
    color: #2d3748; /* 调整标题字体颜色 */
    letter-spacing: 0.03em; /* 增加标题字母间距 */
}

.sidebar-history {
    padding: 20px;
    overflow-y: auto;
}

.sidebar-history ul {
    list-style-type: none;
    padding: 0;
    margin: 0;
}

.sidebar-history li {
    margin-bottom: 10px;
    cursor: pointer;
    color: #4a5568; /* 调整历史对话字体颜色 */
    letter-spacing: 0.02em; /* 增加字母间距 */
}

.sidebar-history li:hover {
    color: #007bff;
}

.chat-container {
    flex: 1;
    display: flex;
    flex-direction: column;
}

.chat-header {
    padding: 20px;
    border-bottom: 1px solid #eaeaea;
    background-color: #fff;
}

.chat-header h1 {
    margin: 0;
    font-size: 26px; /* 增大标题字体大小 */
    font-weight: 700; /* 增加标题字体粗细 */
    color: #2d3748; /* 调整标题字体颜色 */
    letter-spacing: 0.03em; /* 增加标题字母间距 */
}

.chat-messages {
    flex: 1;
    overflow-y: auto;
    padding: 20px;
    background-color: #f9fafb;
}

.message {
    max-width: 70%;
    margin-bottom: 25px;
    padding: 18px;
    border-radius: 12px;
    word-wrap: break-word;
    position: relative;
    box-shadow: 0 3px 6px rgba(0, 0, 0, 0.15);
    display: flex;
    align-items: flex-start;
}

.message input[type="checkbox"] {
    margin-top: 2px;
    margin-right: 12px;
}

.message-content {
    font-size: 17px; /* 增大消息内容字体大小 */
    line-height: 1.6; /* 调整行高 */
    color: #2d3748; /* 调整消息内容字体颜色 */
    letter-spacing: 0.02em; /* 增加字母间距 */
}

.user-message {
    background-color: #e5f6ff;
    align-self: flex-end;
    color: #1c1e21;
    border-top-right-radius: 0;
}

.ai-message {
    background-color: #f1f3f5;
    align-self: flex-start;
    color: #1c1e21;
    border-top-left-radius: 0;
}

.share-button {
    position: absolute;
    bottom: 8px;
    right: 8px;
    background-color: #e5f6ff;
    color: #007bff;
    border: 1px solid #007bff;
    border-radius: 4px;
    padding: 4px 8px;
    font-size: 15px; /* 增大分享按钮字体大小 */
    font-weight: 500;
    opacity: 0.8;
    transition: all 0.3s ease;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
    letter-spacing: 0.02em; /* 增加字母间距 */
}

.share-button:hover {
    opacity: 1;
    background-color: #007bff;
    color: white;
    transform: scale(1.05);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

.selection-actions {
    padding: 20px;
    background-color: #fff;
    border-top: 1px solid #eaeaea;
    display: flex;
    justify-content: flex-end;
    gap: 10px;
}

.selection-actions button {
    padding: 12px 25px;
    background-color: #007bff;
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-size: 17px; /* 增大按钮字体大小 */
    font-weight: 600; /* 增加按钮字体粗细 */
    transition: background-color 0.3s ease;
    letter-spacing: 0.02em; /* 增加字母间距 */
}

.selection-actions button:hover {
    background-color: #0056b3;
}

.input-container {
    position: fixed;
    bottom: 0;
    left: 280px;
    right: 0;
    display: flex;
    padding: 20px;
    border-top: 1px solid #eaeaea;
    background-color: #fff;
    box-shadow: 0 -2px 5px rgba(0, 0, 0, 0.05);
}

.input-container input {
    flex: 1;
    padding: 12px;
    border: 1px solid #eaeaea;
    border-radius: 8px;
    margin-right: 15px;
    font-size: 17px; /* 增大输入框字体大小 */
    letter-spacing: 0.02em; /* 增加字母间距 */
}

.input-container button {
    padding: 12px 25px;
    background-color: #007bff;
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-size: 17px; /* 增大按钮字体大小 */
    font-weight: 600; /* 增加按钮字体粗细 */
    transition: background-color 0.3s ease;
    letter-spacing: 0.02em; /* 增加字母间距 */
}

.input-container button:hover {
    background-color: #0056b3;
}

.share-modal {
    position: fixed;
    z-index: 1;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    overflow: auto;
    background-color: rgba(0, 0, 0, 0.4);
}

.share-modal-content {
    background-color: #fefefe;
    margin: 15% auto;
    padding: 25px;
    border: 1px solid #eaeaea;
    width: 320px;
    border-radius: 10px;
    position: relative;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.close {
    color: #aaa;
    float: right;
    font-size: 28px;
    font-weight: bold;
}

.close:hover,
.close:focus {
    color: black;
    text-decoration: none;
    cursor: pointer;
}

.share-icons {
    display: flex;
    justify-content: center;
    gap: 25px;
    margin-top: 25px;
}

.share-icons img {
    width: 45px;
    height: 45px;
    cursor: pointer;
    transition: transform 0.3s ease;
}

.share-icons img:hover {
    transform: scale(1.1);
}
</style>    