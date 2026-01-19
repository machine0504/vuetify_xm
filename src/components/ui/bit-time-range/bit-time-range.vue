<template>
  <div class="bit-time-range-wrapper">
    <!-- 选择器容器 -->
    <div class="bit-time-range" ref="container">
      <div class="time-range-input" :class="{ 'disabled': disabled }" @click="toggleDropdown">
        <div class="time-inputs-wrapper">
          <div class="time-display" :class="{ 'placeholder': !displayStartTime }">
            {{ displayStartTime || '开始时间' }}
          </div>
          <span class="separator">至</span>
          <div class="time-display" :class="{ 'placeholder': !displayEndTime }">
            {{ displayEndTime || '结束时间' }}
          </div>
        </div>
      </div>
    </div>
    
    <!-- 自定义下拉面板 -->
    <div class="time-dropdown" 
         v-if="showDropdown" 
         ref="dropdown"
         :style="dropdownStyle">
      <div class="time-panels">
        <!-- 开始时间面板 -->
        <div class="time-panel">
          <div class="panel-header">开始时间</div>
          <div class="time-selectors">
            <div class="time-column">
              <div class="time-item" 
                   v-for="hour in hours" 
                   :key="'start-hour-' + hour"
                   :class="{ 'active': selectedStartHour === hour }"
                   @click="selectStartHour(hour)">
                {{ hour.toString().padStart(2, '0') }}
              </div>
            </div>
            <div class="time-column">
              <div class="time-item" 
                   v-for="minute in minutes" 
                   :key="'start-minute-' + minute"
                   :class="{ 'active': selectedStartMinute === minute }"
                   @click="selectStartMinute(minute)">
                {{ minute.toString().padStart(2, '0') }}
              </div>
            </div>
          </div>
        </div>
        
        <!-- 结束时间面板 -->
        <div class="time-panel">
          <div class="panel-header">结束时间</div>
          <div class="time-selectors">
            <div class="time-column">
              <div class="time-item" 
                   v-for="hour in hours" 
                   :key="'end-hour-' + hour"
                   :class="{ 'active': selectedEndHour === hour }"
                   @click="selectEndHour(hour)">
                {{ hour.toString().padStart(2, '0') }}
              </div>
            </div>
            <div class="time-column">
              <div class="time-item" 
                   v-for="minute in minutes" 
                   :key="'end-minute-' + minute"
                   :class="{ 'active': selectedEndMinute === minute }"
                   @click="selectEndMinute(minute)">
                {{ minute.toString().padStart(2, '0') }}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 底部按钮 -->
      <div class="dropdown-footer">
        <button class="footer-btn cancel-btn" @click="closeDropdown">取消</button>
        <button class="footer-btn confirm-btn" @click="confirmTime">确定</button>
      </div>
    </div>
    
    <!-- 遮罩层 -->
    <div class="dropdown-mask" v-if="showDropdown" @click="closeDropdown"></div>
  </div>
</template>

<script>
export default {
  name: 'BitTimeRange',
  props: {
    value: {
      type: Array,
      default: () => []
    },
    disabled: {
      type: Boolean,
      default: false
    },
    rules: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      showDropdown: false,
      dropdownPosition: {
        left: 0,
        top: 0
      },
      // 开始时间选择
      selectedStartHour: null,
      selectedStartMinute: null,
      // 结束时间选择
      selectedEndHour: null,
      selectedEndMinute: null,
      // 时间选项
      hours: Array.from({ length: 24 }, (_, i) => i),
      minutes: Array.from({ length: 60 }, (_, i) => i)
    };
  },
  computed: {
    // 开始时间显示
    displayStartTime() {
      // 优先使用本地选择的时间，其次使用传入的value
      if (this.selectedStartHour !== null && this.selectedStartMinute !== null) {
        return `${this.selectedStartHour.toString().padStart(2, '0')}:${this.selectedStartMinute.toString().padStart(2, '0')}`;
      }
      return this.value[0] || '';
    },
    // 结束时间显示
    displayEndTime() {
      // 优先使用本地选择的时间，其次使用传入的value
      if (this.selectedEndHour !== null && this.selectedEndMinute !== null) {
        return `${this.selectedEndHour.toString().padStart(2, '0')}:${this.selectedEndMinute.toString().padStart(2, '0')}`;
      }
      return this.value[1] || '';
    },
    // 动态计算下拉框样式
    dropdownStyle() {
      return {
        position: 'fixed',
        left: `${this.dropdownPosition.left}px`,
        top: `${this.dropdownPosition.top}px`,
        zIndex: 9999
      };
    }
  },
  watch: {
    value: {
      handler(newVal) {
        this.updateSelectedTime(newVal);
      },
      immediate: true,
      deep: true
    }
  },
  mounted() {
    // 监听点击外部关闭下拉框
    document.addEventListener('click', this.handleClickOutside);
  },
  beforeDestroy() {
    document.removeEventListener('click', this.handleClickOutside);
  },
  methods: {
    // 更新选中的时间
    updateSelectedTime(value) {
      if (value[0]) {
        const [hour, minute] = value[0].split(':').map(Number);
        this.selectedStartHour = hour;
        this.selectedStartMinute = minute;
      } else {
        // 如果没有传入开始时间，重置本地选择
        this.selectedStartHour = null;
        this.selectedStartMinute = null;
      }
      if (value[1]) {
        const [hour, minute] = value[1].split(':').map(Number);
        this.selectedEndHour = hour;
        this.selectedEndMinute = minute;
      } else {
        // 如果没有传入结束时间，重置本地选择
        this.selectedEndHour = null;
        this.selectedEndMinute = null;
      }
    },
    
    // 切换下拉框显示
    toggleDropdown() {
      if (this.disabled) return;
      this.showDropdown = !this.showDropdown;
      
      // 如果显示下拉框，计算其位置
      if (this.showDropdown) {
        this.$nextTick(() => {
          this.calculateDropdownPosition();
        });
      }
    },
    
    // 计算下拉框位置
    calculateDropdownPosition() {
      const container = this.$refs.container;
      if (!container) return;
      
      const rect = container.getBoundingClientRect();
      this.dropdownPosition = {
        left: rect.left,
        top: rect.bottom + 4 // 4px 是下拉框与选择器之间的间距
      };
    },
    
    // 关闭下拉框
    closeDropdown() {
      this.showDropdown = false;
    },
    
    // 点击外部关闭下拉框
    handleClickOutside(e) {
      // 获取选择器元素
      const timeRangeInput = this.$el.querySelector('.time-range-input');
      // 如果点击的是选择器本身或其子元素，则不关闭下拉框
      if (timeRangeInput && (timeRangeInput === e.target || timeRangeInput.contains(e.target))) {
        return;
      }
      // 如果点击的是下拉面板外部，则关闭下拉框
      if (this.showDropdown && this.$refs.dropdown && !this.$refs.dropdown.contains(e.target)) {
        this.closeDropdown();
      }
    },
    
    // 选择开始时间小时
    selectStartHour(hour) {
      this.selectedStartHour = hour;
    },
    
    // 选择开始时间分钟
    selectStartMinute(minute) {
      this.selectedStartMinute = minute;
    },
    
    // 选择结束时间小时
    selectEndHour(hour) {
      this.selectedEndHour = hour;
    },
    
    // 选择结束时间分钟
    selectEndMinute(minute) {
      this.selectedEndMinute = minute;
    },
    
    // 确认时间选择
    confirmTime() {
      if (
        this.selectedStartHour === null ||
        this.selectedStartMinute === null ||
        this.selectedEndHour === null ||
        this.selectedEndMinute === null
      ) {
        return;
      }
      const startTime = `${this.selectedStartHour.toString().padStart(2, '0')}:${this.selectedStartMinute.toString().padStart(2, '0')}`;
      const endTime = `${this.selectedEndHour.toString().padStart(2, '0')}:${this.selectedEndMinute.toString().padStart(2, '0')}`;
      
      const newValue = [startTime, endTime];
      this.$emit('input', newValue);
      this.$emit('change', newValue);
      this.closeDropdown();
    }
  }
};
</script>

<style lang="scss" scoped>
.bit-time-range-wrapper {
  position: relative;
  width: 100%;
}

.bit-time-range {
  position: relative;
  width: 100%;
  
  .time-range-input {
    display: flex;
    align-items: center;
    padding: 6px 10px;
    border: 1px solid #dcdfe6;
    border-radius: 4px;
    background-color: #fff;
    font-size: 14px;
    cursor: pointer;
    transition: all 0.3s ease;
    
    &:hover {
      border-color: #c6e2ff;
    }
    
    &.disabled {
      opacity: 0.6;
      background-color: #f5f5f5;
      cursor: not-allowed;
    }
    
    .time-inputs-wrapper {
      display: flex;
      align-items: center;
      flex: 1;
    }
    
    .time-display {
      flex: 1;
      padding: 4px;
      font-size: 14px;
      color: #303133;
      text-align: center;
      
      &.placeholder {
        color: #909399;
      }
    }
    
    .separator {
      margin: 0 8px;
      color: #909399;
      font-size: 14px;
    }
  }
}

:deep(.time-dropdown) {
  margin: 0;
  padding: 12px;
  background-color: #fff;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  width: 350px;
  z-index: 9999 !important;
}

:deep(.time-panels) {
  display: flex;
  justify-content: space-between;
  margin-bottom: 16px;
}

:deep(.time-panel) {
  flex: 1;
  margin: 0 8px;
}

:deep(.panel-header) {
  text-align: center;
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 8px;
  color: #303133;
}

:deep(.time-selectors) {
  display: flex;
  height: 200px;
  overflow: hidden;
  border: 1px solid #ebeef5;
  border-radius: 4px;
}

:deep(.time-column) {
  flex: 1;
  overflow-y: auto;
  text-align: center;
  
  // 自定义滚动条
  &::-webkit-scrollbar {
    width: 6px;
  }
  
  &::-webkit-scrollbar-track {
    background: #f1f1f1;
  }
  
  &::-webkit-scrollbar-thumb {
    background: #c0c4cc;
    border-radius: 3px;
  }
  
  &::-webkit-scrollbar-thumb:hover {
    background: #909399;
  }
}

:deep(.time-item) {
  padding: 8px 0;
  font-size: 14px;
  color: #606266;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background-color: #ecf5ff;
  }
  
  &.active {
    background-color: #409eff;
    color: #fff;
    font-weight: 500;
  }
}

:deep(.dropdown-footer) {
  display: flex;
  justify-content: flex-end;
  padding-top: 12px;
  border-top: 1px solid #ebeef5;
}

:deep(.footer-btn) {
  padding: 6px 16px;
  margin-left: 12px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &.cancel-btn {
    background-color: #fff;
    color: #606266;
    
    &:hover {
      background-color: #ecf5ff;
      border-color: #c6e2ff;
      color: #409eff;
    }
  }
  
  &.confirm-btn {
    background-color: #409eff;
    border-color: #409eff;
    color: #fff;
    
    &:hover {
      background-color: #66b1ff;
      border-color: #66b1ff;
    }
  }
}

:deep(.dropdown-mask) {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 9998;
}
</style>
