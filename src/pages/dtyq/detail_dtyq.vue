<template>
  <div class="page-apply-yuShou" ref="pageZjjg" v-if="!ifShow">
    <div class="step">
      <div>
        <v-tabs v-model="Step" center-active left>
          <v-tabs-slider color="#F6844A"></v-tabs-slider>
          <template v-for="(yq, index) in tabArr">
            <template v-if="yq.yqbt == '附件'">
              <v-tab :key="index" :value="index"
                >{{ index + 1 }}.{{ yq.yqbt }}</v-tab
              >
            </template>
            <template v-if="yq.yqbt != '合同' && yq.yqbt != '附件'">
              <v-tab :key="index" :value="index"
                >{{ index + 1 }}.{{ yq.yqbt }}</v-tab
              >
            </template>
          </template>
        </v-tabs>
      </div>
    </div>
    <div>
      <v-form ref="form_dtbd" lazy-validation>
      <template v-for="(tab, index) in tabArr">
        <template>
          <div class="pa-2" v-show="Step == index" :key="'index' + index">
            <template v-if="tab.yqbt != '附件'">
           
                <template v-if="ywdy">
                  <!-- 页签下的省市区存在不 -->
                  <div class="modules-div" v-if="tab.sm.shengshiqu">
                    <v-card flat>
                      <div class="bit-title">
                        <bit-title title="省、市、区"></bit-title>
                      </div>
                      <div class="modules-content" style="margin-top: 20px">
                        <v-card outlined>
                          <v-card-text class="pa-2 pb-3 pt-1">
                            <add-ress
                              :edit="canEdit"
                              @areaChange="areaChangeFn"
                              :area="{sheng:data.jd_f.sheng,shi:data.jd_f.shi,qx:data.jd_f.qx}"
                            ></add-ress>
                          </v-card-text>
                        </v-card>
                      </div>
                    </v-card>
                  </div>
                  <div class="modules-div">
                    <v-card
                      flat
                      v-for="(fenzu, fenzu_index) in tab.fzxxList"
                      :key="'fenzu' + fenzu_index"
                    >
                      <div class="bit-title">
                        <bit-title
                          v-if="tab.fzxxList.length > 1"
                          :title="fenzu.fzmc"
                        ></bit-title>
                      </div>
                      <template>
                        <!-- 页签下的分组是否允许添加 -->
                        <div
                          class="add-btn-div"
                          v-if="fenzu.sm.add"
                        >
                          <v-btn
                            title="添加"
                            class="add-btn px-0"
                            depressed
                            text
                            color="primary"
                            ><v-icon size="36"  @click="addFenzu(fenzu, tab.fzxxList)">mdi-plus-circle</v-icon></v-btn
                          >
                        </div>
                      </template>
                      <div class="modules-content" style="margin-top: 20px">
                        <v-card outlined>
                          <!-- 页签下的分组是否允许删除 -->
                          <div class="del-btn-div" v-if="fenzu.sm.delete">
                            <v-btn
                              title="移除"
                              class="del-btn"
                              depressed
                              text
                              color="error"
                              ><v-icon
                                size="36"
                                @click="deleteFenzu(fenzu_index, tab.fzxxList)"
                                >mdi-minus-circle</v-icon
                              ></v-btn
                            >
                          </div>
                          <v-card-text class="pa-2 pb-3 pt-1">
                            <v-row class="pa-0 ma-0">
                              <v-col
                                v-for="(zd, zd_index) in fenzu.ziduanList"
                                :key="'zd' + zd_index"
                                class="pa-0 px-2"
                                cols="12"
                                sm="12"
                                md="6"
                                lg="4"
                              >
                                <template v-if="zd.xslx == 'input'">
                                  <bit-input
                                    :disabled="zd.sm.disabled"
                                    :auto-grow="zd.sm.autoGrow"
                                    :append-icon="zd.sm.appendIcon"
                                     @click:append="query(zd.sm.appendstring,fenzu_index)"
                                    :rules="zd.sm.rules"
                                    :clearable="zd.sm.clearable"
                                    :suffix="zd.sm.suffix"
                                    :maxlength="zd.sm.maxlength"
                                    :label="zd.zdzwmc"
                                    v-model="zd.modelVal"
                                    :required='zd.sm.required'
                                  ></bit-input>
                                </template>
                                <template v-if="zd.xslx == 'date'">
                                  <bit-date
                                    :label="zd.zdzwmc"
                                    :auto-grow="zd.sm.autoGrow"
                                    v-model="zd.modelVal"
                                    :clearable="zd.sm.clearable"
                                     :rules="zd.sm.rules"
                                    :today="zd.sm.today"
                                    :disabled="zd.sm.disabled"
                                    :required='zd.sm.required'
                                  ></bit-date>
                                </template>
                                <template v-if="zd.xslx == 'select'">
                                  <bit-select
                                    :label="zd.zdzwmc"
                                    :auto-grow="zd.sm.autoGrow"
                                    v-model="zd.modelVal"
                                    :clearable="zd.sm.clearable"
                                    :disabled="zd.sm.disabled"
                                     :rules="zd.sm.rules"
                                     @change="selectchange(zd,fenzu_index)"
                                    :items="zd.sm.items"
                                    :itemText="zd.sm.itemText"
                                    :itemValue="zd.sm.itemValue"
                                    :required='zd.sm.required'
                                  ></bit-select>
                                </template>
                              </v-col>
                            </v-row>
                          </v-card-text>
                        </v-card>
                      </div>
                    </v-card>
                  </div>
                  <!-- 页签有无特别提示若有请自行添加提示及判断条件，以下为项目管理/幢页签的提示 -->
                  <div class="modules-content" v-if="tab.sm.title">
                    <v-card-text class="pa-2 pb-3 pt-1">
                      <span style="color: forestgreen" ref="sphtml">
                        <p>*本公司承诺：</p>
                        <p>
                          1.住房为成品交付的，交付样板房装修标准及设备清单在售楼处和交付样板房处同步公示，同时在商品房买卖合同中约定和交付标准一致，如发生纠纷，由我公司按合同约定承担法律责任。
                        </p>
                        <p>
                          2.列入“交房即发证”范围的商品屋，在交房前，该商品房符合办理不动产转移登记条件，即我公司已履行完毕该商品房不动产转移登记应当由我公司履行的义务，买受人可在接收房屋的同时办理申请不动产登记。如我公司在具备不动产登记条件前交付房屋的，买受人可以拒绝接受。
                        </p>
                        <p>
                          我公司已认真阅读并理解，并且严格按上述承诺办事，如有违反承诺，自愿承担相应的法律、经济责任。
                        </p>
                      </span>
                    </v-card-text>
                  </div>
                </template>
             
            </template>
            <template v-if="tab.yqbt == '附件'">
              <template v-if="zjlbData.length == 0">
                <div style="margin-top: 24px; font-size: 16px">
                  生成业务编号之后显示上传附件列表
                </div>
              </template>
              <template v-else>
                <up-load :ywbh="ywbh" :zjlbData="zjlbData"></up-load>
              </template>
            </template>
          </div>
        </template>
      </template>
      </v-form>
    </div>
    <!-- 按钮 -->
    <btn v-if="canEdit" ref="btn" :btnType="btnType"></btn>
  </div>
</template>
<script>
// import Vue from "vue";
import { formRules } from "@/common/validate-rules.js";
import { nameExit } from "@/pages/apply/name";
import upLoad from "@/components/uploads/zjdata";
import btn from "@/components/modules/btn";
import addRess from "@/components/address/index.vue";
import { dwgl, saveInfo, queryInfo } from "./savedata.js";
import { peizhi} from "./route.js";
export default {
  components: { upLoad, btn, addRess },
  data() {
    return {
      tabArr: [],
      Step: 0,
      ywdy: null,
      ywbh: null,
      ywxh: null,
      formRules,
      ifShow: true,
      nameExit,
      grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),
      btnType: {},
      zjlbData: [],
      canEdit: true,
      data: { jd_gr: [], jd_f: {}, hd: {} },
      //动态页面页面路由
      dtyqRt:'',

      pianqu:[],
      zipianqu:[],
      jiedaoArr:[],
      isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
    };
  },
  async created() {
    await this.$http.get('/v2/business/redis/getAreaInfo').then(res=>{
        this.pianqu = res.data
        this.pianqu.unshift({key: "无",value:'无'})
    })
    await this.$http.get('/v2/business/redis/getStreetInfo').then(res=>{
        this.jiedaoArr = res
    })
    this.init();
  },
  methods: {
    async init() {
      this.data = await dwgl();
      await this.getYwdy(async () => {
        await this.getdayq(async () => {
          if (this.$route.query.ywbh) {
              //如果ywbh存在 就获取文件上传列表
              this.ywbh=this.$route.query.ywbh
              await this.getfujian(async()=>{
                this.btnTypeFn();
              })
            }else{
               this.btnTypeFn();
            }
        });
      });
    },
    //获取动态页签
    getdayq(callback) {
      this.ifShow = true;
      this.$loading.show();
      this.$api.getDtyq({ ymly: this.dtyqRt}).then((res) => {
        this.tabArr = res.yqList;
        this.tabArr = this.tabArr.sort(this.arrSort("yqsx"));
        this.tabArr.forEach((yq) => {
          //页签sm转json
          if (yq.sm) {
            yq.sm = JSON.parse(yq.sm);
          }
          yq.fzxxList.forEach((fenzu) => {
             //分组sm转json
            if (fenzu.sm) {
              fenzu.sm = JSON.parse(fenzu.sm);
            }
            if (fenzu.ziduanList.length > 0) {
              //字段排序
              fenzu.ziduanList = fenzu.ziduanList.sort(this.arrSort("zdsx"))
              fenzu.ziduanList.forEach((zd) => {
                if (zd.sm) {
                  try{
                     zd.sm = JSON.parse(zd.sm);
                  }catch(e){
                      console.log(zd)
                  }
                  //如果items=[],则引入缓存里的数据字典
                  if (zd.sm.items && zd.sm.items.length == 0) {
                  //给所有字典下拉添加一个请选择的空选项
                    try{
                      if(zd.sm.zd=='pianqu'){
                         zd.sm.items = this.pianqu
                      }else if(zd.sm.zd=='jiedao'){

                      }
                      else{
                          let items = JSON.parse(localStorage.getItem("tempSelectList"))[zd.sm.zd]
                          if(zd.sm.zd!='boolean'){
                               items.unshift({dickey: "无",dicvalue:'无'})
                               zd.sm.items = items
                          }else{
                             
                               zd.sm.items = items
                          }
                      }
                    }catch(e){
                      console.log(zd)
                    }
                  }else if(zd.sm.items && zd.sm.items.length > 0){
                    zd.sm.items.unshift({text: "无",value:'无'})
                  }
                }
                if (zd.sm.disabled == "!canEdit") {
                  zd.sm.disabled = !this.canEdit;
                }
                
              });
            }
           
          });
        });
        this.tabArr.forEach((yq) => {
          if (yq.yqbt == "业务") {
            yq.fzxxList.forEach((fenzu) => {
              fenzu.ziduanList.forEach((zd) => {
                if (zd.zdywmc == "ywmc") {
                  zd.modelVal = nameExit(this.ywdy.ywdy.hdmc);
                } else {
                  if (zd.zdywmc == "ywbh") {
                    if (this.$route.query.ywbh) {
                      zd.modelVal = this.$route.query.ywbh;
                    } else {
                      zd.modelVal = "保存业务后自动回显";
                    }
                  } else {
                    zd.modelVal = this[zd.zdywmc];
                  }
                }
              });
            });
          }
        });
        queryInfo(this.data, this.tabArr);
        this.rulesInit()
        this.ifShow = false;
        this.$loading.hide();
        if (callback) {
          callback();
        }
      });
    },
    //页签排序
    arrSort(key) {
      return function (value1, value2) {
        var val1 = value1[key];
        var val2 = value2[key];
        return val1 - val2;
      };
    },
    //添加分组
    addFenzu(fenzu, fzxx) {
      let arr = JSON.parse(JSON.stringify(fenzu));
      fzxx.push(arr);
      this.$forceUpdate();
    },
    //减少分组
    deleteFenzu(index, fzxx) {
      let len=0
      fzxx.forEach(v=>{
        if(v.sm.delete){
          len++
        }
      })
      if (len > 1) {
        fzxx.splice(index, 1);
        this.$forceUpdate();
      } else {
        this.$confirm("不能再少了!", [
          {
            text: "知道了",
          },
        ]);
      }
    },
     //给所有字段添加验证
    rulesInit(){
     this.tabArr.forEach((yq) => {
          yq.fzxxList.forEach((fenzu) => {
            if (fenzu.ziduanList.length > 0) {
              fenzu.ziduanList.forEach((zd) => {
                if (zd.sm) {
                  if(zd.sm.rules){
                      zd.sm.rules = formRules[zd.sm.rules]
                  }
                }
              });
            }
          });
        });
    },
    //省市区回调
    areaChangeFn(data) {
       if(this.isChongQing){
        this.data.jd_f.sheng = 500000
        this.data.jd_f.shi = 500000
        this.data.jd_f.qx = data.qx
        console.log(data)
        this.jiedaoArr.forEach(item=>{
            if(item.value==data.qx){
                this.tabArr.forEach((yq)=>{
                  yq.fzxxList.forEach(fz=>{
                    fz.ziduanList.forEach(zd=>{
                      if(zd.sm.zd=='jiedao'){
                        console.log(zd)
                        zd.sm.items = item.children
                      }
                    })
                  })
                })
            }
          })
        
      }else{
        this.data.jd_f.sheng = data.sheng;
        this.data.jd_f.shi = data.shi;
        this.data.jd_f.qx = data.qx;
      }
    },
    //获取ywdy
    async getYwdy(callback) {
      await this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(async (res) => {
          this.ywdy = res;
          if (this.ywdy.ywxl.length == 0) {
            this.ywdy.ywxl.push(this.ywdy.ywdy);
          }
          this.selectYwxl = this.ywdy.ywdy.ywdyxh;
          if (this.ywdy.hddy.hdwzh == "首活动" &&this.ywdy.hddy.xtmc == "一体化") {
            this.canEdit = true;
          } else {
            this.canEdit = false;
          }
          this.dtyqRt=await peizhi(res.ywdy.sjywmc)
          if (callback) {
            callback();
          }
        });
    },
    //获取附件列表
    async getfujian(callback) {
      await this.$api.getZjList({ ywbh: this.$route.query.ywbh }).then(async (res) => {
          this.zjlbData = res.total;
          if (callback) {
            callback();
          }
        });
    },
    //按钮判断
    btnTypeFn() {
      //动态设置高度
      this.btnType = {
        tip: "请确认以上信息,如实无误!",
        btns: [
          {
            str: `保存`,
            color: "#FF9652",
            fn: async () => {
              await this.saveFn(()=>{
                  this.$router.push({
                    path: "detail_dtyq_ywbh",
                    query: {
                      ywbh: this.ywbh,
                      ywxh: this.$route.query.ywxh,
                    },
                  });
              });
            },
          },
          {
            str: `提交管理部门`,
            color: "#FF9652",
            fn: async () => {
              await this.submitFn();
            },
          },
        ],
      };
      this.isLoad = false;
      setTimeout(() => {
        let btnHeight = 0;
        if (this.$refs.btn) {
          btnHeight = this.$refs.btn.$el.offsetHeight
            ? this.$refs.btn.$el.offsetHeight
            : 0;
        }
        this.$refs.pageZjjg.style.height = `calc(100% - ${btnHeight + 60}px)`;
        this.loadOnceFn();
      }, 0);
    },
    //初始化将tab标签展示一遍防止元素未渲染
    async loadOnceFn() {
      if (this.tabArr.length > 0) {
        let count = 1;
        let timer = setInterval(async () => {
          await this.$loading.show();
          count++;
          this.tab = `${this.tabArr[count - 1]}`;
          if (count == this.tabArr.length) {
            this.tab = `${this.tabArr[0]}`;
          }
          if (count > this.tabArr.length + 2) {
            clearInterval(timer);
            await this.$loading.hide();
          }
          this.$nextTick(() => {});
        }, 150);
      } else {
      }
    },
    //保存数据
    async saveFn(callback) {
      
      this.$loading.show()
      this.data.ywxh = this.$route.query.ywxh;
      this.data.hd.ywxlxh = this.ywdy.ywdy.ywdyxh;
      saveInfo(this.data, this.tabArr);
      await this.$api.saveData(this.data).then((res) => {
        this.$message.success('保存成功')
        this.ywbh=res
        this.ywxh=this.$route.query.ywxh
        if (callback) {
            callback();
        }
      });
    },
    //提交管理部门
    async submitFn() {
      if(!this.$refs.form_dtbd.validate()){
        this.$message.error('请将信息填写完整后再提交')
        return false
      }
      this.$loading.show()
      this.saveFn(async () => {
        await this.$api
          .submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: "同意" })
          .then(async (res4) => {
            await this.$loading.hide();
            await this.$message.success("提交成功!");
            this.$bit.router.replace("/index");
          });
      });
    },

    //监听片区点击事件
    selectchange(zd,fenzu_index){
         if(zd.zdzwmc=='片区'){
             this.pianqu.forEach(item=>{
               if(item.key==zd.modelVal){
                 this.zipianqu = item.children
               }
             })
              this.tabArr.forEach(yq=>{
                if(yq.yqbt=='项目'){
                  yq.fzxxList[fenzu_index].ziduanList.forEach(item=>{
                    if(item.zdzwmc=='子片区'){
                      item.sm.items = this.zipianqu
                    }
                  })
                }
              })
         }
    },
  
    query(string,fenzu_index){
      if(string=='jzgcsgxkzh'){
          let jzgcsgxkzh = ''
          this.tabArr.forEach(yq=>{
            if(yq.yqbt=='幢'){
               yq.fzxxList[fenzu_index].ziduanList.forEach(zd=>{
                   if(zd.sm.appendstring == 'jzgcsgxkzh'){
                            jzgcsgxkzh = zd.modelVal
                        }
               })
            }
             
          })
          if(jzgcsgxkzh!=''&&jzgcsgxkzh!=null){
                 this.$http.post('/adiAllPost/dsj-zj-jzgcsgxkz',{certificatenumber:jzgcsgxkzh}).then(res=>{
                        if(res.jsdw){
                          this.tabArr.forEach(yq=>{
                            if(yq.yqbt=='幢'){
                               yq.fzxxList[fenzu_index].ziduanList.forEach(zd=>{
                                 if(zd.zdzwmc=='设计单位名称'){
                                      zd.modelVal = res.sjdw
                                  }
                                  if(zd.zdzwmc=='施工单位名称'){
                                      zd.modelVal = res.sgdw
                                  }
                                  if(zd.zdzwmc=='监理单位名称'){
                                    zd.modelVal = res.jldw
                                  }
                                  this.$forceUpdate();
                               })
                            }
                          })
              
                        }else{
                             this.$message.error('该建设工程施工许可证号未查询到数据')
                        }
                        this.$forceUpdate();
                 })
            }else{
                this.$message.error('请先输入建设工程施工许可证号')
            }
      }
      if(string=='zzzjhm'){
          let zzzjhm = ''
          this.tabArr.forEach(yq=>{
              yq.fzxxList.forEach(fenzu=>{
                  if(fenzu.ziduanList.length>0){
                    fenzu.ziduanList.forEach(zd=>{
                      console.log(zd)
                        if(zd.sm.appendstring == 'zzzjhm'){
                          
                            zzzjhm = zd.modelVal
                        }
                    })
                  }
              })
          })
       
          if(zzzjhm!=''&&zzzjhm!=null){
                this.$http.post('/adiAllPost/dsj-zj-qyzzdjzs',{zsbh:zzzjhm}).then(res=>{
                      if(res.JCXX){
                        this.tabArr.forEach(yq=>{
                              yq.fzxxList.forEach(fenzu=>{
                                  if(fenzu.ziduanList.length>0){
                                      
                                    fenzu.ziduanList.forEach(zd=>{
                                        if(zd.zdzwmc=='开发资质等级'){
                                            zd.modelVal = res.YWXX.ZZDJ
                                        }
                                        if(zd.zdzwmc=='资质有效开始日期'){
                                            zd.modelVal = res.JCXX.FZRQ
                                        }
                                          if(zd.zdzwmc=='资质有效结束日期'){
                                            zd.modelVal = res.JCXX.YXJZRQ
                                          }
                                          this.$forceUpdate();
                                    })
                                  }
                              })
                        })
                      }else{
                            this.$message.error('该资质登记证书编号未查询到数据')
                      }
                })
          }else{
              this.$message.error('请先输入开发企业资质登记证书编号')
          }
      }
    }
  },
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
.del-btn-div {
  width: 100%;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-bottom: -16px;
}
.add-btn-div {
  width: 100%;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-top: 16px;
}
//楼盘表的-----
</style>
