<template>
  <div class="pagenation-box">
    <div v-if="!hideOnSinglePage || totalPages > 1" class="pagination-container">
      <!-- 总数显示 -->
      <div class="total-text">共 {{ total }} 条</div>
      
      <!-- 每页条数选择 -->
      <div class="page-sizes">
        <div class="select-wrapper">
          <label class="select-label">每页</label>
          <select 
            v-model="localPageSize" 
            class="page-size-select"
            @change="handleSizeChange(localPageSize)"
          >
            <option 
              v-for="size in pageSizes" 
              :key="size" 
              :value="size"
            >
              {{ size }} 条
            </option>
          </select>
        </div>
      </div>
      
      <!-- 分页控制 -->
      <div class="pagination-controls">
        <!-- 上一页按钮 -->
        <v-btn
          :disabled="currentPage === 1"
          text
          small
          @click="changePage(currentPage - 1)"
          class="page-btn"
        >
          上一页
        </v-btn>
        
        <!-- 页码显示 -->
        <div class="page-numbers">
          <!-- 省略号和页码逻辑 -->
          <v-btn
            v-if="showFirstPage"
            text
            small
            @click="changePage(1)"
            class="page-btn"
          >
            1
          </v-btn>
          
          <span v-if="showEllipsisBefore" class="ellipsis">...</span>
          
          <v-btn
            v-for="page in visiblePages"
            :key="page"
            text
            small
            :color="currentPage === page ? 'primary' : 'default'"
            :variant="currentPage === page ? 'flat' : 'text'"
            @click="changePage(page)"
            class="page-btn"
            :class="{ 'current-page': currentPage === page }"
          >
            {{ page }}
          </v-btn>
          
          <span v-if="showEllipsisAfter" class="ellipsis">...</span>
          
          <v-btn
            v-if="showLastPage"
            text
            small
            @click="changePage(totalPages)"
            class="page-btn"
          >
            {{ totalPages }}
          </v-btn>
        </div>
        
        <!-- 下一页按钮 -->
        <v-btn
          :disabled="currentPage === totalPages"
          text
          small
          @click="changePage(currentPage + 1)"
          class="page-btn"
        >
          下一页
        </v-btn>
        
        <!-- 跳页输入 -->
        <div class="page-jumper">
          <span>前往</span>
          <v-text-field
            v-model="jumpPage"
            type="number"
            min="1"
            :max="totalPages"
            dense
            outlined
            hide-details
            small
            class="jump-input"
            @keyup.enter="handleJumpPage"
            @blur="handleJumpPage"
          ></v-text-field>
          <span>页</span>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: 'pagenation',
  props: {
    // 当前页码
    currentPage: {
      type: Number,
      default: 1,
      required: true
    },
    // 每页条数
    pageSize: {
      type: Number,
      default: 15,
      required: true
    },
    // 总条数
    total: {
      type: Number,
      default: 0,
      required: true
    },
    // 每页条数选项
    pageSizes: {
      type: Array,
      default: () => {
        return [5, 10, 15, 20, 25, 50, 100]
      }
    },
    // 单页时是否隐藏
    hideOnSinglePage: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      // 本地每页条数，用于v-model双向绑定
      localPageSize: this.pageSize,
      // 跳页输入值
      jumpPage: this.currentPage
    }
  },
  computed: {
    // 总页数
    totalPages() {
      return Math.ceil(this.total / this.pageSize) || 1
    },
    // 可见页码范围
    visiblePages() {
      const total = this.totalPages
      const current = this.currentPage
      const pages = []
      
      // 显示当前页前后各2页，共5个页码
      let start = Math.max(1, current - 2)
      let end = Math.min(total, current + 2)
      
      // 调整页码范围，确保显示5个页码
      if (end - start < 4) {
        if (start === 1) {
          end = Math.min(total, start + 4)
        } else if (end === total) {
          start = Math.max(1, end - 4)
        }
      }
      
      for (let i = start; i <= end; i++) {
        pages.push(i)
      }
      
      return pages
    },
    // 是否显示第一页
    showFirstPage() {
      return this.visiblePages.length > 0 && this.visiblePages[0] > 1
    },
    // 是否显示省略号（前）
    showEllipsisBefore() {
      return this.visiblePages.length > 0 && this.visiblePages[0] > 2
    },
    // 是否显示省略号（后）
    showEllipsisAfter() {
      return this.visiblePages.length > 0 && this.visiblePages[this.visiblePages.length - 1] < this.totalPages - 1
    },
    // 是否显示最后一页
    showLastPage() {
      return this.visiblePages.length > 0 && this.visiblePages[this.visiblePages.length - 1] < this.totalPages
    }
  },
  watch: {
    // 监听外部pageSize变化
    pageSize: {
      handler(newVal) {
        this.localPageSize = newVal
      },
      immediate: true
    },
    // 监听外部currentPage变化
    currentPage: {
      handler(newVal) {
        this.jumpPage = newVal
      },
      immediate: true
    }
  },
  methods: {
    // 每页条数变化处理
    handleSizeChange(val) {
      this.$emit('sizeChange', val)
    },
    // 页码变化处理
    changePage(page) {
      if (page >= 1 && page <= this.totalPages) {
        this.$emit('currentChange', page) // Element-UI 兼容事件名
        this.$emit('current-page-change', page) // 短横线分隔事件名
        this.$emit('currentPageChange', page) // 驼峰式事件名，兼容现有使用
      }
    },
    // 跳页处理
    handleJumpPage() {
      let page = parseInt(this.jumpPage)
      if (isNaN(page)) {
        page = this.currentPage
      }
      page = Math.max(1, Math.min(page, this.totalPages))
      this.jumpPage = page // 更新输入框值
      this.changePage(page)
    }
  }
}
</script>
<style lang="scss" scoped>
.pagenation-box {
  padding: 10px 10px;
  display: flex;
  justify-content: center;
  align-items: center;
  
  .pagination-container {
    display: flex;
    align-items: center;
    gap: 16px;
    
    .total-text {
      font-size: 14px;
      color: #666;
      margin: 0;
    }
    
    .page-sizes {
      .select-wrapper {
        display: flex;
        align-items: center;
        gap: 8px;
        position: relative;
      }
      
      .select-label {
        font-size: 14px;
        color: #666;
        white-space: nowrap;
        margin: 0;
        padding: 0;
      }
      
      .page-size-select {
        width: 120px;
        height: 32px; /* Vuetify dense size */
        padding: 0 12px; /* Adjust padding */
        border: 1px solid rgba(0, 0, 0, 0.23);
        border-radius: 4px;
        font-size: 14px;
        color: rgba(0, 0, 0, 0.87);
        background-color: #fff;
        cursor: pointer;
        transition: all 0.28s cubic-bezier(0.4, 0, 0.2, 1); /* Vuetify transition */
        outline: none;
        appearance: none;
        background-image: url('data:image/svg+xml;charset=utf-8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 width=%2220%22 height=%2220%22%3E%3Cpath fill=%22%23666%22 d=%22M7 10l5 5 5-5z%22/%3E%3C/svg%3E');
        background-repeat: no-repeat;
        background-position: right 8px center;
        background-size: 20px;
        padding-right: 32px;
        font-family: inherit;
        
        &:hover {
          border-color: rgba(0, 0, 0, 0.54);
          background-color: #fafafa;
        }
        
        &:focus {
          border-color: #2196f3;
          box-shadow: 0 0 0 2px rgba(33, 150, 243, 0.2);
          background-color: #fff;
        }
        
        &:active {
          background-color: #f5f5f5;
        }
        
        option {
          padding: 8px 12px;
          font-size: 14px;
          background-color: #fff;
          color: #333;
          cursor: pointer;
          
          &:hover {
            background-color: #f0f4ff;
          }
        }
      }
    }
    
    .pagination-controls {
      display: flex;
      align-items: center;
      gap: 8px;
      
      .page-btn {
        min-width: 36px;
        height: 32px;
        border-radius: 4px;
        font-size: 14px;
        transition: all 0.2s ease;
        
        &:hover:not(:disabled) {
          background-color: rgba(0, 0, 0, 0.05);
        }
        
        &:disabled {
          color: #999;
          cursor: not-allowed;
        }
        
        &.current-page {
          background-color: rgba(33, 150, 243, 0.1);
          font-weight: 500;
        }
      }
      
      .page-numbers {
        display: flex;
        align-items: center;
        gap: 4px;
        
        .ellipsis {
          margin: 0 8px;
          color: #999;
          font-size: 14px;
        }
      }
      
      .page-jumper {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 14px;
        color: #666;
        
        .jump-input {
          width: 80px;
          
          ::v-deep .v-input__control {
            min-height: 32px;
          }
          
          ::v-deep .v-input__slot {
            font-size: 14px;
          }
        }
      }
    }
  }
}

// 响应式设计
@media (max-width: 768px) {
  .pagenation-box {
    flex-direction: column;
    gap: 12px;
    align-items: stretch;
    
    .pagination-container {
      flex-wrap: wrap;
      justify-content: center;
      
      .total-text {
        width: 100%;
        text-align: center;
      }
    }
  }
}
</style>
