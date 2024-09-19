<template>
  <div></div>
</template>
<script>
import { updateContractContentTb, updateWdTb } from '@/pages/ctt/ht/edit-contract/update-contract-behind';
export default {
  data() {
    return {
	  updateWdTb,
      updateContractContentTb,
      grInfo: JSON.parse(localStorage.getItem("_userinfo")),
      ywdy: null,
      modulesData: null,
      ywxh: this.$route.query.ywxh,
      ywbh: this.$route.query.ywbh,
    };
  },
  async created() {
    if(this.grInfo.zjhm==JSON.parse(this.$route.query.grInfo).zjhm&&this.grInfo.grqch==JSON.parse(this.$route.query.grInfo).grqch){
      if (this.$route.query.ywbh && this.$route.query.ywxh) {
        await this.getYwdyFn(this.ywxh);
        await this.getMoudls(this.ywbh);
        await this.$bit
          .bitFaceSignUpload(this.ywbh, this.ywdy.hddy)
          .then(async (res1) => {
            await this.$loading.hide();
            if(window.baseConfig.versionType.indexOf( '铜陵' ) != -1){//没有城市需要取消签名 暂时用xxx代替
                await this.$http.post('/jgdzqz/hqywqzzt', {
                  ywbh:this.ywbh
                }).then(async response=>{
                  if(response.ywsfxyqz == '是'){
                    //铜陵 开启电子签章则不需要系统签字了
                    if (this.$route.query.signType == 0) {
                    // if(this.ywdy.hddy.sjywmc.indexOf('现房买卖抵')!=-1){
                    //   this.$router.replace('/index')
                    // }else{
                    await this.$bit
                      .ywConfirm(this.ywbh, JSON.parse(this.$route.query.grType))
                      .then(async (res4) => {
                          await this.$confirm('确认成功!',[{
                            text:'知道了',
                            onPress:()=>{
                              this.$router.replace("/index");
                            }
                          }])
                      });
                  }
                  // }
                  //提交管理部门
                  else if (this.$route.query.signType == 1) {
                    if(this.ywdy.hddy.sjywmc.indexOf('现房买卖抵')!=-1||this.ywdy.hddy.sjywmc.indexOf('现房买卖')!=-1){
                      await updateContractContentTb(this.ywbh)
                    }
					if(this.ywdy.hddy.sjywmc.indexOf('补证换证')!=-1 || this.ywdy.hddy.sjywmc.indexOf('存量房主更')!=-1){
						await updateWdTb(this.ywbh);
					}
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
                              await this.$router.replace("/list_history");
                            },
                          },
                        ]);
                      });
                  }
                  //工作人员办理
                  else if (this.$route.query.signType == 2) {
                    this.$router.replace("/index");
                  }
                  }else{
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
                              .ywConfirm(this.ywbh, JSON.parse(this.$route.query.grType))
                              .then(async (res4) => {
                                this.$router.replace("/index");
                              });
                          }
                          // }
                          //提交管理部门
                          else if (this.$route.query.signType == 1) {
                            if(this.ywdy.hddy.sjywmc.indexOf('现房买卖抵')!=-1||this.ywdy.hddy.sjywmc.indexOf('现房买卖')!=-1){
                              await updateContractContentTb(this.ywbh)
                            }
							if(this.ywdy.hddy.sjywmc.indexOf('补证换证')!=-1 || this.ywdy.hddy.sjywmc.indexOf('存量房主更')!=-1){
								await updateWdTb(this.ywbh);
							}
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
                                      await this.$router.replace("/list_history");
                                    },
                                  },
                                ]);
                              });
                          }
                          //工作人员办理
                          else if (this.$route.query.signType == 2) {
                            this.$router.replace("/index");
                          }
                        },
                      },
                    ]);
                  }
                })
            }else{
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
                      .ywConfirm(this.ywbh, JSON.parse(this.$route.query.grType))
                      .then(async (res4) => {
                        this.$router.replace("/index");
                      });
                  }
                  // }
                  //提交管理部门
                  else if (this.$route.query.signType == 1) {
                    if(this.ywdy.hddy.sjywmc.indexOf('现房买卖抵')!=-1||this.ywdy.hddy.sjywmc.indexOf('现房买卖')!=-1){
                      await updateContractContentTb(this.ywbh)
                    }
					if(this.ywdy.hddy.sjywmc.indexOf('补证换证')!=-1 || this.ywdy.hddy.sjywmc.indexOf('存量房主更')!=-1){
						await updateWdTb(this.ywbh);
					}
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
                              await this.$router.replace("/list_history");
                            },
                          },
                        ]);
                      });
                  }
                  //工作人员办理
                  else if (this.$route.query.signType == 2) {
                    this.$router.replace("/index");
                  }
                },
              },
            ]);
            }
          }).catch(err=>{
            this.$router.replace('/index')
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
    }else{
      this.$confirm('您不是业务办理人,无权扫码!',[{
        text:'知道了',
        onPress:()=>{
          this.$router.push('/index')
        }
      }])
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
        console.log(102, this.modulesData);
      });
    },
  },
};
</script>
