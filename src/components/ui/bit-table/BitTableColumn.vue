<template>
  <!-- 这个组件不需要渲染任何HTML，它只是用于收集列配置 -->
  <div v-show="false">
    <slot></slot>
  </div>
</template>

<script>
export default {
  name: 'BitTableColumn',
  props: {
    // 字段名
    prop: {
      type: String
    },
    // 列标题
    label: {
      type: String,
      default: ''
    },
    // 对齐方式
    align: {
      type: String,
      default: 'left'
    },
    // 列宽
    width: {
      type: [String, Number]
    },
    // 列类型
    type: {
      type: String
    },
    // 索引方法（仅type为index时有效）
    index: {
      type: [Number, Function]
    },
    // 子列（用于分组表头）
    children: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      // 用于存储子列组件
      childColumns: []
    }
  },
  mounted() {
    // 收集子列组件
    this.$children.forEach(child => {
      if (child.$options.name === 'BitTableColumn') {
        this.childColumns.push(child)
      }
    })
  }
}
</script>

<style scoped>
/* 这个组件不需要样式，因为它不渲染可见内容 */
</style>
