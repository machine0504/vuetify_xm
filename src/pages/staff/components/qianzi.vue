<template>
  <div></div>
</template>
<script>
export default {
  data() {
    return {
      grInfo: JSON.parse(localStorage.getItem("_userinfo")),
      ywdy: null,
    };
  },
  async created() {
    if (this.$route.query.ywbh && this.$route.query.ywxh) {
      await this.getYwdyFn(this.$route.query.ywxh);
      await this.$bit.bitKycFn(this.ywdy.hddy,JSON.parse(this.$route.query.grInfo)).then(async (res1) => {
        await this.$bit
          .signature(this.$route.query.ywbh, JSON.parse(this.$route.query.grInfo))
          .then(async (res2) => {
            await this.$loading.hide();
            await this.$confirm("签名成功!", [{ text: "知道了",onPress:()=>{
                this.$router.replace('/index')
            } }]);
          })
          .catch(async (err) => {
            await this.$loading.hide();
            await this.$confirm("签名失败,请重试!", [{ text: "知道了" }]);
          });
      });
    } else {
      this.$confirm(
        "参数不全.014MDX"[
          {
            text: "知道啦",
          }
        ]
      );
    }
  },
  methods: {
    async getYwdyFn(ywxh) {
      await this.$api
        .getYwdy({ ywmcxh: ywxh })
        .then(async (res) => {
          this.ywdy = res;
        })
        .catch(async (err) => {
          await this.$loading.hide();
        });
    },
  },
};
</script>