// main.js
import Vue from 'vue';

const stateMap = new WeakMap();

export default {
    bind(el, binding) {
        // 创建容器
        const container = document.createElement('span');
        container.className = 'desensitize-container';
        container.style.cssText = `
            display: inline-flex;
            align-items: center;
            width: 100%;
        `;

        // 文本显示
        const textSpan = document.createElement('span');
        textSpan.className = 'desensitize-text';
        textSpan.style.flexGrow = '1';
        textSpan.style.overflow = 'hidden';
        textSpan.style.textOverflow = 'ellipsis';

        // 切换按钮
        const toggleBtn = document.createElement('span');
        toggleBtn.className = 'desensitize-toggle';
        if(window.baseConfig.versionType.indexOf('铜陵')!=-1){
            toggleBtn.innerHTML = '◕_◕';
            toggleBtn.style.cssText = `
                cursor: pointer;
                font-size: 16px;
                user-select: none;
                color: #666;
                transition: all 0.3s;
                line-height: 1;
                padding: 2px;
                flex-shrink: 0;
            `;
        }

        // 状态管理
        const state = {
            isHidden: true,
            value: binding.value.value,
            type: binding.value.type,
            toggle: function() {
                this.isHidden = !this.isHidden;
                this.updateDisplay();
            },
            updateDisplay: function() {
                textSpan.textContent = this.isHidden
                    ? Vue.prototype.$desensitize[this.type](this.value)
                    : this.value;
                    
                if (window.baseConfig.versionType.indexOf('铜陵')!=-1) {
                    toggleBtn.innerHTML = this.isHidden ? '◕_◕' : '◡_◡';
                    toggleBtn.style.color = this.isHidden ? '#666' : '#67C23A';
                }
            }
        };

        // 初始显示
        state.updateDisplay();

        // 存储状态
        stateMap.set(container, state);

        // 事件处理（铜陵版本）
        if (window.baseConfig.versionType.indexOf('铜陵')!=-1) {
            toggleBtn.addEventListener('click', function(e) {
                e.stopPropagation(); // 阻止事件冒泡
                state.toggle();
            });
        }

        // 组装容器
        container.appendChild(textSpan);
        container.appendChild(toggleBtn);

        // 特殊处理 v-text-field
        const inputSlot = el.querySelector('.v-text-field__slot');
        if (inputSlot) {
            // Vuetify 文本字段处理
            const input = inputSlot.querySelector('input, textarea');
            if (input) {
                // 隐藏原始输入框
                input.style.opacity = '0';
                input.style.position = 'absolute';
                input.style.zIndex = '-1';
                
                // 将容器插入到输入框前
                inputSlot.insertBefore(container, input);
            } else {
                inputSlot.appendChild(container);
            }
        } else {
            // 普通元素处理
            el.appendChild(container);
        }
    },

    update(el, binding) {
        const container = el.querySelector('.desensitize-container');
        if (!container) return;

        const state = stateMap.get(container);
        if (!state) return;

        // 更新值
        state.value = binding.value.value;
        state.type = binding.value.type;
        state.updateDisplay();
    },

    unbind(el) {
        const container = el.querySelector('.desensitize-container');
        if (!container) return;

        const state = stateMap.get(container);
        if (state) {
            // 清理事件监听器
            const btn = container.querySelector('.desensitize-toggle');
            if (btn) {
                btn.removeEventListener('click', state.toggle);
            }
            
            // 恢复 v-text-field 原始状态
            const inputSlot = el.querySelector('.v-text-field__slot');
            if (inputSlot) {
                const input = inputSlot.querySelector('input, textarea');
                if (input) {
                    input.style.opacity = '';
                    input.style.position = '';
                    input.style.zIndex = '';
                }
            }
        }
        
        stateMap.delete(container);
    }
}