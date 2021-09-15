<template>
  <div class="page-apply-yuShou" v-if="!ifShow">
    <div class="step">
      <div>
        <v-tabs v-model="Step" center-active left>
          <v-tabs-slider color="#F6844A"></v-tabs-slider>
          <template v-for="(yq,index) in tabArr">
            <template v-if="yq.yqbt=='附件上传'">
              <v-tab :key="index" :value="index" v-if="(ywbh != '')">{{index+1}}.{{yq.yqbt}}</v-tab>
            </template>
            <template v-if="yq.yqbt=='合同'">
              <v-tab :key="index" :value="index" v-if="htwh&&(ywbh != '')">{{index+1}}.{{yq.yqbt}}</v-tab>
            </template>
            <template v-if="yq.yqbt!='合同'&&yq.yqbt!='附件上传'">
              <v-tab :key="index" :value="index">{{index+1}}.{{yq.yqbt}}</v-tab>
            </template>
          </template>
        </v-tabs>
      </div>
    </div>
    <div>
      <template v-for="(tab,index) in tabArr">
        <template>
          <div class="pa-2" v-if="Step == index" :key="'index' + index">
            <v-form ref="form" lazy-validation>
              <template v-if="ywdy">
                <div class="modules-div">
                  <v-card flat v-for="(fenzu,fenzu_index) in tab.fzxxList" :key="'fenzu'+fenzu_index">
                    <div class="bit-title">
                      <bit-title v-if="fenzu.fzmc!=''" :title="fenzu.fzmc"></bit-title>
                    </div>
                    <div class="modules-content" style="margin-top: 20px;">
                      <v-card outlined>
                        <v-card-text class="pa-2 pb-3 pt-1">
                          <v-row class="pa-0 ma-0">
                            <v-col v-for="(zd,zd_index) in fenzu.ziduanList" :key="'zd' + zd_index" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                              <template v-if="zd.xslx=='input'">
                                <bit-input :disabled="zd.sm.disabled" :auto-grow="zd.sm.autoGrow" :append-icon="zd.sm.appendIcon" :rules="zd.sm.rules" :clearable="zd.sm.clearable" :suffix="zd.sm.suffix" :maxlength="zd.sm.maxlength" :label="zd.zdzwmc" v-model="zd.modelVal"></bit-input>
                              </template>
                              <template v-if="zd.xslx=='date'">
                                <bit-date :label="zd.zdzwmc" :auto-grow="zd.sm.autoGrow" v-model="zd.modelVal" :clearable="zd.sm.clearable" :today="zd.sm.today" :disabled="zd.sm.disabled"></bit-date>
                              </template>
                              <template v-if="zd.xslx=='select'">
                                <bit-select :label="zd.zdzwmc" :auto-grow="zd.sm.autoGrow" v-model="zd.modelVal" :clearable="zd.sm.clearable" :disabled="zd.sm.disabled" :items="zd.sm.items" :itemText="zd.sm.itemText" :itemValue="zd.sm.itemValue"></bit-select>
                              </template>
                            </v-col>
                          </v-row>
                        </v-card-text>
                      </v-card>
                    </div>
                  </v-card>
                </div>
              </template>
            </v-form>
          </div>
        </template>
      </template>
    </div>
  </div>
</template>
<script>
import Vue from 'vue'
import { formRules, NOEmpty, mjRulesCanNull } from '@/common/validate-rules.js';
import { nameExit } from '@/pages/apply/name';
import upLoad from '@/components/uploads/zjdata';
import addRess from '@/components/address/index.vue';
import data from './data.json';
import axios from 'axios';
export default {
  // components: { upLoad ,addRess},
  data() {
    return {
      tabArr: [],
      modelData: {},
      Step: 0,
      ywdy: null,
      ywbh: null,
      ywxh: null,
      ifShow: true,
      nameExit,
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      hdjdydm: '',
      danyuanIndex: [],
      allChoose: [],
      //三个角色
      fr: {
        grlb: "法定代表人"
      },
      dlr: {
        grlb: "法定代理人"
      },
      fzr: {
        grlb: "项目负责人",
      },
      kaifaqiye: {},

      //销售方案需要的对象
      dwinfoData: {},

      //物业服务需要
      qqwygl: '',
      wybabm: {
        dwlb: "住建/房管",
        grlb: "住建/房管",
        zjlb: "统一社会信用代码",
        js: "住建/房管"
      },
      wyxpqy: {
        dwlb: "业主委员会",
        grlb: "业主委员会",
        zjlb: "统一社会信用代码",
        js: "住建/房管"
      },
      wyfwqy: {
        dwlb: "物管企业",
        grlb: "物管企业",
        zjlb: "统一社会信用代码",
        js: "住建/房管"
      },
      checkbox: '',

      zjlbData: [],
      canEdit: true,
    }
  },
  async mounted() {
    this.ifShow = true
    this.$loading.show();
    this.ywbh = this.$route.query.ywbh
    if (!this.ywbh) {
      this.$api.getDtyq({ 'ymly': 'detail_dtyq_jghs' }).then(res => {
        console.log(res)
        let arr = res.yqList
        arr.forEach(yq => {
          yq.fzxxList.forEach(fenzu => {
            fenzu.ziduanList.forEach(zd => {
              if (zd.sm) {
                zd.sm = JSON.parse(zd.sm)
              }
              if (zd.sm.disabled == '!canEdit') {
                zd.sm.disabled = !this.canEdit
              }
            })
          })
        })
        this.tabArr = arr
        this.ifShow = false
        this.$loading.hide()
      })
    }
    // this.getfujian()
    await this.getYwdy()
    // await this.getDanwei()
    // await this.init()

  },
  methods: {
    init() {
      //先获取业务定义
      return new Promise((reslove, reject) => {
        this.$loading.show()
        //再获取详情
        this.$api.queryDetailData({ ywbh: this.ywbh }).then(res => {
          this.ywxh = res.ywxh;
          this.ywbh = res.ywbh;
          this.ywData = res
          console.log('aaaaa')
          //开发企业页签数据处理
          let showfzr = false
          let showfr = false
          let showdlr = false
          this.ywData.jd_gr.forEach(item => {
            if (item.qllb == '所有权' && item.js == '出让方') {
              this.kaifaqiye = item
              item.grxx.forEach(itemt => {

                if (itemt.grlb == '法定代表人') {
                  this.fr = itemt
                }
                if (itemt.grlb == '法定代理人') {
                  this.dlr = itemt
                }
                if (itemt.grlb == '项目负责人') {
                  showfzr = true
                  this.fzr = itemt
                }
              })
            }
            if (item.dwlb == '物管企业') {
              this.wyfwqy = item
            }
            if (item.dwlb == '住建/房管') {
              this.wybabm = item
            }
            if (item.dwlb == '业主委员会') {
              this.wyxpqy = item
            }
          })

          //判断是否存在 项目负责人 法定代理人  法定代表人
          if (!showfzr) {
            this.kaifaqiye.grxx.push(this.fzr)
          }
          if (!showfr) {
            this.kaifaqiye.grxx.push(this.fr)
          }
          if (!showdlr) {
            this.kaifaqiye.grxx.push(this.dlr)
          }
          this.$api.getDtyq({ 'ymly': 'detail_dtcs' }).then(res => {
            console.log(res)
            let arr = res.yqList
            arr.forEach(yq => {
              if (yq.yqbt == '业务') {
                yq.fzxxList.forEach(fenzu => {
                  fenzu.ziduanList.forEach(zd => {
                    if (zd.zdywmc == 'ywmc') {
                      zd.modelVal = nameExit(this.ywdy.ywdy.hdmc)
                    } else {
                      zd.modelVal = this[zd.zdywmc]
                    }
                  })
                })
              }
              else if (yq.yqbt == '开发企业') {
                yq.fzxxList.forEach(fenzu => {
                  fenzu.ziduanList.forEach(zd => {
                    if (zd.zdzwmc.indexOf("企业法人代表")) {
                      zd.modelVal = this.fr[zd.zdywmc]
                    } else if (zd.zdzwmc.indexOf("企业委托代理人")) {
                      zd.modelVal = this.dlr[zd.zdywmc]
                    } else if (zd.zdzwmc.indexOf("项目负责人")) {
                      zd.modelVal = this.fzr[zd.zdywmc]
                    } else {
                      zd.modelVal = this.kaifaqiye[zd.zdywmc]
                    }
                    if (zd.sm) {
                      zd.sm = JSON.parse(zd.sm)
                    }
                    if (zd.sm.disabled == '!canEdit') {
                      zd.sm.disabled = !this.canEdit
                    }
                  })
                })
              }
              else if (yq.yqbt == '项目') {
                yq.fzxxList.forEach(fenzu => {
                  if (fenzu.fzmc == "业务") {
                    fenzu.ziduanList.forEach(zd => {
                      if (zd.zdywmc == 'ywmc') {
                        zd.modelVal = nameExit(this.ywdy.ywdy.hdmc)
                      } else {
                        zd.modelVal = this[zd.zdywmc]
                      }
                    })
                  } else {
                    fenzu.ziduanList.forEach(zd => {
                      zd.modelVal = res.jd_f[zd.zdywmc]
                    })
                  }
                })
              }
            })
            this.tabArr = arr
            this.ifShow = false
            this.$loading.hide()
            reslove()
          })
        })
      })

    },
    //获取ywdy
    getYwdy() {
      return new Promise((reslove, reject) => {
        this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(async res => {
          this.ywdy = res;
          if (this.ywdy.ywxl.length == 0) {
            this.ywdy.ywxl.push(this.ywdy.ywdy);
          }
          this.selectYwxl = this.ywdy.ywdy.ywdyxh;
          if (this.ywdy.hddy.hdwzh == '首活动' && this.ywdy.hddy.xtmc == '一体化') {
            this.canEdit = true;
          } else {
            this.canEdit = false;
          }
          reslove()
        })
      })
    },
    //获取单位信息
    getDanwei() {
      return new Promise((reslove, reject) => {
        this.$api.getDwInfo({ dwqch: this.grInfo.dwinfo.dwqch, zjhm: this.grInfo.dwinfo.zjhm ? this.grInfo.dwinfo.zjhm : '' }, { errorHandle: false }).then(res => {
          this.dwinfoData = res ? res : {};
          reslove()
        })
      })
    },
    //获取附件列表
    getfujian() {
      this.$api.getZjList({ ywbh: this.$route.query.ywbh }).then(async res => {
        this.zjlbData = res.total;
      })
    },


    //提交管理部门
    submitFn() {
      this.saveFn(() => {
        this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: '同意' }).then(async res4 => {
          await this.$loading.hide();
          await this.$message.success('提交成功!');
          this.$bit.router.replace('/index');
        })
      })

    },

    async saveFn(callback) {

      //传回调是为了提交管理部门时先执行保存方法
      this.$loading.show()

      //判断是否存在以下三中企业
      let dw = ''
      this.ywData.jd_gr.forEach(item => {
        dw = dw + item.dwlb
      })
      if (dw.indexOf('物管企业') < 0) {
        this.ywData.jd_gr.push(this.wyfwqy)
      }
      if (dw.indexOf('住建/房管') < 0) {
        this.ywData.jd_gr.push(this.wybabm)
      }
      if (dw.indexOf('住建/房管') < 0) {
        this.ywData.jd_gr.push(this.wyxpqy)
      }

      //先修改价格备案情况数据格式
      if (this.$refs.jiagebeian) {
        this.$refs.jiagebeian.savezhuang()
      }
			await this.$api.saveData(this.ywData).then(async res => {
				let httpArr = [];
				if(this.$refs.dyqk&&this.$refs.dyqk.saveYsxkdyxxHttp){
					httpArr.push(this.$refs.dyqk.saveYsxkdyxxHttp())
				}
				if(this.$refs.zjjg&&this.$refs.zjjg.saveYsxkzjjgHttp){
					httpArr.push(this.$refs.zjjg.saveYsxkzjjgHttp())
				}
				if(httpArr.length>0){
					this.$http.all(httpArr).then(async resArr=>{
						if(typeof callback === "function"){
							callback()
						}else{
							this.ifShow = true
							this.init()
						}
					}).catch(async err=>{
						await this.$loading.hide();
					})
				}else{
					if(typeof callback === "function"){
						callback()
					}else{
						this.ifShow = true
						this.init()
					}
				}				
			})
    },
  }
};
</script>
<style lang="scss">
.page-apply-yuShou {
  .classbts {
    position: fixed;
    margin-left: auto;
    margin-right: auto;
    width: 100%;
    bottom: 0px;
  }
  overflow-y: scroll;
  margin-top: 30px;
  margin-bottom: 100px;
  background-color: white;
  font-size: 14px;
  .modules-content.pt-3 {
    margin-bottom: 20px;
  }
  .modules-content {
    width: 100%;
    margin-top: 4px;
    margin-bottom: 8px;
    position: relative;
  }
  .add-btn {
    min-width: initial !important;
    padding: 0 !important;
    margin-right: 4px;
  }
  .del-btn-div {
    width: 100%;
    display: flex;
    justify-content: flex-end;
    align-items: center;
    margin-bottom: -12px;
  }
  .del-btn {
    position: relative;
    right: 9px;
    top: 2px;
    z-index: 1;
    min-width: initial !important;
    padding: 0 !important;
  }
  .step-tools {
    position: fixed;
    right: 10px;
    bottom: 150px;
    z-index: 4;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    .tool {
      display: flex;
      justify-content: center;
      align-items: center;
      background-image: linear-gradient(to left, #ffc35e, #ffa15b, #fb8633);
      color: #fff;
      width: 50px;
      height: 50px;
      border-radius: 50px;
      overflow: hidden;
      opacity: 0.8;
      position: relative;
      cursor: pointer;
      margin-top: 1px;
    }
    .tool_none {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 50px;
      height: 50px;
      border-radius: 50px;
      overflow: hidden;
      opacity: 0.8;
      position: relative;
      cursor: pointer;
      margin-top: 1px;
    }
    .tool:hover {
      background-image: linear-gradient(to left, #fb8633, #fb8633, #fb8633);
    }
    .tool > i {
      color: #fff;
      font-size: 22px;
    }
  }
  .info-box {
    width: 100%;
    .info-box-item {
      height: 172px;
      width: 100%;
      padding-left: 20px;
      box-sizing: border-box;
      .info-title {
        width: 100%;
        height: 24px;
        span {
          display: inline-block;
          width: 6px;

          height: 13px;
          background-color: #ffb25a;
          margin-right: 8px;
        }
      }
      .info-file {
        padding: 12px;
        margin: 0 40px;

        height: 126px;
        box-sizing: border-box;
        position: relative;
        .input {
          position: absolute;
          z-index: 10;
          left: 12px;
          top: 12px;
          width: 102px;
          height: 102px;
          background: none;
          cursor: pointer;
          input {
            display: none;
          }
          label {
            display: inline-block;
            width: 100%;
            height: 100%;
            cursor: pointer;
          }
        }
        .upload-file {
          width: 102px;
          height: 102px;
          border: 1px dashed #8a8a8a;
          padding-top: 0px;
          box-sizing: border-box;
          margin-top: 0px;
          border-radius: 10px;
          position: relative;
          img {
            width: 100px;
            height: 100px;
          }
          .file-title {
            position: absolute;
            bottom: -30px;
            left: 50%;
            height: 30px;
            text-align: center;
            font-size: 16px;
            line-height: 30px;
            width: 200px;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            transform: translate(-50%, 0);
          }
          .delete-img {
            position: absolute;
            top: -15px;
            right: -15px;
            width: 30px;
            height: 30px;
            cursor: pointer;
          }
        }
      }
    }
  }
  .a-upload {
    width: 150px;
    padding: 4px 10px;
    height: 30px;
    line-height: 20px;
    position: relative;
    cursor: pointer;
    color: #888;
    background: rgb(241, 242, 243);
    border: 1px solid #ddd;
    border-radius: 4px;
    overflow: hidden;
    display: inline-block;
    text-align: center;
    *display: inline;
    *zoom: 1;
  }

  .a-upload input {
    position: absolute;
    font-size: 100px;
    right: 0;
    top: 0;
    opacity: 0;
    filter: alpha(opacity=0);
    cursor: pointer;
  }

  .a-upload:hover {
    color: #444;
    background: #eee;
    border-color: #ccc;
    text-decoration: none;
  }

  .step {
    position: fixed;
    right: 0px;
    top: 60px;
    z-index: 4;
    width: 100%;
    // height: 60px;
    background-color: #ffffff;
    // padding-top: 9px;
    // padding-left: 8px;
    .title1 {
      color: #545454;
      float: left;
      margin-right: 20px;
      margin-top: 5px;
    }
    .step_1 {
      float: left;
      width: 80px;
      margin-left: -40px;
    }
    .value {
      margin-left: auto;
      margin-right: auto;
      width: 30px;
      height: 30px;
      border-radius: 30px;
      border: solid 1px #bebebe;
      text-align: center;
      padding-top: 3px;
      color: #bebebe;
    }
    .valuePre {
      margin-left: auto;
      margin-right: auto;
      width: 30px;
      height: 30px;
      border-radius: 30px;
      text-align: center;
      padding-top: 1px;
      background-color: #ffa95b;
      font-size: 18px;
      color: #ffffff;
    }
    .title_1 {
      color: #ffa95b;
      text-align: center;
      margin-top: 4px;
    }
    .v-slide-group__prev {
      display: none !important;
    }
    .v-tab--active {
      background-color: #fff2e8 !important;
      color: #f6844a !important;
    }
  }
}
//楼盘表的-----
.stepper1 {
  .error--text {
    color: rgb(85, 85, 85) !important;
  }
}
.stepperA {
  .v-carousel__item {
    height: auto !important;
    min-height: 80px;
    // max-height:calc(100% - 100px);
    max-height: calc(100vh - 100px);
    // max-height: 400x;
  }
}

.ps__rail-x {
  display: block;
  z-index: 99; /*大于fixed table 的z-index*/
}
.aaa {
  color: #3b8347;
  border: solid 1px #d1d4d6;
  text-align: center;
  background-color: #f56839;
  overflow-x: hidden;
}
.chaoChu {
  white-space: nowrap;
  overflow-x: scroll;
}
.chaoChu_col {
  display: inline-block;
  width: 100px;
  margin-right: 10px;
  margin-top: 12px;
}

.neibu_col {
  position: relative;
  top: 0;
  height: 100%;
  overflow-x: scroll;
  white-space: nowrap;
  padding: 0;
}
.classCard {
  /* background-color: #007ae1!important;
		  color: #000; */
  width: 100px;
  height: 30px;
}
.classCardWu {
  width: 100px;
  height: 26px;
  background-color: #eae9e8 !important;
  border: dashed 1px #abf1ca;
}
.classCardWu2 {
  width: 100px;
  height: 26px;
}
.spanZi {
  position: absolute;
  top: 10%;
  bottom: 0%;
  left: 0;
  right: 0%;
  z-index: 4;
  font-weight: bold;
  color: #313131;
}
.spanZi_jg {
  position: absolute;
  bottom: 10%;
  left: 5%;
  right: 0%;
  z-index: 4;
  font-weight: bold;
  color: #313131;
}

.spanIcon {
  position: absolute;
  left: 0%;
  z-index: 5;
}
#bbb {
  padding: 0;
  //   margin-top: 15.9px;
  margin-left: 10px;
  /*  */
  height: 50px;
}
.checkBox {
  display: inline;
}
//楼盘表的-----
</style>
