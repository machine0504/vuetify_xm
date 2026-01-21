<template>
  <div class="bit-table-wrapper">
    <v-data-table
      :ref="$attrs.ref"
      :headers="computedHeaders"
      :items="data"
      :hide-default-header="!showHeader"
      :disable-sort="true"
      :show-expand="false"
      :single-select="false"
      :show-select="false"
      :dense="true"
      :border="border"
      :height="height"
      :loading="loading"
      class="bit-table"
      item-key="id"
    >
      <!-- 默认列渲染 -->
      <template v-slot:item="{ item, index }">
        <tr>
          <td v-for="header in computedHeaders" :key="header.value" :style="{ textAlign: header.align || 'left', minHeight: '48px', display: 'flex', alignItems: 'center', justifyContent: header.align || 'flex-start', padding: '0 16px' }">
            <!-- 检查是否有对应插槽 -->
            <slot
              v-if="hasNamedSlot(header.value)"
              :name="header.value"
              :row="item"
              :$index="index"
            ></slot>
            <!-- 检查是否有prop -->
            <template v-else-if="header.prop">
              {{ getNestedValue(item, header.prop) }}
            </template>
            <!-- 索引列 -->
            <template v-else-if="header.type === 'index'">
              {{ indexMethod ? indexMethod(index, item) : index + 1 }}
            </template>
            <!-- 其他情况 -->
            <template v-else>
              <slot
                v-if="hasDefaultSlot"
                :row="item"
                :column="header"
                :$index="index"
              ></slot>
            </template>
          </td>
        </tr>
      </template>
    </v-data-table>
  </div>
</template>

<script>
export default {
  name: 'BitTable',
  props: {
    data: {
      type: Array,
      default: () => []
    },
    border: {
      type: Boolean,
      default: false
    },
    showHeader: {
      type: Boolean,
      default: true
    },
    spanMethod: {
      type: Function
    },
    height: {
      type: [String, Number]
    },
    loading: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      columns: []
    }
  },
  computed: {
    computedHeaders() {
      // 从默认插槽中收集列定义
      const headers = []
      let index = 0
      
      // 处理子组件传递的列配置
      this.$children.forEach(child => {
        if (child.$options.name === 'BitTableColumn') {
          this.processColumn(child, headers, '', index)
          index++
        }
      })
      
      return headers
    }
  },
  methods: {
    processColumn(column, headers, parentPath = '', index = 0) {
      const { prop, label, align, width, type, children } = column.$props
      const columnKey = parentPath ? `${parentPath}.${index}` : `${index}`
      
      if (children && children.length > 0) {
        // 有子列，创建分组列
        const groupHeader = {
          text: label,
          align: align || 'left',
          value: columnKey,
          children: []
        }
        
        children.forEach((child, childIndex) => {
          this.processColumn(child, groupHeader.children, columnKey, childIndex)
        })
        
        headers.push(groupHeader)
      } else {
        // 普通列
        headers.push({
          text: label,
          value: prop || columnKey,
          align: align || 'left',
          width: width,
          prop: prop,
          type: type
        })
      }
    },
    getNestedValue(obj, path) {
      if (!path) return ''
      const keys = path.split('.')
      let value = obj
      
      for (const key of keys) {
        if (value === null || value === undefined) return ''
        value = value[key]
      }
      
      return value !== null && value !== undefined ? value : ''
    },
    hasNamedSlot(name) {
      return this.$scopedSlots[name] !== undefined
    },
    hasDefaultSlot() {
      return this.$scopedSlots.default !== undefined
    }
  },
  created() {
    // 从父组件获取indexMethod方法
    if (this.$listeners.indexMethod) {
      this.indexMethod = this.$listeners.indexMethod
    }
  }
}
</script>

<style scoped>
.bit-table-wrapper {
  width: 100%;
  overflow-x: auto;
}

.bit-table {
  font-size: 14px;
  border-collapse: collapse;
}

.v-data-table__wrapper {
  border-radius: 4px;
}
</style>
