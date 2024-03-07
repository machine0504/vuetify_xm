<template>
  <v-container fluid>
    <v-card style="padding: 16px" v-if="$route.query.ywbh">
      <v-row>
        <v-col cols="12" md="6" lg="4">
          <bit-input
            label="业务编号"
            required
            auto-grow
            :value="$route.query.ywbh"
            disabled
          ></bit-input>
        </v-col>
      </v-row>
    </v-card>
    <template v-if="xz_detail.length > 0">
      <v-card v-for="(item, i) in xz_detail" :key="i" style="padding: 16px">
        <span style="color: orange">
          {{item.sjywmc.indexOf('解除')!=-1?String(i+1)+'、解除限制人员/单位基本信息':String(i+1)+'、限制人员/单位基本信息'}}
        </span>
        <v-row>
          <v-col cols="12" md="6" lg="4">
            <bit-input
              label="理论业务名称"
              required
              auto-grow
              :value="item.llywmc"
              disabled
            ></bit-input>
          </v-col>
          <v-col cols="12" md="6" lg="4">
            <bit-input
              label="实际业务名称"
              required
              auto-grow
              :value="item.sjywmc"
              disabled
            ></bit-input>
          </v-col>
          <v-col cols="12" md="6" lg="4">
            <bit-input
              label="单位全称"
              required
              auto-grow
              :value="item.dwqch"
              disabled
            ></bit-input>
          </v-col>
          <v-col cols="12" md="6" lg="4">
            <bit-input
              label="单位证件号码"
              required
              auto-grow
              :value="item.dwzjhm"
              disabled
            ></bit-input>
          </v-col>
          <v-col cols="12" md="6" lg="4">
            <bit-input
              label="单位序号"
              required
              auto-grow
              :value="item.dwxh"
              disabled
            ></bit-input>
          </v-col>
          <v-col cols="12" md="6" lg="4" v-if="item.grqch">
            <bit-input
              label="个人全称"
              required
              auto-grow
              :value="item.grqch"
              disabled
            ></bit-input>
          </v-col>
          <v-col cols="12" md="6" lg="4" v-if="item.grzjhm">
            <bit-input
              label="个人证件号码"
              required
              auto-grow
              :value="item.grzjhm"
              disabled
            ></bit-input>
          </v-col>
          <v-col cols="12" md="6" lg="4" v-if="item.grxh">
            <bit-input
              label="个人序号"
              required
              auto-grow
              :value="item.grxh"
              disabled
            ></bit-input>
          </v-col>
          <v-col cols="12" md="6" lg="4">
            <bit-input
              label="限制状态"
              required
              auto-grow
              :value="item.zt?'已限制':'未限制'"
              disabled
            ></bit-input>
          </v-col>
          <!-- <v-col cols="12" md="6" lg="4">
            <bit-input
              :label="item.type.indexOf('解除')!=-1?'解除限制开始时间':'限制开始时间'"
              required
              auto-grow
              :value="getYearMonthDay(item.limitStartTime)"
              disabled
            ></bit-input>
          </v-col>
          <v-col cols="12" md="6" lg="4">
            <bit-input
              :label="item.type.indexOf('解除')!=-1?'解除限制结束时间':'限制结束时间'"
              required
              auto-grow
              :value="getYearMonthDay(item.limitEndTime)"
              disabled
            ></bit-input>
          </v-col> -->
          <!-- <template v-if="item.grqch">
            <v-col cols="12" md="6" lg="4">
              <bit-input
                :label="item.sjywmc.indexOf('解除')!=-1?'解除限制人员姓名':'限制人员姓名'"
                required
                auto-grow
                :value="item.grqch"
                disabled
              ></bit-input>
            </v-col>
            <v-col cols="12" md="6" lg="4">
              <bit-input
                :label="item.sjywmc.indexOf('解除')!=-1?'解除限制人员证件号码':'限制人员证件号码'"
                required
                auto-grow
                :value="item.zjhm"
                disabled
              ></bit-input>
            </v-col>
          </template>
          <template v-if="item.type=='单位'||item.type=='解除单位限制'">
            <v-col cols="12" md="6" lg="4">
              <bit-input
                :label="item.type.indexOf('解除')!=-1?'解除限制单位全称':'限制单位全称'"
                required
                auto-grow
                :value="item.limitedUnitInfos.unitName"
                disabled
              ></bit-input>
            </v-col>
            <v-col cols="12" md="6" lg="4">
              <bit-input
                :label="item.type.indexOf('解除')!=-1?'解除限制单位证件号码':'限制单位证件号码'"
                required
                auto-grow
                :value="item.limitedUnitInfos.unitNumber"
                disabled
              ></bit-input>
            </v-col>
          </template> -->
        </v-row>
        <!-- <template v-if="item.type=='个人'||item.type=='解除个人限制'">
          <template
            v-if="item.limitedPersonInfos.limitedBusinessNames.length > 0"
          >
            <span style="color: orange">{{item.type.indexOf('解除')!=-1?'解除限制菜单名称集合':'限制菜单名称集合'}}</span>
            <v-row>
              <v-col
                cols="12"
                md="6"
                lg="4"
                v-for="(val, k) in item.limitedPersonInfos.limitedBusinessNames"
                :key="k"
              >
                <bit-input
                  :label="item.type.indexOf('解除')!=-1?'解除限制菜单名称':'限制菜单名称'"
                  required
                  auto-grow
                  :value="val.hdzsmc"
                  disabled
                ></bit-input>
              </v-col>
            </v-row>
          </template>
        </template>
        <template v-if="item.type=='单位'||item.type=='解除单位限制'">
          <template
            v-if="item.limitedUnitInfos.limitedBusinessNames.length > 0"
          >
            <span style="color: orange">{{item.type.indexOf('解除')!=-1?'解除限制菜单名称集合':'限制菜单名称集合'}}</span>
            <v-row>
              <v-col
                cols="12"
                md="6"
                lg="4"
                v-for="(val, k) in item.limitedUnitInfos.limitedBusinessNames"
                :key="k"
              >
                <bit-input
                  :label="item.type.indexOf('解除')!=-1?'解除限制菜单名称':'限制菜单名称'"
                  required
                  auto-grow
                  :value="val.hdzsmc"
                  disabled
                ></bit-input>
              </v-col>
            </v-row>
          </template>
        </template> -->
      </v-card>
    </template>
    <template v-if="submit_fn">
      <div style="display: flex">
        <!-- <div
          style="
            width: 50%;
            height: 100px;
            display: flex;
            justify-content: center;
            align-items: center;
            flex-direction: column;
          "
        >
          <span style="color: orange; display: block"
            >如需回退步骤,请点击回退按钮</span
          >
          <v-btn color="error" style="diaplay: block" large @click="refuse"
            >回退</v-btn
          >
        </div> -->
        <div
          style="
            width: 100%;
            height: 100px;
            display: flex;
            justify-content: center;
            align-items: center;
            flex-direction: column;
          "
        >
          <span style="color: orange; display: block"
            >核对信息无误,请点击提交按钮</span
          >
          <v-btn
            color="success"
            style="diaplay: block"
            large
            @click="opendialog"
            >提交</v-btn
          >
        </div>
      </div>
    </template>
    <template v-if="js_limit">
      <div
        style="
          width: 100%;
          height: 100px;
          display: flex;
          justify-content: center;
          align-items: center;
          flex-direction: column;
        "
      >
        <span style="color: orange; display: block"
          >如需解除限制此业务,请点击此按钮</span
        >
        <v-btn color="error" style="diaplay: block" large @click="opendialog1"
          >解除限制</v-btn
        >
      </div>
    </template>
    <v-dialog v-model="dialog" max-width="90%">
      <v-card v-if="dialog">
        <v-card-title class="headline">
          填写意见
          <v-btn
            icon
            color="red"
            absolute
            :right="true"
            @click="dialog = !dialog"
          >
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-card-title>
        <v-card-text>
          <v-form ref="form" v-model="valid">
            <text-area-auto-complete
              :rules="validateRules.NOEmpty"
              label="请输入意见内容"
              v-model="yijian"
            />
          </v-form>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="red lighten-4" @click="dialog = false" rounded
            >取消</v-btn
          >
          <v-btn color="blue lighten-4" rounded @click="submit"> 确认 </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <v-dialog v-model="dialog1" max-width="90%">
      <v-card v-if="dialog1">
        <v-card-title class="headline">
          填写原因
          <v-btn
            icon
            color="red"
            absolute
            :right="true"
            @click="dialog1 = !dialog1"
          >
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-card-title>
        <v-card-text>
          <v-form ref="form" v-model="valid">
            <text-area-auto-complete
              :rules="validateRules.NOEmpty"
              label="请填写解除限制原因"
              v-model="yijian"
            />
          </v-form>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="red lighten-4" @click="dialog1 = false" rounded
            >取消</v-btn
          >
          <v-btn color="blue lighten-4" rounded @click="js_limit_fn">
            确认
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>
<script>
import TextAreaAutoComplete from '@/components/history/TextAreaAutoComplete'
import validateRules from '@/common/validate-rules'
export default {
  data() {
    return {
      xz_detail: [],
      submit_fn: false,
      js_limit: false,
      dialog: false,
      dialog1: false,
      yijian: '',
      //校验规则
      validateRules: {
        ...validateRules,
      },
      valid: true,
      submitData: [],
      hddy:null
    }
  },
  components: {
    TextAreaAutoComplete,
  },
  async created() {
    await this.$http.post(`/limit/queryLimitYwDetails`,{
      ywbh:this.$route.query.ywbh
    }).then((res) => {
      if (res) {
        this.xz_detail = res.allYwList
        console.log(555,this.xz_detail)
      }
    })
    await this.getYwdy()
  },
  methods: {
    async getYwdy(){
      await this.$api.getYwdy({
					ywmcxh: this.$route.query.ywxh
				}).then(res => {
          this.hddy=res.hddy
          if (this.$route.query.zt == 0) {
            this.submit_fn = true
          } else if (this.$route.query.zt == 1&&this.hddy.llywmc.indexOf('从业主体管理解除限制')==-1) {
            this.js_limit = true
          }
				})
    },
    // 毫秒转年月日
    getYearMonthDay(time){
      var now=new Date(time)
      var year=String(now.getFullYear());
      var month = String(now.getMonth()+1);
      var date = String(now.getDate());
      var timeval=year+'-'+month+'-'+date
      return timeval
    },
    opendialog() {
      this.dialog = true
    },
    opendialog1() {
      this.dialog1 = true
    },
    refuse() {
      this.$http
        .post('/workflow/back', {
          hdxh: this.$route.query.ywxh,
          ywbh: this.$route.query.ywbh,
          yijian: this.yijian,
        })
        .then((res) => {
          this.dialog = false
          this.$confirm('回退成功', [
            {
              text: '知道了',
              onPress: () => {
                this.$router.replace('/index')
              },
            },
          ])
        })
    },
    submit() {
      this.$refs.form.validate()
      if (this.valid) {
        this.$api
          .submitData({
            hdxh: this.$route.query.ywxh,
            ywbh: this.$route.query.ywbh,
            yijian: this.yijian,
          })
          .then((res) => {
            this.dialog = false
            this.$confirm('提交成功!', [
              {
                text: '知道了',
                onPress: () => {
                  this.$router.push('/index')
                },
              },
            ])
          })
      }
    },
    js_limit_fn() {
      this.$http.post(`/limit/start/secureGrDw`,{
        ywbh:this.$route.query.ywbh,
        optUserId:JSON.parse(localStorage.getItem('_userinfo')).grxh,
        ywxh:'800390'
      })
        .then((res) => {
          this.dialog1=false
          console.log(res)
          if(res){
            this.$api.submitData({ hdxh: '800390', ywbh: res, yijian: this.yijian }).then(res1=>{
              //刷新es
              this.$http.post('/bms/search/exsitYwbhsListToEs',{
                ywbhs:[res]
              }).then(res2=>{
                this.$confirm('提交成功!',[{
                  text:'知道了',
                  onPress:()=>{
                    this.$router.push('/index')
                  }
                }])
              })
            })
          }
        })
    },
  },
}
</script>

