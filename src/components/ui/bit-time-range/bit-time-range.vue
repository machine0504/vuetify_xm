<template>
  <div class="bit-time-range">
    <v-text-field
      ref="timeRangeField"
      class="bit-time-range-field"
      :rules="rules"
      :error="error"
      :error-messages="errorMessages"
      :disabled="disabled"
      hide-details="auto"
      persistent-hint
      v-model="combinedValue"
      :placeholder="!disabled?'请选择时间范围':''"
      @input="inputFn"
      @change="changeFn"
      @focus="focusFn"
      @blur="blurFn"
    >
      <template v-slot:input="{props}">
        <div class="time-picker-container" v-bind="props">
          <input
            type="time"
            class="time-input"
            :disabled="disabled"
            :value="startTime"
            @input="handleStartTimeChange"
            placeholder="开始时间"
          />
          <span class="range-separator">至</span>
          <input
            type="time"
            class="time-input"
            :disabled="disabled"
            :value="endTime"
            @input="handleEndTimeChange"
            placeholder="结束时间"
          />
        </div>
      </template>
    </v-text-field>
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
    },
    error: {
      type: Boolean,
      default: false
    },
    errorMessages: {
      type: Array,
      default: () => []
    }
  },
  computed: {
    startTime() {
      return this.value[0] || '';
    },
    endTime() {
      return this.value[1] || '';
    },
    combinedValue() {
      return `${this.startTime} 至 ${this.endTime}`;
    }
  },
  methods: {
    handleStartTimeChange(e) {
      const newStartTime = e.target.value;
      const newValue = [newStartTime, this.endTime];
      this.$emit('input', newValue);
      this.$emit('change', newValue);
    },
    handleEndTimeChange(e) {
      const newEndTime = e.target.value;
      const newValue = [this.startTime, newEndTime];
      this.$emit('input', newValue);
      this.$emit('change', newValue);
    },
    inputFn(val) {
      // This is required for v-model to work properly
      this.$emit('input', this.value);
    },
    changeFn(val) {
      this.$emit('change', this.value);
    },
    focusFn(val) {
      this.$emit('focus', val);
    },
    blurFn(val) {
      this.$emit('blur', val);
    }
  }
};
</script>

<style lang="scss" scoped>
.bit-time-range {
  .bit-time-range-field {
    .v-input__control {
      min-height: auto;
    }
    
    .v-field {
      height: auto;
    }
    
    .v-field__input {
      padding: 0;
    }
  }
  
  .time-picker-container {
    display: flex;
    align-items: center;
    width: 100%;
    padding: 8px 0;
    
    &.disabled {
      opacity: 0.6;
      pointer-events: none;
    }
  }
  
  .time-input {
    flex: 1;
    padding: 8px 12px;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 14px;
    transition: border-color 0.3s;
    background-color: transparent;
    
    &:focus {
      outline: none;
      border-color: #1976d2;
      box-shadow: 0 0 0 2px rgba(25, 118, 210, 0.2);
    }
    
    &:first-of-type {
      border-right: none;
      border-top-right-radius: 0;
      border-bottom-right-radius: 0;
    }
    
    &:last-of-type {
      border-top-left-radius: 0;
      border-bottom-left-radius: 0;
    }
    
    &::placeholder {
      color: #999;
    }
  }
  
  .range-separator {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 12px;
    color: #666;
  }
}
</style>