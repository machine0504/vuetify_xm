<template>
  <div class="page-detail" ref="pageDetail">

  </div>
</template>
<script>
import data from './data.json';
export default {
  inject: ['refreshCurrentPageFn', 'hiddenLoadFn'],
  data() {
    return {
      tabArr:[]
    }
  },
  created(){
    this.tabArr = data.data.yqList
  },
  mounted () {
    console.log(this.tabArr)
  }
};
</script>
<style lang="scss" scoped>
.page-detail {
  box-sizing: border-box;
  width: 100%;
  position: fixed;
  z-index: 4;
  top: 60px;
  left: 0;
}
</style>
