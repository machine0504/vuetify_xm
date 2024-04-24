<template>
  <div>
    <v-row class="pa-0 ma-0" v-if="showSearch == 1">
      <v-tabs
        ref="bitTabs"
        v-model="tab"
        class="bit-tabs"
        dark
        center-active
        :centered="false"
        :grow="false"
        :prev-icon="undefined"
        :next-icon="undefined"
        v-if="ywbh"
      >
        <template>
          <v-tab :href="`#tab_hd_1`">
            <span>业务</span>
            <span class="bit-hidden">{{ initTabFn(`tab_hd_1`) }}</span>
          </v-tab>
          <v-tab-item :value="`tab_hd_1`">
            <div class="modules-content">
              <v-card outlined>
                <v-card-text class="pa-1 pb-3 pt-1">
                  <v-row class="pa-0 ma-0">
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input
                        disabled
                        auto-grow
                        label="业务编号"
                        v-model="ywbh"
                      ></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input
                        disabled
                        auto-grow
                        label="业务大类名称"
                        value="房屋权属证明查询"
                      ></bit-input>
                    </v-col>
                    <v-col
                      class="pa-0 px-2"
                      cols="12"
                      sm="12"
                      md="6"
                      lg="4"
                      v-if="versionType.indexOf('铜陵') >= 0"
                    >
                      <bit-select
                        label="查询用途"
                        :items="items"
                        :disabled="disabled"
                        item-text="text"
                        item-value="value"
                        v-model="cxyt"
                      ></bit-select>
                    </v-col>
                    <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="versionType.indexOf('宝鸡')>=0">
                      <bit-select required label="查询范围" :items="rangeArr" :disabled="disabled" item-text="dickey" item-value="dickey" v-model="cxfw"></bit-select>
                    </v-col> -->
                  </v-row>
                </v-card-text>
              </v-card>
            </div>
          </v-tab-item>
        </template>
        <template>
          <v-tab :href="`#tab_yd_gr_1`">
            <span>被查询人</span>
            <span class="bit-hidden">{{ initTabFn(`tab_yd_gr_1`) }}</span>
          </v-tab>
          <v-tab-item :value="`tab_yd_gr_1`">
            <v-row>
              <v-col
                class="pa-0 px-2"
                cols="12"
                sm="12"
                md="12"
                lg="12"
                v-if="!isSelf"
              >
                <div style="float: right">
                  <v-btn
                    class="add-btn px-0"
                    depressed
                    text
                    color="primary"
                    @click="
                      () => {
                        isShow = true;
                      }
                    "
                    style="margin-right: 5px"
                    v-if="!disabled"
                  >
                    上传身份证添加
                  </v-btn>
                  <v-btn
                    title="添加被查询人"
                    class="add-btn px-0"
                    depressed
                    text
                    color="primary"
                    @click="addFn"
                    style="margin-right: 5px"
                    v-if="!disabled"
                  >
                    <v-icon size="36">mdi-plus-circle</v-icon>
                  </v-btn>
                </div>
              </v-col>
            </v-row>
            <v-form ref="tab_yd_gr_1" style="width: 100%">
              <template v-for="(gr, index) in jd_gr">
                <v-col
                  class="pa-0 px-2"
                  cols="12"
                  sm="12"
                  md="12"
                  lg="12"
                  :key="'index_gr' + index"
                >
                  <bit-title
                    :title="isSelf ? '被查询人' : `被查询人` + (+index + 1)"
                  >
                    <template slot="btn" v-if="!disabled">
                      <div class="tool-btn-div">
                        <template>
                          <v-btn
                            title="移除"
                            class="del-btn px-0"
                            depressed
                            text
                            color="error"
                            @click="delFn(gr)"
                            v-if="!isSelf"
                          >
                            <v-icon size="36">mdi-minus-circle</v-icon>
                          </v-btn>
                        </template>
                      </div>
                    </template>
                  </bit-title>
                  <v-row class="pa-0 ma-0 mb-2">
                     <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-select
                        required
                        auto-grow
                        label="查询类型"
                        v-model="cxtype"
                        :items="typeArr"
                        :disabled="disabled || gr.zjhm == grInfo.zjhm"
                        itemValue="dickey"
                        itemText="dicvalue"
                        :rules="formRules.NOEmpty"
                      ></bit-select>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input
                        :required="cxtype=='单位'?true:false"
                        auto-grow
                        label="名称"
                        v-model="gr.grqch"
                        :rules="cxtype=='单位'?formRules.NOEmpty:[]"
                        :disabled="disabled || gr.zjhm == grInfo.zjhm"
                      ></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-select
                        required
                        auto-grow
                        label="证件名称"
                        v-model="gr.zjlb"
                        :items="tempSelectList.zjzl_ty"
                        :disabled="disabled || gr.zjhm == grInfo.zjhm"
                        itemValue="dickey"
                        itemText="dicvalue"
                        :rules="formRules.NOEmpty"
                      ></bit-select>
                    </v-col>
                    <template v-if="gr.zjlb=='居民身份证'">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input
                            :required="cxtype=='个人'?true:false"
                            auto-grow
                            label="证件号码"
                            v-model="gr.zjhm"
                            :disabled="disabled || gr.zjhm == grInfo.zjhm"
                            :rules="cxtype=='个人'?zjhmRules:[]"
                        ></bit-input>
                        </v-col>
                    </template>
                    <template v-else>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input
                            :required="cxtype=='个人'?true:false"
                            auto-grow
                            label="证件号码"
                            v-model="gr.zjhm"
                            :disabled="disabled || gr.zjhm == grInfo.zjhm"
                            :rules="cxtype=='个人'?formRules.NOEmpty:[]"
                        ></bit-input>
                        </v-col>
                    </template>
                    <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-select
                        required
                        auto-grow
                        label="关系"
                        v-model="gr.grlb"
                        :items="relationshipArr"
                        :disabled="disabled || gr.zjhm == grInfo.zjhm"
                        itemValue="dickey"
                        itemText="dicvalue"
                        :rules="formRules.NOEmpty"
                      ></bit-select>
                    </v-col> -->
                  </v-row>
                </v-col>
              </template>
            </v-form>
          </v-tab-item>
        </template>
        <template>
          <v-tab :href="`#tab_zjlb_0`">
            <span>上传资料</span>
            <span class="bit-hidden">{{ initTabFn(`tab_zjlb_0`) }}</span>
          </v-tab>
          <v-tab-item :value="`tab_zjlb_0`" class="tab-up-item">
            <up-load
              ref="uploads"
              class="ml"
              notitle
              :ywbh="ywbh"
              :zjlbData="zjlbData"
              :uploadAble="!disabled"
              :ywxlxh="'ownershipSearch'"
              :sfzupload="false"
            ></up-load>
          </v-tab-item>
        </template>
      </v-tabs>
      <div class="mask" v-if="isShow">
        <div class="idcard-wrap">
          <div class="message" style="position: relative">
            <span class="title">身份证:</span>
            <img
              src="../../assets/close.png"
              alt=""
              width="30"
              height="30"
              style="position: absolute; top: 16px; right: 16px"
              @click="closeYW"
            />
          </div>
          <div>
            <div
              class="upload"
              @click="takePhoto(1)"
              v-if="!imgsrczok"
              data-cy="upload_z"
            >
              <img :src="imgsrcz" alt width="200" height="150" />
            </div>
            <div class="upload" v-else style="position: relative">
              <img v-lazy="imgsrczm" width="200" height="150" class="content" />
              <img
                src="../../assets/delete.png"
                class="delete"
                width="30"
                height="30"
                @click="deleteImgz"
              />
            </div>
            <hr />
            <template>
              <div
                class="upload"
                @click="takePhoto(2)"
                v-if="!imgsrcfok"
                data-cy="upload_f"
              >
                <img :src="imgsrcf" alt width="200" height="150" />
              </div>
              <div class="upload" v-else style="position: relative">
                <img
                  v-lazy="imgsrcfm"
                  width="200"
                  height="150"
                  class="content"
                />
                <img
                  class="delete"
                  src="../../assets/delete.png"
                  width="30"
                  height="30"
                  @click="deleteImgf"
                />
              </div>
            </template>
          </div>
        </div>
        <div class="file-wrap" v-if="dialog">
          <div class="file">
            <span>相册上传</span>
            <input
              type="file"
              @change="uploadFile1($event)"
              title
              class="upload-file"
              ref="inputer"
              :capture="platform ? ios : android"
              accept="image/*"
            />
          </div>
          <div class="file" v-if="cordovash" @click="carmerFold">
            <span>拍照上传</span>
          </div>
        </div>
        <!-- <externalDevices ref="externalDevices" v-show="false"></externalDevices> -->
      </div>
      <btn ref="btn" :btnType="btnType"></btn>
    </v-row>
    <!-- <div v-show='showSearch==0' class='tabBox'>
      <div @click='showSearch=1,isSelf=true,init()' class='cqr box-size'>
        <div class='first-title'>本人查询</div>
        <div class='secnod-title'>默认使用本人信息进行查询</div>
        <div style="background:#017DFA" class='button-content'>下一步</div>
      </div>

      <div v-if="this.versionType.indexOf('宝鸡') == -1" @click='showSearch=1,isSelf=false,init()' class='dlr box-size'>
        <div class='first-title'>非本人查询</div>
        <div class='secnod-title'>需录入产权人姓名、身份证号、关系进行查询</div>
        <div class='button-content'>下一步</div>
      </div>
    </div> -->
  </div>
</template>
<script>
import { formRules } from "@/common/validate-rules.js";
import upLoad from "@/components/uploads/zjdata";
import btn from "@/components/modules/btn";
import { http_no_response } from "@/common/http.js";
export default {
  name: "",
  components: {
    upLoad,
    btn,
  },
  data() {
    return {
      showSearch: 1,
      isSelf: true,
      tab: "tab_zjlb_0",
      tabArr: ["tab_hd_1", "tab_yd_gr_1", "tab_zjlb_0"],
      btnType: {},
      formRules,
      tempSelectList: JSON.parse(this.$bit.storage.getItem("tempSelectList")),
      grInfo: JSON.parse(localStorage.getItem("_userinfo")),
      jd_gr: [],
      ywbh: "",
      hdxh: "",
      disabled: false,
      isappear: false,
      isApFresh: false,
      canShenhe: false,
      versionType: window.baseConfig.versionType,
      isShow: false,
      dqgrInfo: JSON.parse(localStorage.getItem("_userinfo")),
      imgzf: 1, //上传代身份证 1正面 2反面
      imgsrcz: require("../../assets/idcardz.png"),
      imgsrczok: false,
      imgsrczm: null,
      imgsrcf: require("../../assets/idcardf.png"),
      imgsrcfok: false,
      imgsrcfm: null,
      platform: true, //终端判断
      android: "camera",
      ios: false,
      dialog: false,
      cordovash: true,
      valueUrl: "",
      carmerShow: false,
      cxyt: "",
      //是否调用图片合成方法
      mergeImg: true,
      items: [
        { text: "契税缴纳", value: "契税缴纳" },
        { text: "学生入学", value: "学生入学" },
        { text: "社会保障", value: "社会保障" },
        { text: "住房保障", value: "住房保障" },
        { text: "贷款", value: "贷款" },
        { text: "户口迁移", value: "户口迁移" },
        { text: "公积金", value: "公积金" },
        { text: "其他", value: "其他" },
      ],
       relationshipArr: [
          "配偶",
          "子女",
          "本人"
        ],
cxtype:'',
typeArr:[{dickey:'个人',dicvalue:'个人'},{dickey:'单位',dicvalue:'单位'}],
      zjlbData: [],
      rangeArr: [],
      cxfw: "宝鸡市",
      zjhmRules: [...[v => !!v || "身份证不能为空"],...formRules.IDRules],
    };
  },
  created() {
    this.cordovash = this.$app();
    if (/iphone/i.test(navigator.userAgent)) {
      this.platform = true;
    } else if (/Android/i.test(navigator.userAgent)) {
      this.platform = false;
    }
    this.hdxh = this.$route.query.ywxh;
  },
  mounted() {
    if (this.versionType.indexOf("宝鸡") != -1) {
      this.rangeArr = JSON.parse(this.$bit.storage.getItem("allXZQH"))
        .filter((item) => item.dickey == "陕西省")[0]
        .shiList.filter((item1) => item1.dickey == "宝鸡市")[0]
        .qxList.filter(
          (item2) =>
            item2.dicvalue != 610302 &&
            item2.dicvalue != 610303 &&
            item2.dicvalue != 610304 &&
            item2.dicvalue != 610305
        );
      console.log("当前登录信息", this.dqgrInfo);
      if (this.dqgrInfo && this.dqgrInfo.dwinfo) {
        if (this.dqgrInfo.dwinfo.dwqch.indexOf("岐山") != -1) {
          this.cxfw = "岐山县";
        } else if (this.dqgrInfo.dwinfo.dwqch.indexOf("扶风") != -1) {
          this.cxfw = "扶风县";
        } else if (this.dqgrInfo.dwinfo.dwqch.indexOf("眉县") != -1) {
          this.cxfw = "眉县";
        } else if (this.dqgrInfo.dwinfo.dwqch.indexOf("陇县") != -1) {
          this.cxfw = "陇县";
        } else if (this.dqgrInfo.dwinfo.dwqch.indexOf("千阳") != -1) {
          this.cxfw = "千阳县";
        } else if (this.dqgrInfo.dwinfo.dwqch.indexOf("麟游") != -1) {
          this.cxfw = "麟游县";
        } else if (this.dqgrInfo.dwinfo.dwqch.indexOf("凤县") != -1) {
          this.cxfw = "凤县";
        } else if (this.dqgrInfo.dwinfo.dwqch.indexOf("太白") != -1) {
          this.cxfw = "太白县";
        }
      }
    }
    if (this.$route.query.ywbh) {
      this.init();
    } else if (this.grInfo.dwinfo.dwlb.indexOf("有房家庭") == -1) {
      this.showSearch = 1;
      this.isSelf = false;
      this.init();
    } else {
      this.init();
    }
  },
  methods: {
    //初始化tab
    initTabFn(refTab) {
      if (this.tabArr.indexOf(refTab) == -1) {
        this.tabArr.push(refTab);
      }
      return "";
    },
    async init() {
      if (this.$route.query.ywbh) {
        this.ywbh = this.$route.query.ywbh;
        this.$api.queryDetailData({ ywbh: this.ywbh }).then((res) => {
          if (res.hd.hdmc == "申请") {
            this.canShenhe = true;
            this.disabled = false;
          } else if (res.hd.hdmc == "审核") {
            this.canShenhe = false;
            this.disabled = true;
            if (this.grInfo.dwinfo.dwlb.indexOf("资规") != -1||this.grInfo.dwinfo.dwlb.indexOf("住建") != -1) {
              this.isappear = true;
              this.isApFresh = true;
            }
          } else if (res.hd.hdmc == "办结") {
            this.disabled = true;
            if (res.hd.zt == 1) {
              this.isappear = true;
              this.isApFresh = false;
            } else if (res.hd.zt == 0) {
              if (this.grInfo.dwinfo.dwlb.indexOf("资规") != -1||this.grInfo.dwinfo.dwlb.indexOf("住建") != -1) {
                this.isappear = true;
                this.isApFresh = true;
              } else {
                this.isappear = false;
                this.isApFresh = false;
              }
            }
          }
          console.log(551122,res.jd_gr)
          res.jd_gr.forEach((item) => {
            this.jd_gr.push({
              grqch: item.grqch,
              grxh: item.grxh,
              zjlb: item.zjlb,
              zjhm: item.zjhm,
              grlb: item.js,
              sfyx: "1",
            });
          });
          this.showSearch = 1;
          if (
            this.jd_gr.length == 1 &&
            this.jd_gr[0].zjhm == this.grInfo.zjhm
          ) {
            this.isSelf = true;
          } else {
            this.isSelf = false;
          }
          if (this.versionType.indexOf("宝鸡") != -1) {
            this.cxfw = res.hd.sjly;
          } else {
            this.cxyt = res.hd.sjly;
          }
          this.tab = "tab_zjlb_0";
          this.getZjlbFn();
          this.btnTypeFn();
        });
        console.log(89555,this.jd_gr)
      } else {
        if (!this.ywbh) {
          await this.getYwbh();
        }
        if (this.grInfo.dwinfo.dwlb.indexOf("有房家庭") != -1) {
          if (this.isSelf) {
            this.jd_gr.push({
              grqch: this.grInfo.grqch,
              grxh: this.grInfo.grxh,
              zjlb: "居民身份证",
              zjhm: this.grInfo.zjhm,
              sfyx: "1",
              grlb: "本人",
            });
          } else {
            this.jd_gr.push({
              grqch: "",
              grxh: "",
              zjlb: "居民身份证",
              zjhm: "",
              sfyx: "1",
              grlb: "",
            });
          }
        } else {
          this.jd_gr.push({
            grqch: "",
            grxh: "",
            zjlb: "居民身份证",
            zjhm: "",
            sfyx: "1",
            grlb: "",
          });
        }
        this.btnTypeFn();
      }
    },
    async btnTypeFn() {
      this.btnType = {};
      if ((this.canShenhe && !this.disabled) || !this.$route.query.ywbh) {
        if(this.$bit.deviceType=='PC'){
            this.btnType = {
            tip: `请确认以上信息,如实无误!`,
            btns: [
                {
                str: `保存`,
                color: '#FF9652',
                fn: async () => {
                    this.submit()
                }
                },
                {
                str: `查看房屋权属证明`,
                color: '#FF9652',
                fn: async () => {
                    this.seezm()
                }
                },
                {
                str: `提交管理部门审核`,
                color: "#FF9652",
                fn: async () => {
                    this.shenhe();
                },
                },
            ],
            };
        }else{
            this.btnType = {
            tip: `请确认以上信息,如实无误!`,
            btns: [
                {
                str: `保存`,
                color: '#FF9652',
                fn: async () => {
                    this.submit()
                }
                },
                {
                str: `查看`,
                color: '#FF9652',
                fn: async () => {
                    this.seezm()
                }
                },
                {
                str: `提交`,
                color: "#FF9652",
                fn: async () => {
                    this.shenhe();
                },
                },
            ],
            };
        }
      } else if (!this.canShenhe && !this.disabled) {
        this.btnType = {
          tip: `请确认以上信息,如实无误!`,
          btns: [
            {
              str: `提交管理部门审核`,
              color: "#FF9652",
              fn: async () => {
                this.shenhe();
              },
            }
          ],
        };
      } else if (this.isappear) {
        this.btnType = {
          btns: [
            {
              str: `查看房屋权属证明`,
              color: "#FF9652",
              fn: async () => {
                this.printHt();
              },
            },
          ],
        };
      }
    },
    //添加
    addFn() {
      this.jd_gr.unshift({
        grqch: "",
        grxh: "",
        zjlb: "居民身份证",
        zjhm: "",
        sfyx: "1",
        grlb: "",
      });
    },
    //删除
    async delFn(gr) {
      await this.$loading.show();
      if (this.jd_gr.length == 1) {
        this.$message.warning("至少要有一位被查询人!");
        await this.$loading.hide();
        return;
      }
      gr.sfyx = "0";
      this.jd_gr.splice(
        this.jd_gr.findIndex((val) => val.sfyx == "0"),
        1
      );
      await this.$loading.hide();
    },
    seezm(){
        if (!this.formValidateFn()) {
              this.$message.warning('请完善被查询人信息!')
              this.tab = 'tab_yd_gr_1'
              return
        }else{
          if(!this.cxtype){
              this.$message.warning('请完善被查询人信息!')
              this.tab = 'tab_yd_gr_1'
              return
          }
        }
      if (!this.$refs.uploads.validate()) {
        this.tab = 'tab_zjlb_0'
        return
      }
      this.$loading.show()
      this.$http.post('fwqsCxzm/apply', {
        jd_gr: this.jd_gr,
        businessinfo: {},
        glywbh: null,
        hd: {
          sjly: this.versionType.indexOf('宝鸡') != -1 ? this.cxfw : this.cxyt,
        },
        jd_f: null,
        jd_jbr: null,
        jd_ql: {},
        kdxx: [],
        ldgh: [],
        optUserID: null,
        sfcjdyyw: "",
        ssywbh: null,
        tdcrj: [],
        xgr: {},
        yd_f: {},
        yd_gr: [],
        yd_jbr: null,
        yd_ql: {},
        ywbh: this.ywbh,
        ywxh: null,
        zjjg: {},
        zjr: []
      }).then(async res => {
        	await this.$http.post("/v1/business/judgeXtfwqszmCando", {ywbh:this.ywbh}).then(async res => {
				if(res && res.doNextOP && res.doNextOP=="YES"){
					console.log('可提交');
                    await this.$loading.hide();
                    await this.printHt()
				}
			}).catch(async err => {
				await this.$message.error(err);
				await this.$loading.hide();
			});
      })
    },
    submit() {
        if (!this.formValidateFn()) {
              this.$message.warning('请完善被查询人信息!')
              this.tab = 'tab_yd_gr_1'
              return
        }else{
          if(!this.cxtype){
              this.$message.warning('请完善被查询人信息!')
              this.tab = 'tab_yd_gr_1'
              return
          }
        }
        // if(this.cxtype=='个人'){
        //   if(!this.jd_gr[0].zjhm){
        //       this.$message.warning('请完善被查询人信息!')
        //       this.tab = 'tab_yd_gr_1'
        //       return
        //   }
        // }else{
        //   if(!this.jd_gr[0].grqch){
        //       this.$message.warning('请完善被查询人信息!')
        //       this.tab = 'tab_yd_gr_1'
        //       return
        //   }
        // }
      if (!this.$refs.uploads.validate()) {
        this.tab = 'tab_zjlb_0'
        return
      }
      this.$loading.show()
      this.$http.post('fwqsCxzm/apply', {
        jd_gr: this.jd_gr,
        businessinfo: {},
        glywbh: null,
        hd: {
          sjly: this.versionType.indexOf('宝鸡') != -1 ? this.cxfw : this.cxyt,
        },
        jd_f: null,
        jd_jbr: null,
        jd_ql: {},
        kdxx: [],
        ldgh: [],
        optUserID: null,
        sfcjdyyw: "",
        ssywbh: null,
        tdcrj: [],
        xgr: {},
        yd_f: {},
        yd_gr: [],
        yd_jbr: null,
        yd_ql: {},
        ywbh: this.ywbh,
        ywxh: null,
        zjjg: {},
        zjr: []
      }).then(async res => {
		  this.$loading.hide()
		  this.$message.success('保存成功')
		  // await this.$router.push('/list_history')

        // if (this.versionType.indexOf('铜陵') != -1) {
        //   await this.isSpouse()
        // } else {
        
        // }
      })
    },
    //202211.01增加房屋权属证明预览
    async printHt() {
      let url = "";
      await this.$http
        .post("/v1/business/queryPdfForWorkflow", { ywbh: `${this.ywbh}` })
        .then(async (res) => {
          let processHtData = res;
          if (processHtData.length > 0) {
            for (let i = 0; processHtData.length > i; i++) {
              for (let j = 0; processHtData[i].wj.length > j; j++) {
                if (processHtData[i].wj[j].mc == "房屋权属查询证明") {
                  url = processHtData[i].wj[j].lj;
                }
              }
            }
          }
        });
      this.$bit.router.push("/pdf-view", {
        pdfUrl: encodeURIComponent(window.baseConfig.baseUrl + url),
        wjmc: "房屋权属查询证明",
        ywbh: this.ywbh,
        isApFresh: this.isApFresh,
      });
    },
    //生成房屋权属证明
    ywPdfPushTrigger() {
      let pdfUrl = `${window.baseConfig.baseUrl}/export/file/download?id=1640&ywbh=${this.ywbh}&isup=1&wjxh=80&mustupload=true`;
      http_no_response.post(pdfUrl);
    },
    //获取资料上传列表
    async getZjlbFn() {
      this.zjlbData = [];
      await this.$api.getZjList({ ywbh: `${this.ywbh}` }).then(async (res) => {
        //   let obj = res.total.filter(
        //     (item) => item.wjmc.indexOf("房屋权属查询证明") != -1
        //   )[0];
        //   res.total.forEach((item, index) => {
        //     if (item.wjmc.indexOf("房屋权属查询证明") != -1) {
        //       res.total.splice(index, 1);
        //     }
        //   });
        //   if (obj.uploadList.length > 0) {
        //     res.total.push(obj);
        //   }
          this.zjlbData = res.total;
          console.log(4512,this.zjlbData)
          await this.$loading.hide();
          this.tab = "tab_hd_1";
        })
        .catch(async (err) => {
          await this.$loading.hide();
        });
    },
    getYwbh() {
      this.$http
        .post("fwqsCxzm/apply", {
          jd_gr: [],
          businessinfo: {},
          glywbh: null,
          hd: {},
          jd_f: null,
          jd_jbr: null,
          jd_ql: {},
          kdxx: [],
          ldgh: [],
          optUserID: null,
          sfcjdyyw: "",
          ssywbh: null,
          tdcrj: [],
          xgr: {},
          yd_f: {},
          yd_gr: [],
          yd_jbr: null,
          yd_ql: {},
          ywbh: null,
          ywxh: null,
          zjjg: {},
          zjr: [],
        })
        .then((res) => {
          this.ywbh = res.ywbh;
          // this.hdxh = res.ywxh
          this.getZjlbFn();
        });
    },
    async shenhe() {
        if (!this.formValidateFn()) {
              this.$message.warning('请完善被查询人信息!')
              this.tab = 'tab_yd_gr_1'
              return
        }else{
          if(!this.cxtype){
              this.$message.warning('请完善被查询人信息!')
              this.tab = 'tab_yd_gr_1'
              return
          }
        }
      if (!this.$refs.uploads.validate()) {
        this.tab = "tab_zjlb_0";
        return;
      }
      this.$confirm("提交后不可修改，是否继续?", [
        {
          text: "取消",
          onPress: () => {},
        },
        {
          text: "确认",
          onPress: () => {
            this.$loading.show();
            this.$http
              .post("fwqsCxzm/apply", {
                jd_gr: this.jd_gr,
                businessinfo: {},
                glywbh: null,
                hd: {
                  sjly:
                    this.versionType.indexOf("宝鸡") != -1
                      ? this.cxfw
                      : this.cxyt,
                },
                jd_f: null,
                jd_jbr: null,
                jd_ql: {},
                kdxx: [],
                ldgh: [],
                optUserID: null,
                sfcjdyyw: "",
                ssywbh: null,
                tdcrj: [],
                xgr: {},
                yd_f: {},
                yd_gr: [],
                yd_jbr: null,
                yd_ql: {},
                ywbh: this.ywbh,
                ywxh: null,
                zjjg: {},
                zjr: [],
              })
              .then(async (res) => {
                if (this.versionType.indexOf("宝鸡") >= 0) {
                  this.$http
                    .post("/export/bjJtfwxxQuerymxfile", {
                      ywbh: this.ywbh,
                      qx: this.cxfw,
                    })
                    .then(async (res) => {
                      this.$api
                        .submitData({
                          hdxh: this.hdxh,
                          ywbh: this.ywbh,
                          yijian: "同意",
                        })
                        .then((res) => {
                          this.$message.success("提交成功");
                          this.$loading.hide();
                          this.$router.push("/list_history");
                        });
                    });
                } else {
                  this.$api
                    .submitData({
                      hdxh: this.hdxh,
                      ywbh: this.ywbh,
                      yijian: "同意",
                    })
                    .then((res) => {
                      if (this.versionType.indexOf("铜陵") >= 0) {
                        this.ywPdfPushTrigger();
                      }
                      this.$message.success("提交成功");
                      this.$loading.hide();
                      this.$router.push("/list_history");
                    });
                }
              });
          },
        },
      ]);
    },
    isSpouse() {
      let arr = this.jd_gr
        .filter((item) => item.grlb == "本人" || item.grlb == "配偶")
        .map((item) => {
          item.js = item.grlb;
          return item;
        });
      this.$loading.show();
      this.$http
        .post("/fwqsCxzm/verifyMaritalInfo", {
          jtcys: arr,
          ywbh: this.ywbh,
        })
        .then((res) => {
          if (res.sfspo == "是") {
            this.$api
              .submitData({ hdxh: 83005, ywbh: this.ywbh, yijian: "同意" })
              .then((res) => {
                this.$api
                  .submitData({ hdxh: 83006, ywbh: this.ywbh, yijian: "同意" })
                  .then((res) => {
                    this.$api
                      .submitData({
                        hdxh: 83007,
                        ywbh: this.ywbh,
                        yijian: "同意",
                      })
                      .then((res) => {
                        this.$loading.hide();
                        this.$router.push("/list_history");
                      });
                  });
              });
          } else {
            this.$loading.hide();
            this.$router.push(
              "/ownershipSearch?ywbh=" + this.ywbh + "&ywxh=",
              this.hdxh
            );
          }
        })
        .catch(() => {
          this.$loading.hide();
          this.$router.push("/list_history");
        });
    },
    //表单验证
    formValidateFn(validate) {
      if (validate == void 0) {
        validate = false;
      }
      if (validate) {
        return validate;
      } else {
        let returnValidate = true;
        let falseTab = null;
        if (this.tabArr.length > 0) {
          this.tabArr.forEach((val) => {
            if (this.$refs[val] && this.$refs[val].validate) {
              if (!this.$refs[val].validate()) {
                falseTab = falseTab ? falseTab : val;
                returnValidate = false;
              }
            }
            if (this.$refs[val] && this.$refs[val][0] && this.$refs[val][0].validate) {
              if (!this.$refs[val][0].validate()) {
                falseTab = falseTab ? falseTab : val;
                returnValidate = false;
              }
            }
          });
        }
        if (falseTab && !returnValidate && !validate) {
          this.tab = falseTab;
        }
        console.log("表单验证：", returnValidate);
        return returnValidate;
      }
    },
    /*eslint-disable*/
    //关闭窗口
    closeYW() {
      this.isShow = false;
    },
    //拍照
    async GrabImage() {
      return new Promise((resolve, reject) => {
        let params = {
          camidx: this.camidx,
          make_uuid: "0", //是否生成UUID
          image_storage_info: {
            xdpi: "200", //图像 dpi。默认"200"。
            ydpi: "200", //图像 dpi。默认"200"。
            jpg_quality: "72", //图片质量10-100
          },
          image_process_info: {
            cut_type: "0", //切边方式："0"不切边：即不对页面进行裁剪 "1"自动切边：主要针对文档/证件采集时，根据材料边缘进行自动裁剪 "2" 自定义切边 "3" 书刊展平：对曲面书籍进行展平处理。 该功能仅对部分型号提供支持 "4" 人脸切边：对人脸自动进行裁剪
            multi_object: "1", //是否启用多图像输出，默认不启用。当 cut_type 为"1"时，可能会裁剪出多个子图像。此时该参数指示是否同时将这些图像输出，若否，则输出最大的图像。"0"或"false"：不启用,"1"或"true"：启用
            rotate: "0", //旋转角度，必须为 90 的倍数，默认为"0"。
          },
        };
        let url = "http://127.0.0.1:38088/video=grabimage";
        this.$http
          .post(url, params)
          .then((res) => {
            resolve(res);
          })
          .catch((err) => {
            reject(err);
          });
      });
    },
    takePhoto(id) {
      this.imgzf = id;
      //小程序环境
      if (window.__wxjs_environment == "miniprogram") {
        window.bitPlugins.wxChooseImage().then((data) => {
          console.log("wxChooseImage", data);
          this.$bit.dealImage(data, 1400, (dataurl) => {
            this.uploadImg(dataurl);
          });
        });
      } else {
        //判断是否是盐城app
        if (
          window.baseConfig.versionType.indexOf("盐城") != -1 &&
          this.$bit.deviceType == "Mobile" &&
          !this.cordovash
        ) {
          window.bitPlugins.uploadFile().then((data) => {
            data.forEach(async (v) => {
              await this.$bit.dealImage(
                "data:image/jpeg;base64," + v,
                1400,
                (dataurl) => {
                  this.uploadImg(dataurl);
                }
              );
            });
          });
        } else {
          //高拍仪
          if (this.carmerShow) {
            this.GrabImage().then(async (res) => {
              this.carmerData = res.images[0].base64;
              await this.$bit.dealImage(
                "data:image/jpeg;base64," + this.carmerData,
                1400,
                (dataurl) => {
                  this.uploadImg(dataurl);
                }
              );
            });
          } else {
            //盐城一体机高拍仪
            if (
              window.baseConfig.versionType.indexOf("盐城") != -1 &&
              this.$bit.deviceType == "PC" &&
              this.dqgrInfo.dqdwlb.indexOf("资规") != -1
            ) {
              /*王剑峰20220513-003 盐城线下身份证上传图片不清晰 不合并身份证 mergeImg:false*/
              this.mergeImg = false;
              if (this.$refs.externalDevices) {
                this.externalDevices = this.$refs.externalDevices;
                let data = {
                  uuid: this.$bit.uuid(),
                  sysIp: localStorage.getItem("deviceNo"),
                };
                this.externalDevices
                  .gpyRequest1(data)
                  .then((res) => {
                    if (res.length > 1) {
                      this.$confirm("请只拍摄一张", [
                        {
                          text: "知道啦",
                        },
                      ]);
                    } else {
                      this.$bit.dealImage(
                        "data:image/jpeg;base64," + res[0],
                        1400,
                        (dataurl) => {
                          this.uploadImg(dataurl);
                        }
                      );
                    }
                  })
                  .catch((err) => {
                    this.$message.error(err);
                  });
              }
            } else {
              this.dialog = true;
            }
          }
        }
      }
    },
    //相册上传
    uploadFile1(e) {
      this.dialog = false;
      let file = Array.from(e.target.files)[0];
      let reader = new FileReader();
      reader.readAsDataURL(file);
      const that = this;
      reader.onload = function () {
        that.valueUrl = this.result;
        let img = new Image();
        img.src = that.valueUrl;
        if (that.imgzf == 1) {
          that.imgsrczok = true;
          that.imgsrczm = that.valueUrl;
        } else if (that.imgzf == 2) {
          that.imgsrcfok = true;
          that.imgsrcfm = that.valueUrl;
        }
        img.onload = function () {
          if (that.imgsrczok && that.imgsrcfok) {
            that.$bit.dealImage(that.imgsrczm, 1400, (imageData) => {
              that.$http
                .post("/idcardorc/idcardOrc", {
                  idcardstr: imageData,
                })
                .then((res) => {
                  if (res) {
                    let isAdded = false;
                    that.jd_gr.forEach((item) => {
                      if (item.zjhm == res.idcard_number.result) {
                        isAdded = true;
                      }
                    });
                    if (isAdded) {
                      that.$message.error("被查询人已存在！");
                      that.imgsrcfm = null;
                      that.imgsrcfok = false;
                      that.imgsrczm = null;
                      that.imgsrczok = false;
                      that.isShow = false;
                    } else {
                      if (res.idcard_number.result == that.grInfo.zjhm) {
                        that.jd_gr.unshift({
                          grqch: res.name.result,
                          grxh: "",
                          zjlb: "居民身份证",
                          zjhm: res.idcard_number.result,
                          sfyx: "1",
                          grlb: "本人",
                        });
                      } else {
                        that.jd_gr.unshift({
                          grqch: res.name.result,
                          grxh: "",
                          zjlb: "居民身份证",
                          zjhm: res.idcard_number.result,
                          sfyx: "1",
                          grlb: "",
                        });
                      }
                      that.$message.success("添加成功!");
                      that.imgsrcfm = null;
                      that.imgsrcfok = false;
                      that.imgsrczm = null;
                      that.imgsrczok = false;
                      that.isShow = false;
                    }
                  } else {
                    that.$message.error(res.msg);
                  }
                });
            });
          }
        };
      };
    },
    //删除图片、pdf
    deleteImgz(e) {
      //阻止冒泡
      e.stopPropagation();
      this.imgsrczok = false;
      this.imgsrczm = null;
    },
    deleteImgf(e) {
      //阻止冒泡
      e.stopPropagation();
      this.imgsrcfok = false;
      this.imgsrcfm = null;
    },
    //拍照上传
    carmerFold() {
      this.dialog = false;
      let cordova = window.cordova;
      const that = this;
      if (cordova) {
        navigator.camera.getPicture(takeSuccess, onFail, {
          quality: 50, //像素质量[0,100]
          destinationType: Camera.DestinationType.DATA_URL,
        });
        //成功回调
        function takeSuccess(imageData) {
          that.$bit.dealImage(
            "data:image/jpeg;base64," + imageData,
            1400,
            (dataurl) => {
              that.uploadImg(dataurl);
            }
          );
        }
        //失败回调
        function onFail(message) {
          that.$message.error("拍照失败.014MDX");
        }
      } else {
        that.$message.error("请在app中进行操作.014MDX");
      }
    },
  },
};
</script>
<style scoped >
.tab-up-item{
    z-index: 9999;
}
.mask {
  width: 100%;
  height: 100%;
  position: fixed;
  z-index: 900;
  left: 0px;
  top: 0px;
  background: rgba(0, 0, 0, 0.2);
}
.idcard-wrap {
  width: 80%;
  max-width: 400px;
  height: auto;
  background-color: #ffffff;
  position: absolute;
  z-index: 1;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  border-radius: 5px;
}
.idcard-wrap .message {
  display: flex;
  align-items: center;
}
.idcard-wrap .message .title {
  margin-left: 10px;
  height: 40px;
  line-height: 40px;
  font-size: 18px;
  font-family: "Courier New", Courier, monospace;
  font-weight: bold;
}
.idcard-wrap .message .btn {
  color: #2196f3;
  font-family: "Courier New", Courier, monospace;
  font-weight: bold;
  font-size: 14px;
  margin-left: 5px;
  height: 40px;
  line-height: 40px;
  outline: none;
}
.closegpy {
  background: #f44336;
  color: #ffffff;
  font-family: "Courier New", Courier, monospace;
  font-weight: bold;
  font-size: 14px;
  text-align: center;
  height: 24px;
  width: 100px;
  line-height: 24px;
  outline: none;
  border-radius: 5px;
  margin-left: 50px;
}
.opengpy {
  background: #2196f3;
  color: #ffffff;
  font-family: "Courier New", Courier, monospace;
  font-weight: bold;
  font-size: 14px;
  text-align: center;
  height: 24px;
  width: 100px;
  line-height: 24px;
  outline: none;
  border-radius: 5px;
  margin-left: 50px;
}
.upload {
  margin: 10px 0;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
}
.upload .delete {
  cursor: pointer;
  position: absolute;
  top: 15px;
  left: calc(50% + 50px);
  z-index: 2;
}
.upload-file {
  width: 258px !important;
  height: 56px !important;
  opacity: 0;
  padding-top: 0px !important;
  margin-top: 0px !important;
  z-index: 1;
  cursor: pointer;
  position: absolute;
}
.file-wrap {
  display: flex;
  /* justify-content: space-around; */
  flex-direction: column;
  align-items: center;
  width: 40%;
  max-width: 300px;
  height: auto;
  background-color: #bdbdbd;
  position: absolute;
  z-index: 2;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  border-radius: 5px;
}
.file {
  position: relative;
  display: inline-block;
  background: #ffffff;
  /* border: 1px solid #99d3f5; */
  border-radius: 6px;
  padding: 4px 12px;
  overflow: hidden;
  color: #000;
  font-family: "Franklin Gothic Medium", "Arial Narrow", Arial, sans-serif;
  line-height: 20px;
  margin: 10px 0;
}
.file input {
  position: absolute;
  font-size: 100px;
  right: 0;
  top: 0;
  opacity: 0;
  cursor: pointer;
}
.submit {
  display: flex;
  width: 100%;
  height: 60px;
  justify-content: center;
  align-items: center;
}
.submit .btn {
  background: #2196f3;
  color: #ffffff;
  font-family: "Courier New", Courier, monospace;
  font-weight: bold;
  font-size: 16px;
  text-align: center;
  height: 30px;
  width: 80px;
  line-height: 30px;
  outline: none;
  border-radius: 5px;
}
.yewu-box {
  display: flex;
  padding: 10px 10px;
  flex-direction: column;
  height: 100%;
  box-sizing: border-box;
}
.info-box {
  overflow: hidden;
  overflow-y: scroll;
}
.table-div {
  width: 100%;
  overflow: hidden;
  overflow-y: scroll;
  padding-bottom: 40px;
}
.table-div::-webkit-scrollbar {
  display: none;
}

@media screen and (min-width: 960px) {
  .search-div {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: nowrap;
    flex-direction: column;
    .r {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: nowrap;
      padding: 0 8px;
      margin-bottom: 10px;
      .search-input {
        flex: 2;
        margin-right: 20px;
      }
    }
  }
}
@media screen and (max-width: 959px) {
  .search-div {
    .r {
      text-align: right;
    }
  }
}
.tabBox {
  height: 100%;
  width: 100%;
  display: flex;

  justify-content: space-evenly;
  flex-wrap: wrap;
}
.cqr {
  background: url("../../assets/cq/list/wtcnr.png");
  background-size: 100% 100%;
}
.dlr {
  background: url("../../assets/cq/list/wt_wcn.png");
  background-size: 100% 100%;
}

.box-size {
  cursor: pointer;
}
@media screen and (max-width: 819px) {
  .box-size {
    width: 330px;
    height: 120px;
    margin: auto;
    position: relative;
  }
  .tabBox {
    height: 100%;
    width: 100%;
    display: inline-block;
    margin: auto;
  }
  .first-title {
    position: absolute;
    top: 12px;
    left: 22px;
    font-size: 20px;
    font-weight: bold;
    letter-spacing: 1px;
    font-family: Source Han Sans CN-Bold, Source Han Sans CN;
  }
  .secnod-title {
    position: absolute;
    top: 42px;
    left: 22px;
    font-size: 12px;
    width: 144px;
    height: 26px;
    font-family: Source Han Sans CN-Regular, Source Han Sans CN;
    font-weight: 400;
    color: #999999;
    line-height: 14px;
  }
  .button-content {
    width: 54px;
    height: 22px;
    background: #ff5c5c;
    border-radius: 20px;
    opacity: 1;
    position: absolute;
    top: 80px;
    left: 22px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #ffffff;
    font-size: 12px;
  }
}
@media screen and (min-width: 820px) {
  .box-size {
    width: 358px;
    height: 131px;
    position: relative;
  }
  .first-title {
    position: absolute;
    top: 25px;
    left: 27px;
    font-size: 14px;
    font-weight: 600;
    letter-spacing: 1px;
    font-family: Source Han Sans CN-Bold, Source Han Sans CN;
  }
  .secnod-title {
    position: absolute;
    top: 55px;
    left: 27px;
    font-size: 6px;
    width: 170px;
    height: 20px;
    font-family: Source Han Sans CN-Regular, Source Han Sans CN;
    font-weight: 200;
    color: #999999;
    line-height: 12px;
  }
  .button-content {
    width: 46px;
    height: 16px;
    background: #ff5c5c;
    border-radius: 8.5px 8.5px 8.5px 8.5px;
    opacity: 1;
    position: absolute;
    top: 96px;
    left: 27px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #ffffff;
    font-size: 6px;
  }
}
@media screen and (min-width: 1200px) {
  .box-size {
    width: 525px;
    height: 192px;
  }
  .first-title {
    position: absolute;
    top: 36px;
    left: 40px;
    font-size: 22px;
    font-weight: 600;
    letter-spacing: 1.5px;
    font-family: Source Han Sans CN-Bold, Source Han Sans CN;
  }
  .secnod-title {
    position: absolute;
    top: 80px;
    left: 40px;
    font-size: 10px;
    width: 250px;
    height: 30px;
    font-family: Source Han Sans CN-Regular, Source Han Sans CN;
    font-weight: 250;
    color: #999999;
    line-height: 17.5px;
  }
  .button-content {
    width: 50px;
    height: 20px;
    background: #ff5c5c;
    border-radius: 12.5px 12.5px 12.5px 12.5px;
    opacity: 1;
    position: absolute;
    top: 131px;
    left: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #ffffff;
    font-size: 10px;
  }
}

@media screen and (min-width: 1440px) {
  .box-size {
    width: 630px;
    height: 231px;
  }
  .first-title {
    position: absolute;
    top: 44px;
    left: 47px;
    font-size: 26px;
    font-weight: 600;
    letter-spacing: 2px;
    font-family: Source Han Sans CN-Bold, Source Han Sans CN;
  }
  .secnod-title {
    position: absolute;
    top: 96px;
    left: 47px;
    font-size: 14px;
    width: 300px;
    height: 48px;
    font-family: Source Han Sans CN-Regular, Source Han Sans CN;
    font-weight: 400;
    color: #999999;
    line-height: 21px;
  }
  .button-content {
    width: 60px;
    height: 24px;
    background: #ff5c5c;
    border-radius: 15px 15px 15px 15px;
    opacity: 1;
    position: absolute;
    top: 157px;
    left: 47px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #ffffff;
    font-size: 12px;
  }
}
@media screen and (min-width: 1700px) {
  .box-size {
    width: 840px;
    height: 308px;
    position: relative;
  }
  .first-title {
    position: absolute;
    top: 59px;
    left: 64px;
    font-size: 36px;
    font-weight: 600;
    letter-spacing: 2px;
    font-family: Source Han Sans CN-Bold, Source Han Sans CN;
  }
  .secnod-title {
    position: absolute;
    top: 129px;
    left: 64px;
    font-size: 16px;
    width: 400px;
    height: 48px;
    font-family: Source Han Sans CN-Regular, Source Han Sans CN;
    font-weight: 400;
    color: #999999;
    line-height: 28px;
  }
  .button-content {
    width: 80px;
    height: 32px;
    background: #ff5c5c;
    border-radius: 20px 20px 20px 20px;
    opacity: 1;
    position: absolute;
    top: 210px;
    left: 64px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #ffffff;
  }
}
.bottom-button {
  height: 60px;
  width: 100%;
  display: flex;
  position: fixed;
  bottom: 0px;
  left: 0px;
  justify-content: center;
  align-items: center;
  background: #fff;
}
::v-deep .v-data-table {
  padding-bottom: 80px;
}
</style>