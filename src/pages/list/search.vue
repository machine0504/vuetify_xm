<template>
  <div class="page-search pa-4" v-if="!isLoad">
    <!-- 查询 -->
    <template>
      <div class="search-div">
        <div class="l">
          <v-text-field type="search" class="input-no-border" :placeholder="placeholder" v-model="keyword" @keydown="keydownFn" solo
            single-line hide-details clearable></v-text-field>
        </div>
        <div class="r">
          <v-btn class="mt-2 px-2 mb-2" large color="primary" @click="searchFn">
            <v-icon size="18" style="width: 10px;margin-top: 2px;margin-right: 4px;">mdi-magnify</v-icon>搜索
          </v-btn>
        </div>
      </div>
    </template>
  </div>
</template>
<script>
export default {
  components: {},
  data() {
    return {
      isLoad: false,
      placeholder: "搜索合同编号...",
      keyword: "",
    };
  },
  mounted() { },
  methods: {
    //键盘enter 13
    keydownFn() { },
    //搜索
    searchFn(){
      
    }
  },
};
</script>
<style lang="scss" scoped>
.search-div {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: nowrap;
  padding: 0 15px;
  max-width: 960px;
  margin: 0 auto;
  .l {
    flex: 1;
    border: 2px solid #1867c0;
    border-radius: 5px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: nowrap;
  }
  .r {
    margin-left: 10px;
  }
}
</style>
