<!-- [Element-UI] 使用了 el-pagination 组件 -->
<template>
  <div class="pagenation-box">
    <el-pagination
    :current-page="currentPage" 
    :page-size="pageSize" 
    :total="total" 
    :page-sizes="pageSizes" 
    layout="total, sizes, prev, pager, next, jumper" 
    @size-change="handleSizeChange" 
    @current-change="handleCurrentChange" 
    hide-on-single-page>
    </el-pagination>
  </div>
</template>
<script>
export default {
  name: 'notice',
  props: {
    pageSize: {
      type: Number,
      default: 15,
      required: true
    },
    total: {
      type: Number,
      default: 0,
      required: true
    },
    currentPage: {
      type: Number,
      default: 1,
      required: true
    },
    pageSizes: {
      type: Array,
      default: () => {
        return [5, 10, 15, 20, 25, 50, 100]
      }
    },

  },
  data() {
    return {

    }
  },
  mounted() {

  },
  methods: {
    handleSizeChange(val) {
      this.$emit('sizeChange', val)
    },
    handleCurrentChange(val) {
      this.$emit('currentPageChange', val)
    }
  }
}
</script>
<style lang="scss" scoped>
.pagenation-box {
  padding: 10px 10px;
  display: flex;
  justify-content: flex-end;
}
</style>
