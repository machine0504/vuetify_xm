<template>
  <div></div>
</template>
<script>
export default {
  data() {
    return {
      grInfo: JSON.parse(localStorage.getItem("_userinfo")),
      ywdy: null,
      modulesData: null,
      ywxh: this.$route.query.ywxh,
      ywbh: this.$route.query.ywbh,
    };
  },
  async created() {
    if (this.$route.query.ywbh && this.$route.query.ywxh) {
      await this.getYwdyFn(this.ywxh);
      await this.getMoudls(this.ywbh);
      await this.$bit
        .bitKycFn(this.ywdy.hddy, JSON.parse(this.$route.query.grInfo))
        .then(async (res1) => {
          await this.$bit
            .signature(this.ywbh, JSON.parse(this.$route.query.grInfo))
            .then(async (res2) => {
              await this.$loading.hide();
              await this.$confirm("签名成功!", [
                {
                  text: "知道了",
                  onPress: async () => {
                    //签字确认
                    if (this.$route.query.signType == 0) {
                      // if(this.ywdy.hddy.sjywmc.indexOf('现房买卖抵')!=-1){
                      //   this.$router.replace('/index')
                      // }else{
                        await this.$bit
                        .ywConfirm(
                            this.ywbh,
                            JSON.parse(this.$route.query.grType)
                        )
                        .then(async (res4) => {
                            this.$router.replace('/index')
                        });
                      }
                    // } 
                    //提交管理部门
                    else if(this.$route.query.signType == 1) {
                      await this.$loading.show();
                      await this.$bit
                        .submitFn(
                          this.modulesData,
                          this.ywxh,
                          this.ywbh,
                          this.ywdy.hddy
                        )
                        .then(async (res4) => {
                          await this.$loading.hide();
                          await this.$confirm("提交成功!", [
                            {
                              text: "知道了",
                              onPress: async () => {
                                await this.$bit.router.replace("/list_lsjl");
                              },
                            },
                          ]);
                        });
                    }
                    //工作人员办理
                    else if(this.$route.query.signType == 2){
                        this.$router.replace('/index')
                    }
                  },
                },
              ]);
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
    async getMoudls(ywbh) {
      await this.$api.queryDetailData({ ywbh: ywbh }).then(async (res) => {
        this.modulesData = await this.$bit.modulesDataFn(res);
        console.log(102,this.modulesData)
      });
    },
  },
};
</script>
