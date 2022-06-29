<template>
  <div></div>
</template>
<script>
import { updateContractContentTb } from '@/pages/ctt/ht/edit-contract/update-contract-behind'
export default {
  data() {
    return {
      updateContractContentTb,
      modulesData: null,
      ywdy: null,
      ywbh: '',
      ywxh: '',
    }
  },
  async created() {
    if (this.$route.query.extra) {
      alert(JSON.stringify(this.$route.query))
      let params = JSON.parse(this.$route.query.extra)
      if (this.$route.query.rncResult) {
        //实名认证通过
        if (this.$route.query.rncResult == 2) {
          try{
          params.key.url = params.key.url.replace(/oo/, '#') //特殊字符处理
          params.key.url = params.key.url.replace(/pp/, '&') //特殊字符处理
          this.ywbh = this.getQueryVariable('ywbh', params.key.url)
          this.ywxh = this.getQueryVariable('ywxh', params.key.url)
          }
          catch(err){
            alert(JSON.stringify(err))
          }
          if (this.ywbh && this.ywxh) {
            alert(5)
            await this.getYwdyFn(this.ywxh)
            await this.getMoudls(this.ywbh)
            await this.$bit.signature(this.ywbh).then(async (res) => {
              await this.$confirm('签名成功!', [
                {
                  text: '知道了',
                  onPress: async () => {
                    //业务确认
                    if (params.key.signType == 0) {
                      await this.$bit
                        .ywConfirm(this.ywbh, params.key.grType)
                        .then(async (res) => {
                          //跳回原来页面
                          await this.$confirm('请重新点击分享按钮!', [
                            {
                              text: '知道了',
                              onPress: async () => {
                                this.$router.push(
                                  params.key.url.split('ii/')[1]
                                )
                              },
                            },
                          ])
                        })
                    } else {
                      //业务提交
                      if (
                        this.ywdy.hddy.sjywmc.indexOf('现房买卖抵') != -1 ||
                        this.ywdy.hddy.sjywmc.indexOf('现房买卖') != -1
                      ) {
                        await updateContractContentTb(this.ywbh)
                      }
                      await this.$loading.show()
                      await this.$bit
                        .submitFn(
                          this.modulesData,
                          this.ywxh,
                          this.ywbh,
                          this.ywdy.hddy
                        )
                        .then(async (res) => {
                          await this.$loading.hide()
                          await this.$confirm('提交成功!', [
                            {
                              text: '知道了',
                              onPress: async () => {
                                await this.$bit.router.replace('/list_lsjl')
                              },
                            },
                          ])
                        })
                    }
                  },
                },
              ])
            })
          } else {
            this.$confirm('缺少路由信息!', [
              {
                text: '知道了',
                onPress: () => {
                  this.$router.push('/index')
                },
              },
            ])
          }
        } else {
          //实名认证未通过
          this.$confirm('实名认证未通过!', [
            {
              text: '知道了',
              onPress: () => {
                this.$router.push('/index')
              },
            },
          ])
        }
      } else {
        this.$confirm('认证信息不存在!', [
          {
            text: '知道了',
            onPress: () => {
              this.$router.push('/index')
            },
          },
        ])
      }
    } else {
      this.$confirm('路由信息不存在!', [
        {
          text: '知道了',
          onPress: () => {
            this.$router.push('/index')
          },
        },
      ])
    }
  },
  methods: {
    async getMoudls(ywbh) {
      await this.$api.queryDetailData({ ywbh: ywbh }).then(async (res) => {
        this.modulesData = await this.$bit.modulesDataFn(res)
      })
    },
    async getYwdyFn(ywxh) {
      await this.$api
        .getYwdy({ ywmcxh: ywxh })
        .then(async (res) => {
          this.ywdy = res
        })
        .catch(async (err) => {
          await this.$loading.hide()
        })
    },
    //处理url中的参数
    getQueryVariable(variable, url) {
      var query = url.split('?')[1]
      var vars = query.split('&')
      for (var i = 0; i < vars.length; i++) {
        var pair = vars[i].split('=')
        if (pair[0] == variable) {
          return pair[1]
        }
      }
      return false
    },
  },
}

// async created() {
//   if (this.$route.query.ywbh && this.$route.query.ywxh) {
//     await this.getYwdyFn(this.ywxh);
//     await this.getMoudls(this.ywbh);
//     await this.$bit
//       .bitFaceSignUpload(this.ywbh, this.ywdy.hddy)
//       .then(async (res1) => {
//         await this.$loading.hide();
//         await this.$confirm("签名成功!", [
//           {
//             text: "知道了",
//             onPress: async () => {
//               //签字确认
//               if (this.$route.query.signType == 0) {
//                 // if(this.ywdy.hddy.sjywmc.indexOf('现房买卖抵')!=-1){
//                 //   this.$router.replace('/index')
//                 // }else{
//                 await this.$bit
//                   .ywConfirm(this.ywbh, JSON.parse(this.$route.query.grType))
//                   .then(async (res4) => {
//                     this.$router.replace("/index");
//                   });
//               }
//               // }
//               //提交管理部门
//               else if (this.$route.query.signType == 1) {
//                 if(this.ywdy.hddy.sjywmc.indexOf('现房买卖抵')!=-1||this.ywdy.hddy.sjywmc.indexOf('现房买卖')!=-1){
//                   await updateContractContentTb(this.ywbh)
//                 }
//                 await this.$loading.show();
//                 await this.$bit
//                   .submitFn(
//                     this.modulesData,
//                     this.ywxh,
//                     this.ywbh,
//                     this.ywdy.hddy
//                   )
//                   .then(async (res4) => {
//                     await this.$loading.hide();
//                     await this.$confirm("提交成功!", [
//                       {
//                         text: "知道了",
//                         onPress: async () => {
//                           await this.$bit.router.replace("/list_lsjl");
//                         },
//                       },
//                     ]);
//                   });
//               }
//               //工作人员办理
//               else if (this.$route.query.signType == 2) {
//                 this.$router.replace("/index");
//               }
//             },
//           },
//         ]);
//       });
//   } else {
//     this.$confirm(
//       "参数不全.014MDX"[
//         {
//           text: "知道啦",
//         }
//       ]
//     );
//   }
// },
// methods: {
//   async getYwdyFn(ywxh) {
//     await this.$api
//       .getYwdy({ ywmcxh: ywxh })
//       .then(async (res) => {
//         this.ywdy = res;
//       })
//       .catch(async (err) => {
//         await this.$loading.hide();
//       });
//   },
//   async getMoudls(ywbh) {
//     await this.$api.queryDetailData({ ywbh: ywbh }).then(async (res) => {
//       this.modulesData = await this.$bit.modulesDataFn(res);
//       console.log(102, this.modulesData);
//     });
//   },
// }
</script>