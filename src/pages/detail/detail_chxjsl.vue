<template>
  <div class="page-detail" ref="pageDetail" v-if='!isLoad'>
    <v-tabs v-model="tab" center-active left>
      <v-tabs-slider color="#F6844A"></v-tabs-slider>
      <v-tab :value="0">
        <span>业务</span>
      </v-tab>
      <v-tab :value="1">
        <span>开发企业</span>
      </v-tab>
      <v-tab :value="2">
        <span>楼盘表</span>
      </v-tab>
      <v-tab :value="3">
        <span>幢</span>
      </v-tab>
      <v-tab :value="4">
        <span>附件资料</span>
      </v-tab>
    </v-tabs>
    <div class="tab-iten-box" ref="tabBoxRef">
      <div class="tab-content" v-show="tab == 0">
        <v-form ref="submitform" lazy-validation>
          <v-card outlined>
            <v-card-text class="pa-1 pb-3 pt-1">
              <v-row class="pa-0 ma-0">
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-input disabled auto-grow label="业务编号" v-model="ywbht"></bit-input>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-input disabled auto-grow label="业务大类名称" v-model="ywdy.hddy.sjywmc"></bit-input>
                </v-col>
                <v-col v-if="ywdy.hddy.sjywmc.indexOf('注销') < 0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-input :disabled="ywdy.hddy.hdwzh != '首活动'" auto-grow label="说明" v-model="saveInfo.hd.chcgbaxjsm">
                  </bit-input>
                </v-col>
                <v-col v-if="ywdy.hddy.sjywmc.indexOf('注销') >= 0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-input :disabled="ywdy.hddy.hdwzh != '首活动'" auto-grow label="注销原因" v-model="saveInfo.hd.zxyy"
                    :rules="formRules.NOEmpty">
                  </bit-input>
                </v-col>
                <v-col  v-if="ywdy.hddy.sjywmc.indexOf('注销') <0&&isBeiHai&&ywdy.hddy.hdwzh != '首活动'&&grInfo.dwinfo.dwlb.indexOf('住建')!=-1"  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-date
                        label="竣工备案日期"
                        v-model="jgrq"
                        :rules="formRules.NOEmpty"
                        :today="false"
                    ></bit-date>
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>
          <div v-if="ywxh == 15761 && ywdy.hddy.sjywmc.indexOf('注销') < 0" class='info-box-item'>
            <div class='info-title'><span></span>测绘数据重传</div>
            <div class='info-file'>
              <div class='input'>
                <label for='shuju'></label>
                <input type="file" id="shuju" @change="uploadFileExcel($event)"
                  accept=".csv,.fcy, application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" />
              </div>
              <div class='upload-file'>
                <img src="../../assets/add.png" alt />
              </div>
            </div>
          </div>
        </v-form>
      </div>

      <div class="tab-content" v-if="tab == 1">
        <v-card outlined>
          <v-card-text class="pa-1 pb-3 pt-1">
            <v-row class="pa-0 ma-0">
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input v-if="kaifaqiye.grqch!=''&&kaifaqiye.grqch!=null&&kaifaqiye.grqch!=undefined" disabled auto-grow label="开发企业名称" v-model="kaifaqiye.grqch"></bit-input>
                <bit-input v-else disabled auto-grow label="开发企业名称" v-model="kaifaqiye.dwqch"></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input disabled auto-grow label="开发企业证件号码" v-model="kaifaqiye.zjhm"></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input disabled auto-grow label="开发企业证件种类" v-model="kaifaqiye.zjlb"></bit-input>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </div>

      <div class="tab-contenttwo" v-if="tab == 2">
        <v-row class="pa-0 ma-0" v-for="(item, i) in zhlist" :key="i + 'loupan'">
          <lpb :multipleChoice="false" :hddy="ywdy.hddy" :data="$bit.housesGroupFn(item.hlist)" :zl="item.zl" ref="lpb">
          </lpb>
        </v-row>
      </div>
      <div class="tab-content" v-if="tab == 3">
        <v-card v-for="(zh, i) in zhlist" :key="i + 'zhuang'">
          <v-row class="pa-0 ma-0">
            <v-col  v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-select :items="xzqh" item-text="dickey" item-value="dicvalue" disabled auto-grow
                label="区县" v-model="zh.zh_qh"></bit-select>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input disabled auto-grow label="路/街/巷" v-model="zh.ljx"></bit-input>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input disabled auto-grow label="小区/院号" v-model="zh.xqyh"></bit-input>
            </v-col>

            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input disabled auto-grow label="幢名称" v-model="zh.lh"></bit-input>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input disabled auto-grow label="宗地代码" v-model="submitInfo"></bit-input>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input disabled auto-grow label="建筑物基本用途" v-model="zh.jzwjbyt"></bit-input>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input disabled auto-grow label="总层数" v-model="zh.zhzcs"></bit-input>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input disabled auto-grow label="地上层数" v-model="zh.dscs"></bit-input>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input disabled auto-grow label="地下层数" v-model="zh.dxcs"></bit-input>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input disabled auto-grow label="建筑面积" v-model="zh.jzmj"></bit-input>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input disabled auto-grow label="地上面积" v-model="zh.dsmj"></bit-input>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input disabled auto-grow label="地下面积" v-model="zh.dxmj"></bit-input>
            </v-col>
            <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input
                  disabled
                  auto-grow
                  label="幢坐落"
                  v-model="zh.zl"
                ></bit-input>
              </v-col> -->
            <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input label="总套数" v-model='zh.zts' auto-grow disabled></bit-input>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input disabled auto-grow label="建筑结构" v-model="zh.jzjg1"></bit-input>
            </v-col>
            <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-select label="建筑物状态" v-model="zh.jzhwzht" :items="$selectList.jzwzt" item-text="dickey"
                item-value="dicvalue" disabled></bit-select>
            </v-col>
            <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-select label="是否有电梯" v-model="zh.sfydtText" :items="$selectList.boolean" item-text="dickey"
                item-value="dicvalue" disabled></bit-select>
            </v-col>
            <!-- 为上方用地面积 -->
            <!-- <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input label="土地使用权面积" auto-grow disabled  ></bit-input>
              </v-col> -->
            <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input disabled auto-grow label="测绘单位全称" v-model="zh.chdwmc"></bit-input>
            </v-col>
            <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-date label="竣工日期" disabled v-model='zh.jgrq' :today="false"></bit-date>
            </v-col>
            <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-select label="建筑物状态" v-model="zh.jzhwzht" :items="$selectList.jzwzt" item-text="dicvalue"
                item-value="dickey" disabled :noDefault='true'></bit-select>
            </v-col>
          </v-row>
          <div class="bit-title">
            <bit-title title="国有土地使用权证"></bit-title>
          </div>
          <v-row class="pa-0 ma-0">
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input label="证号" disabled v-model="finfo.tdsyzh" clearable auto-grow></bit-input>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input label="土地批准用途" disabled :items="$selectList.tdyt" itemText="dickey" itemValue="dicvalue"
                v-model="finfo.tdyt" clearable></bit-input>
            </v-col>
            <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input label="土地使用权批准面积" auto-grow disabled v-model='finfo.zdmj'></bit-input>
            </v-col>
            <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input label="权证类型" auto-grow disabled v-model='finfo.qllx'></bit-input>
            </v-col>
            <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input label="土地使用权取得方式" auto-grow disabled v-model='finfo.qdfs'></bit-input>
            </v-col>
            <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input label="发证日期" auto-grow disabled v-model='finfo.fzrq'></bit-input>
            </v-col>
            <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-date label="使用权起始日期" disabled v-model='finfo.qsrq' :today="false"></bit-date>
            </v-col>
            <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-date label="使用权终止日期" disabled v-model='finfo.zzrq' :today="false"></bit-date>
            </v-col>
          </v-row>
          <div v-if="isBeiHai" class="bit-title">
            <bit-title title="建设用地规划许可证"></bit-title>
          </div>
          <v-row v-if="isBeiHai" class="pa-0 ma-0">
            <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input label="证号" auto-grow disabled v-model='finfo.jsydghxkzh'></bit-input>
            </v-col>
            <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input label="用地面积" v-model='finfo.ydmj' auto-grow disabled></bit-input>
            </v-col>
          </v-row>
          <!-- 20251107 lz修改建筑面积 -->
          <div v-if="isBeiHai" class="bit-title">
            <bit-title title="建设工程规划许可证"></bit-title>
          </div>
          <v-row v-if="isBeiHai" class="pa-0 ma-0">
            <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input label="证号" auto-grow disabled v-model='finfo.jsgcghxkzh'></bit-input>
            </v-col>
            <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input label="建筑面积" auto-grow disabled v-model='finfo.jzmj'></bit-input>
            </v-col>
            <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input label="规划编号" v-model='zh.lbm' auto-grow disabled></bit-input>
            </v-col>
            <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input label="容积率" auto-grow disabled v-model='finfo.rjl' suffix="%"></bit-input>
            </v-col>
          </v-row>
          <div v-if="isBeiHai" class="bit-title">
            <bit-title title="建筑工程施工许可证"></bit-title>
          </div>
          <v-row v-if="isBeiHai" class="pa-0 ma-0">
            <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input label="证号" auto-grow disabled v-model='finfo.jzgcsgxkzh'></bit-input>
            </v-col>
            <v-col v-if="isBeiHai" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input label="建筑规模" v-model='finfo.xmztz' auto-grow disabled></bit-input>
            </v-col>
          </v-row>
        </v-card>
      </div>
      <div class="content" v-if="tab == 4">
        <div class="info-box-item" v-for="(scwj, index) in wjxh" :key="index + 'scwj'">
          <div class="info-title"><span></span>已上传测绘数据</div>
          <div class="info-file">
            <div class="upload-file">
              <img src="../../assets/excel.jpg" alt @click="exportExclefILE(scwj.wjxh)" />
              <div class="file-title">{{ scwj.wjmc }}</div>
            </div>
          </div>
        </div>
        <up-load :ywbh="ywbht"  :uploadAble="(ywdy.hddy.xtmc == '一体化'&&ywdy.hddy.hdwzh == '首活动')||isXingTai" :zjlbData="zjlbData" :sfzupload="false"></up-load>
      </div>
    </div>
    <div class="bottom-button" v-if="ywdy.hddy.hdwzh == '首活动'">
      <div v-if="ywxh == 15761 && ywdy.hddy.sjywmc.indexOf('注销') < 0">
        <v-btn class="bit-button px-2 mx-2" x-large min-width="90" depressed @click="submitEncodeed" v-if="isTongLing">
          赋码
        </v-btn>
        <v-btn class="bit-button px-2 mx-2" x-large min-width="90" dark color="#FF9652" @click="submitNem">
          提交管理部门审核
        </v-btn>
      </div>
      <div v-else>
        <v-btn class="bit-button px-2 mx-2" x-large min-width="90" dark color="#FF9652" @click="submit">
          提交管理部门审核
        </v-btn>
      </div>
    </div>
    <div class="bottom-button" v-else-if="isBeiHai&&ywdy.hddy.hdwzh != '首活动'&&grInfo.dwinfo.dwlb.indexOf('住建')!=-1">
      <div>
        <v-btn class="bit-button px-2 mx-2" x-large min-width="90" depressed @click="saveDate" >
        保存
        </v-btn>
      </div>
      
    </div>
  </div>
</template>

<script>

import { formRules } from "@/common/validate-rules.js";
import lpb from "@/components/modules/lpb.vue";
import upLoad from "@/components/uploads/zjdata";
import { http_no_response } from '@/common/http'
export default {
  name: "detail_chxjsl",
  components: {
    lpb,
    upLoad,
  },
  data() {
    return {
      jgrq:null,
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      formRules,
      tab: "开发企业",
      ywbh: "",

      yjnr: "",
      listData: [],

      ywbht: "",

      dialogFWXX: false,
      infoObJ: {
        zl: "",
        fwlx: "",
        fwxz: "",
        ghyt: "",
      },
      kaifaqiye: {
        grqch: "",
        zjhm: "",
        zjlb: "",
      },
      hdxh: "",
      wjxh: [],

      submitInfo: {},
      //保存信息
      saveInfo: {},

      isTongLing: window.baseConfig.versionType.indexOf("铜陵") != -1,
      isBeiHai: window.baseConfig.versionType.indexOf("北海") != -1,
      isXingTai: window.baseConfig.versionType.indexOf("邢台") != -1,
      ywxh: "",
      zhlist: [],
      zjlbData: [],
      zxqh: [],

      tipzd: [
        {
          zd: "hdjdydm",
          text: "登记单元代码",
        },
        {
          zd: "zl",
          text: "户坐落",
        },
        {
          zd: "jzjg",
          text: "建筑结构",
        },
        {
          zd: "ghyt",
          text: "规划用途",
        },
        {
          zd: "fwlx",
          text: "房屋类型",
        },
        {
          zd: "fwxz",
          text: "房屋性质",
        },
        {
          zd: "jzmj",
          text: "建筑面积",
        },
        {
          zd: "tnjzmj",
          text: "套内建筑面积",
        },
      ],
      isLoad: true,
      fileFirstName: '',
      fileid: '',
      finfo:{},
    };
  },

  async mounted() {
    console.log('11111')
    this.$loading.show();
    await this.getfujian();
    this.ywbht = this.$route.query.ywbh;
    this.ywxh = this.$route.query.ywxh;
    //获取业务定义
    this.ywdy = await this.$api.getYwdy({ ywmcxh: this.ywxh });

    this.getDetailDataFn();
    this.initExcel(this.ywbht);
    this.ywPdfPushTrigger();
    if(this.ywdy.hddy.sjywmc.indexOf('注销') <0&&this.isBeiHai&&this.ywdy.hddy.hdwzh != '首活动'&&this.grInfo.dwinfo.dwlb.indexOf('住建')!=-1){
      this.$http.post('/businesszy/zh/jgrqIsExist',{ywbh:this.ywbht}).then(res=>{
        this.jgrq = res.jgrq
      })
    }
  },
  methods: {
    saveDate(){
      this.$loading.show()
      this.$http.post('/businesszy/zh/saveJgrq',{ywbh:this.ywbht,jgrq:this.jgrq}).then(res=>{
        this.$loading.hide()
        this.$message.success('保存成功')
      })
    },
    //新增一个excel文件上传功能
    uploadFileExcel(e) {
      let that = this
      let file = Array.from(e.target.files)[0]
      if (file.name.toUpperCase().indexOf(".FCY") > 0 || file.type.split("/")[1].indexOf('sheet') != -1 || file.type.split("/")[1].indexOf('excel') != -1) {
        this.$loading.show()
        let fileType = ''
        let fileFirstName = file.name
        this.fileFirstName = fileFirstName
        this.fileBI = ''
        if (file.type == 'application/vnd.ms-excel') {
          fileType = 'xls'
        } else {
          fileType = 'xlsx'
        }
        let inpos = fileFirstName.toUpperCase().indexOf(".FCY");
        if (inpos > 0) {
          fileType = "mdb";
          fileFirstName = fileFirstName.substring(0, inpos) + ".mdb";
        }
        let reader = new FileReader();
        reader.readAsDataURL(file);    // 解析成base64格式
        reader.onload = function () {
          that.$http.post('/file/excelUpload', {
            excelDate: this.result.split('base64,')[1],
            fileName: fileFirstName,
            suffix: fileType,
            ywbh: this.ywbh
          }).then(res => {
            that.$loading.hide()
            that.fileid = res.wjxh
            that.uploadNew()
          })
        }
      } else {
        this.$message.error("上传格式不正确.014MDX");
      }
    },
    //清用户确认是否上传
    uploadNew() {
      this.$confirm('上传新的测绘成果数据将覆盖掉已经上传的数据,请确认是否覆盖!', [
        { text: '取消', onPress: () => { } },
        {
          text: '确定',
          onPress: () => {
            let form = { uploadFile: this.fileid, ywxh: 15761, syqr: this.saveInfo.jd_gr[0].dwxh, ywbh: this.ywbht }
            this.$http.post('/chcgba/chsjda', form).then(res => {
              this.getDetailDataFn()
            })
          }
        }
      ]);
    },
    fnFlat(arr) {
      let arr1 = [];
      arr.forEach((val) => {
        if (val instanceof Array) {
          arr1 = arr1.concat(this.fnFlat(val));
        } else {
          arr1.push(val);
        }
      });
      return arr1;
    },

    getfujian() {
      return new Promise((reslove, rej) => {
        this.$api
          .getZjList({ ywbh: this.$route.query.ywbh })
          .then(async (res) => {
            this.zjlbData = res.total;
            reslove();
          });
      });
    },
    initExcel(ywbh) {
      this.$http
        .post("/chcgba/ywsjwjhx", {
          ywbh: ywbh,wjlx:'xls'
        })
        .then((res) => {
          this.wjxh = res;
        });
    },
    //根据ywbh获取输出信息
    ywPdfPushTrigger() {
      let pdfUrl = `${window.baseConfig.baseUrl}/export/file/download?isup=1&wjxh=18&id=2800&ywbh=${this.ywbht}&mustupload=true`
      http_no_response.post(pdfUrl)
    },
    //将数据提交给管理部门
    async submitNem() {
      let that = this;
      if (this.$refs.submitform.validate()) {
        if(this.isBeiHai){
          let filelist = await this.$api.getZjList({ ywbh: this.ywbht })
          let fileCheck = {
            isPass:true,
            fileName:[]
          }
          filelist.total.forEach(item=>{
            if(item.sfbc&&item.sfbc==1&&item.uploadList.length<=0){
              fileCheck.isPass = false
              fileCheck.fileName.push(item.wjmc)
            }
          })
          if(!fileCheck.isPass){
            this.$loading.hide( );
                    this.$confirm( `附件未上传完成，请先上传${fileCheck.fileName.toString()}`, [ {
              text: '知道了'
            } ] );
          }
        }
       
        this.$http.post('/v2/business/saveHdInfo',{ywbh:this.ywbht,hd:{...this.saveInfo.hd}})
        this.$http.post("/chcgba/vilidateChBdcdyh", { ywxh: this.hdxh, ywbh: this.ywbht, }).then((res) => {
          that.$http.post("/workflow/submit", { yijian: "同意", hdxh: that.hdxh, ywbh: that.ywbht, })
            .then((res) => {
              that.$message.success("提交成功");
              that.$router.push("/index");
            });
        });
      } else {
        this.tab = 0;
        this.$message.error("必填信息未填写，或格式错误");
      }
    },
    async submit() {
      if (this.$refs.submitform.validate()) {
        this.$loading.show();
        await this.$api.saveData(this.saveInfo)
        this.$loading.show();
        this.$api
          .submitData({
            ywbh: this.$route.query.ywbh,
            yijian: "同意",
            ywxh: this.ywxh,
          })
          .then((res) => {
            this.$message.success("提交成功");
            this.$router.push({ path: "/index" });
          });
      } else {
        this.tab = 0;
        this.$message.error("必填信息未填写，或格式错误");
      }
    },
    exportExclefILE(wjx) {
      this.$http.get("/file/getExcel?wjxh=" + wjx).then((res) => {
        console.log(res);
        if (res.excelDate != null && res.excelDate != undefined) {
          this.saveData(res.excelDate, res.fileName);
        } else {
          this.$message.error("导出文件失败");
        }
      });
    },
    saveData(data, filename) {
      let byteString = atob(data); //base64 解码
      let arrayBuffer = new ArrayBuffer(byteString.length); //创建缓冲数组
      let intArray = new Uint8Array(arrayBuffer); //创建视图
      for (let i = 0; i < byteString.length; i++) {
        intArray[i] = byteString.charCodeAt(i);
      }
      let blob = new Blob([intArray], {
        type: "application/vnd.ms-excel;charset=utf-8;",
      });
      let objectUrl = URL.createObjectURL(blob);
      let aLink = document.createElement("a"); //新添加的  尝试
      let evt = document.createEvent("HTMLEvents");
      evt.initEvent("click", true, true);
      aLink.download = filename; //新添加的  尝试
      aLink.href = objectUrl;
      aLink.click();
      document.body.removeChild(aLink);
    },
    //赋码方法
    submitEncodeed() {
      this.$http
        .post("/chcgba/chcgfm", {
          ywxh: this.hdxh,
          ywbh: this.ywbht,
        })
        .then((res) => {
          this.$message.success("以完成赋码,请提交管理部门");
        });
    },
    showInfo(item) {
      this.infoObJ = item;
      this.dialogFWXX = true;
    },
    getDetailDataFn() {
      this.listData = [];
      this.$api.queryDetailData({ ywbh: this.ywbht }).then((res) => {
        this.saveInfo = res;
        this.kaifaqiye = res.jd_gr[0];
        if (res.jd_f && res.jd_f.zhlist) {
          this.zhlist = res.jd_f.zhlist;
          this.submitInfo = res.jd_f.zddjdydm;
          this.finfo = res.jd_f
        } else {
          this.zhlist = res.yd_f.zhlist;
          this.submitInfo = res.yd_f.zddjdydm;
          this.finfo = res.yd_f
        }
        this.zhlist = res.jd_f.zhlist;
        console.log(  this.finfo)
        this.zhlist.forEach((item) => {
          item.zhzcs = item.dscs + item.dxcs;
          item.zh_qh = (item.zhdjdydm + "").substring(0, 6);
          item.sfydtText = item.sfydt + ''
          if (item.zh_qh + "" == "130521") {
            item.zh_qh = 130500;
          }
        });
        let xaqhArr = JSON.parse(localStorage.getItem("allXZQH"));
        this.xzqh = [];
        xaqhArr.forEach((item) => {
          this.xzqh.push({
            dicvalue: item.dicvalue,
            dickey: item.dickey,
          });
          item.shiList.forEach((shi) => {
            this.xzqh.push({
              dicvalue: shi.dicvalue,
              dickey: shi.dickey,
            });
            shi.qxList.forEach((qx) => {
              this.xzqh.push(qx);
            });
          });
        });

        this.hdxh = res.ywxh;
        this.isLoad = false
        this.$loading.hide();

      });
    },



    //楼盘表方法
  },
};
</script>

<style lang="scss" scoped>
::v-deep .tab-iten-box {
  overflow-y: auto;
}

.page-detail {
  box-sizing: border-box;
  width: 100%;
  position: fixed;
  z-index: 4;
  top: 60px;
  left: 0;
  height: calc(100% - 60px);
}

.bottom-button {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 4;
  background: rgba(255, 255, 255, 0.9);
  box-sizing: border-box;
  border-top: 1px solid rgba(0, 0, 0, 0.02);
  height: 60px;

  div {
    width: 100%;
    height: 100%;
    text-align: center;
    line-height: 60px;
  }
}

.tab-content {
  margin-top: 4px;
  margin-bottom: 8px;
  position: relative;
  padding: 0 10px;
}

.tab-contenttwo {
  margin-top: 4px;
  margin-bottom: 8px;
  position: relative;
  height: 100%;
  width: 100%;
  padding: 0 10px;
}

//楼盘表样式
.ps__rail-x {
  display: block;
  z-index: 99 !important;
  /*大于fixed table 的z-index*/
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
  cursor: pointer;
}

.topClass {
  margin-top: -15px;
}

.choosedFang {
  background-color: #f1f2f3;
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
  height: 26px;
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
  top: 0;
  bottom: 0%;
  left: 0;
  right: 0%;
  z-index: 4;
  font-weight: bold;
  color: #313131;
}

.spanZuoShang {
  position: absolute;
  top: 0;
  bottom: 50%;
  left: 0;
  right: 50%;
  background-color: #ffe7cd !important;
  z-index: 1;
  /* opacity:0.8; */
}

#bbb {
  padding: 0;
  /* margin-top: 15.9px; */
  margin-left: 10px;
  /*  */
  height: 50px;
}

.v-input__control {
  display: inline;
}

.v-input__slot {
  display: inline;
}

.checkBox {
  display: inline;
}

.page-loupanbiao {
  width: 100%;
  height: 100%;
  overflow-x: hidden;
}

.tip-div {
  padding: 0 16px;
  padding-bottom: 12px;
  text-align: center;
  line-height: 20px;

  span {
    display: block;
  }
}

::v-deep .no-gutters {
  height: calc(100% -140px);
  padding: 0px;
}

::v-deep .v-window-item {
  height: 100%;
  padding: 0px !important;
}

::v-deep .v-window__container {
  overflow-y: hidden !important;
  padding: 0px !important;
}

::v-deep .container {
  padding: 0px !important;
}

//楼盘表样式结束

//文件列表样式

.info-box-item {
  height: 172px;
  width: 100%;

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
        left: -10px;
        height: 30px;
        text-align: left;
        font-size: 16px;
        line-height: 30px;
        width: 200px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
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

.v-tab--active {
  background-color: #fff2e8 !important;
  color: #f6844a !important;
}

.tab-iten-box {
  height: calc(100% - 140px);
  margin-top: 5px;
  border-top: 2px solid rgba(0, 0, 0, 0.12);
  padding-top: 5px;
}

.info-file {
  padding: 12px;

  height: 126px;
  box-sizing: border-box;
  position: relative;

  .input {
    position: absolute;
    z-index: 1;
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
    cursor: pointer;

    img {
      width: 100px;
      height: 100px;
    }

    .file-title {
      position: absolute;
      bottom: -30px;
      left: -10px;
      height: 30px;
      text-align: center;
      font-size: 16px;
      line-height: 30px;
      width: 200px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;

      margin-left: 10px;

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
</style>