<template>
  <div class="bit-table-wrapper">
    <div style="display:none">
      <slot></slot>
    </div>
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
          <td v-for="header in computedHeaders" :key="header.value" :class="`text-${header.align || 'start'}`">
            <div :style="{ minHeight: '48px', display: 'flex', alignItems: 'center', justifyContent: header.align === 'center' ? 'center' : (header.align === 'right' ? 'flex-end' : 'flex-start') }">
              <bit-table-cell
                v-if="header.scopedSlots && header.scopedSlots.default"
                :render-func="header.scopedSlots.default"
                :row="item"
                :index="index"
                :column="header"
              ></bit-table-cell>
              <slot
                v-else-if="hasNamedSlot(header.value)"
                :name="header.value"
                :row="item"
                :$index="index"
              ></slot>
              <template v-else-if="header.prop">
                {{ getNestedValue(item, header.prop) }}
              </template>
              <template v-else-if="header.type === 'index'">
                {{ indexMethod ? indexMethod(index, item) : index + 1 }}
              </template>
              <template v-else>
                <slot
                  v-if="hasDefaultSlot"
                  :row="item"
                  :column="header"
                  :$index="index"
                ></slot>
              </template>
            </div>
          </td>
        </tr>
      </template>
    </v-data-table>
  </div>
</template>

<script>
const BitTableCell = {
  functional: true,
  props: {
    renderFunc: Function,
    row: Object,
    index: Number,
    column: Object
  },
  render(h, ctx) {
    const { renderFunc, row, index, column } = ctx.props
    return renderFunc({
      row,
      $index: index,
      column,
      ...row 
    })
  }
}

export default {
  name: 'BitTable',
  components: {
    BitTableCell
  },
  provide() {
    return {
      registerColumn: this.registerColumn,
      unregisterColumn: this.unregisterColumn,
      triggerLayout: this.triggerLayout
    }
  },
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
      layoutTrigger: 0
    }
  },
  computed: {
    computedHeaders() {
      const _ = this.layoutTrigger
      return this.getFlatHeaders(this.columns)
    }
  },
  created() {
    this.columns = []
    if (this.$listeners.indexMethod) {
      this.indexMethod = this.$listeners.indexMethod
    }
    this.triggerLayout = this.debounce(this.realTriggerLayout, 50)
  },
  methods: {
    debounce(func, wait) {
      let timeout
      return function(...args) {
        clearTimeout(timeout)
        timeout = setTimeout(() => func.apply(this, args), wait)
      }
    },
    realTriggerLayout() {
      this.layoutTrigger++
    },
    registerColumn(column) {
      this.columns.push(column)
      this.triggerLayout()
    },
    unregisterColumn(column) {
      const index = this.columns.indexOf(column)
      if (index > -1) {
        this.columns.splice(index, 1)
        this.triggerLayout()
      }
    },
    getFlatHeaders(columns) {
      const headers = []
      columns.forEach((col, index) => {
        const children = col.childColumns && col.childColumns.length > 0 
          ? col.childColumns 
          : col.$props.children
        
        if (children && children.length > 0) {
          headers.push(...this.getFlatHeaders(children))
        } else {
          const { prop, label, align, width, type } = col.$props
          const scopedSlots = col.$scopedSlots || col.scopedSlots
          
          headers.push({
            text: label,
            value: prop || `column-${index}-${Math.random()}`, // Ensure unique value
            align: align || 'left',
            width: width,
            prop: prop,
            type: type,
            scopedSlots: scopedSlots // 保存 scopedSlots
          })
        }
      })
      return headers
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
