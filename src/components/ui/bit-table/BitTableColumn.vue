<template>
  <!-- 这个组件不需要渲染任何HTML，它只是用于收集列配置 -->
  <div v-show="false">
    <slot></slot>
  </div>
</template>

<script>
export default {
  name: 'BitTableColumn',
  inject: {
    registerColumn: { default: null },
    unregisterColumn: { default: null },
    triggerLayout: { default: null }
  },
  provide() {
    return {
      registerColumn: this.registerChildColumn,
      unregisterColumn: this.unregisterChildColumn
    }
  },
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
  created() {
    this.childColumns = []
  },
  methods: {
    registerChildColumn(column) {
      this.childColumns.push(column)
      if (this.triggerLayout) {
        this.triggerLayout()
      }
    },
    unregisterChildColumn(column) {
      const index = this.childColumns.indexOf(column)
      if (index > -1) {
        this.childColumns.splice(index, 1)
        if (this.triggerLayout) {
          this.triggerLayout()
        }
      }
    },
    getColumnConfig() {
      return {
        ...this.$props,
        childColumns: this.childColumns,
        scopedSlots: this.$scopedSlots
      }
    }
  },
  mounted() {
    if (this.registerColumn) {
      this.registerColumn(this)
    }
  },
  beforeDestroy() {
    if (this.unregisterColumn) {
      this.unregisterColumn(this)
    }
  }
}
</script>

<style scoped>
</style>
