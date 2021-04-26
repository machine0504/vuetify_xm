<!-- 上传资料 -->
<template>
  <div>
    <div class="bit-title">
      <bit-title title="附件资料"></bit-title>
    </div>
    <div
      class="modules-content pt-3"
      v-for="(up, index) in zjlistData"
      :key="index"
    >
      <template v-if="up.wjmc !== '电子签名'">
        <div class="zj-title" style="display: flex; align-items: center">
          <span>{{ up.wjmc }}:</span>
        </div>
        <up-load
          :uploadAble="uploadAble"
          :ywbh="ywbh"
          :wjxh="up.wjxh"
          :wjmc="up.wjmc"
          :imgdata="up.uploadList"
        ></up-load>
      </template>
    </div>
  </div>
</template>
<script>
export default {
  components: {
    upLoad: () => import("@/components/uploads/index"),
  },
  data() {
    return {
      zjlistData: [],
      ywbh: "",
      uploadAble: true,
    };
  },
  created() {
    if (this.$route.query.ywbh) {
      this.ywbh = this.$route.query.ywbh;
      this.getZjlbFn();
    } else {
      this.$confirm("参数缺失.014MDX", [
        {
          text: "知道啦",
        },
      ]);
    }
  },
  watch: {},
  methods: {
    //获取资料上传列表
    async getZjlbFn(callback) {
      this.zjlistData = [];
      await this.$api
        .getZjList({ ywbh: `${this.ywbh}` })
        .then(async (res) => {
          this.zjlistData = res.total;
          if (callback) {
            callback();
          } else {
            await this.$loading.hide();
          }
        })
        .catch(async (err) => {
          await this.$loading.hide();
        });
    },
  },
};
</script>
<style scoped>
.zj-title {
  padding: 0 10px;
  color: #999;
}
</style>