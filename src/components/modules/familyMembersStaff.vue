<template>
  <v-col class="pa-0 px-2 pt-3" cols="12" sm="12" md="12" lg="12">
    <v-form ref="form_family_members_staff" lazy-validation v-model="valid">
      <v-card outlined>
        <v-card-text class="pa-2 pb-3 pt-0">
          <bit-title title="家庭成员" tip="(配偶及未满18周岁子女)">
          </bit-title>
          <span class="tip-span">根据税务部门要求,请如实填写您的配偶及未满18周岁子女信息,否则将承担相应法律责任。更改、添加、删除信息后,请及时保存。</span>
          <v-row class="pa-0 ma-0">
            <!-- 配偶 -->
            <template>
              <template v-if="spouseData.length==0&&canEdit">
                <v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12">
                  <bit-title title="添加配偶">
                    <template slot="btn" v-if="canEdit">
                      <v-btn title="添加" class="add-btn px-0" depressed text color="primary" @click="addSpouseFn">
                        <v-icon size="36">mdi-plus-circle</v-icon>
                      </v-btn>
                    </template>
                  </bit-title>
                </v-col>
              </template>
              <template v-for="(spouse,index) in spouseData">
                <v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12" :key="'index_spouse'+index">
                  <bit-title title="配偶">
                    <span style="font-size:14px;color:rgba(0,0,0,0.6)">
                      (从民政获取<v-btn class="del-btn px-0" depressed text color="primary" @click="updateSpouse">
                        <v-icon size="28">mdi-download-outline</v-icon>
                      </v-btn>)
                    </span>
                    <template slot="btn">
                      <div class="tool-btn-div">
                        <template v-if="externalDevices&&isStaff=='是'&&canEdit">
                          <v-btn title="读卡" class="tool-btn" depressed color="primary" @click="cardOCR(spouse)">读卡</v-btn>
                        </template>
                        <template v-if="canEdit">
                          <v-btn title="移除" class="del-btn px-0" depressed text color="error" @click="delSpouseFn(spouse)">
                            <v-icon size="36">mdi-minus-circle</v-icon>
                          </v-btn>
                        </template>
                      </div>
                    </template>
                  </bit-title>
                  <v-row class="pa-0 ma-0 mb-2">
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input :disabled="!canEdit" required auto-grow label="姓名" v-model="spouse.grqch" :rules="formRules.NOEmpty"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-select :disabled="!canEdit" required auto-grow label="证件名称" v-model="spouse.zjlb" :items="tempSelectList.zjzl_ty" itemValue="dickey" itemText="dicvalue" :rules="formRules.NOEmpty"></bit-select>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="spouse.zjlb=='居民身份证'">
                      <bit-input :disabled="!canEdit" required auto-grow label="证件号码" v-model="spouse.zjhm" :rules="Idrules"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-else>
                      <bit-input :disabled="!canEdit" required auto-grow label="证件号码" v-model="spouse.zjhm" :rules="formRules.NOEmpty"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input :disabled="!canEdit" :required="canEdit&&isStaff!='是'" auto-grow label="联系电话" v-model="spouse.lxdh" :rules="(canEdit&&isStaff!='是')?formRules.NOEmpty:[]"></bit-input>
                    </v-col>
                  </v-row>
                </v-col>
              </template>
            </template>
            <!-- 未成年子女 -->
            <template>
              <template v-if="canEdit">
                <v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12">
                  <bit-title title="添加未成年子女">
                    <template slot="btn" v-if="canEdit">
                      <v-btn title="添加" class="add-btn px-0 " depressed text color="primary" @click="addChildrenFn">
                        <v-icon size="36">mdi-plus-circle</v-icon>
                      </v-btn>
                    </template>
                  </bit-title>
                </v-col>
              </template>
              <template v-for="(children,index) in childrenData">
                <v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12" :key="'index_children'+index">
                  <bit-title :title="`未成年子女`+(+index+1)">
                    <template slot="btn">
                      <div class="tool-btn-div" v-if="canEdit">
                        <template v-if="externalDevices&&isStaff=='是'">
                          <v-btn title="读卡" class="tool-btn" depressed color="primary" @click="cardOCR(children)">读卡</v-btn>
                        </template>
                        <template>
                          <v-btn title="移除" class="del-btn px-0" depressed text color="error" @click="delChildrenFn(children)">
                            <v-icon size="36">mdi-minus-circle</v-icon>
                          </v-btn>
                        </template>
                      </div>
                    </template>
                  </bit-title>
                  <v-row class="pa-0 ma-0 mb-2">
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input :disabled="!canEdit" required auto-grow label="姓名" v-model="children.grqch" :rules="[...formRules.NOEmpty,...formRules.maxLength(20)]"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-select :disabled="!canEdit" required auto-grow label="证件名称" v-model="children.zjlb" :items="tempSelectList.zjzl_ty" itemValue="dickey" itemText="dicvalue" :rules="formRules.NOEmpty" @change="zjlbChange(children.zjlb)"></bit-select>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input :disabled="!canEdit" required auto-grow label="证件号码" v-model="children.zjhm" :rules="children.zjlb=='居民身份证'?Idrules:formRules.maxLength(50)" @blur="sfzvalidate(children.grqch,children.zjlb,children.zjhm)"></bit-input>
                    </v-col>
                  </v-row>
                </v-col>
              </template>
            </template>
          </v-row>
        </v-card-text>
      </v-card>
    </v-form>
  </v-col>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
export default {
  name: 'familyMembers',
  props: {
    config: {
      type: Object,
      default: () => {
        return {};
      }
    },
    data: {
      type: Object,
      default: () => {
        return {};
      }
    },
    canEdit: {
      type: Boolean,
      default: false
    },
    ywbh: {
      type: [String, Number],
      default: ''
    },
    ywdy: {
      type: Object,
      default: () => {
        return {};
      }
    },
    disabled: {
      type: Boolean,
      default: false
    },
    isStaff: {
      type: String,
      default: ''
    },
    isMiddleman: {
      type: String,
      default: ''
    },
    isAgent: {
      type: String,
      default: ''
    }
  },
  components: {},
  data() {
    return {
      formRules,
      versionType: window.baseConfig.versionType,
      deviceType: this.$bit.deviceType,
      tempSelectList: JSON.parse(this.$bit.storage.getItem('tempSelectList')),
      grInfo: JSON.parse(localStorage.getItem('_userinfo')),
      spouseData: [],
      childrenData: [],
      dwid: '',
      dwqch: '',
      externalDevices: null,
      valid: true,
      Idrules: [
        v => !!v || "身份证不能为空",
        v =>
          /(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(v) ||
          "身份证格式不正确"
      ],
    };
  },
  created() {
    if (this.$root.$children[0].$refs.externalDevices) {
      this.externalDevices = this.$root.$children[0].$refs.externalDevices;
    }
  },
  watch: {},
  async mounted() {
    await this.init();
  },
  computed: {},
  methods: {
    reset() {
      this.$refs.form_family_members_staff.reset();
    },
    validate() {
      return this.$refs.form_family_members_staff.validate();
    },
    //获取gr 中的家庭成员
    init() {
      console.log(125, this.data)
      if (this.data.jtcy && this.data.jtcy.length > 0) {
        console.log(this.$bit.analyzeIDCard('513021202105272147'))
        this.data.jtcy.forEach(val => {
          if (val.grlb == '未成年子女' || this.$bit.analyzeIDCard(val.zjhm).age < 18) {
            this.childrenData.push(val)
          } else if (val.grlb == '配偶' || val.grlb == '用户' || (this.$bit.analyzeIDCard(val.zjhm).sex == '女' && this.$bit.analyzeIDCard(val.zjhm).age >= 20) || (this.$bit.analyzeIDCard(val.zjhm).sex == '男' && this.$bit.analyzeIDCard(val.zjhm).age >= 22)) {
            this.spouseData.push(val)
          }
        })
      } else {
        this.data.jtcy = [];
      }
    },
    //添加配偶
    async addSpouseFn() {
      this.spouseData.unshift({
        grlb: '配偶',
        grqch: '',
        grxh: '',
        zjlb: '居民身份证',
        zjhm: '',
        lxdh: '',
        sfyx: '1'
      })
    },
    //添加子女
    addChildrenFn() {
      this.childrenData.unshift({
        grlb: '未成年子女',
        grqch: '',
        grxh: '',
        zjlb: '居民身份证',
        zjhm: '',
        lxdh: '',
        sfyx: '1'
      });
    },
    //验证身份证信息
    async sfzvalidate(grqch, zjlb, zjhm) {
      if (this.validate()) {
        if (zjlb == '居民身份证' && grqch && zjhm) {
          await this.$http.post('/adiAllPost/dsj-ga-gmsfxxcx', {
            name: grqch,
            zjhm: zjhm
          }).then(res => {
            if (!res.YWXX) {
              this.$confirm(`未查询到${grqch}的证件号码信息 请确认无误!`, [{
                text: '取消'
              }, {
                text: '确定'
              }])
            }
          })
        }
      }
    },
    zjlbChange(e) {
      setTimeout(() => {
        this.validate();
      }, 0)
    },
    //更新配偶信息
    async updateSpouse() {
      this.$confirm(`若结果不准确，请前往个人中心-我的单位进行修改`, [
        {
          text: '取消',
          onPress: () => {

          }
        },
        {
          text: '确定',
          onPress: () => {
            this.$http.post(`/family/updateFamilyMenbers`, { grqch: this.grInfo.grqch, zjhm: this.grInfo.zjhm }).then(async res => {
              if (res.familyMenbers) {
                res.familyMenbers.forEach(item => {
                  if (item.cyxz == '配偶') {
                    if (this.spouseData.length == 0) {
                      this.spouseData.unshift({
                        grlb: '配偶',
                        grqch: item.grqch,
                        grxh: item.grxh,
                        zjlb: '居民身份证',
                        zjhm: item.zjhm,
                        lxdh: item.lxdh,
                        sfyx: '1'
                      })
                    } else {
                      if (this.spouseData[0].zjhm != item.zjhm) {
                        this.spouseData.unshift({
                          grlb: '配偶',
                          grqch: item.grqch,
                          grxh: item.grxh,
                          zjlb: '居民身份证',
                          zjhm: item.zjhm,
                          lxdh: item.lxdh,
                          sfyx: '1'
                        })
                      }
                    }
                  }
                })
              }
            })
          }
        }
      ])
    },
    //删除配偶
    async delSpouseFn(spouse) {
      await this.$loading.show();
      spouse.sfyx = '0';
      this.spouseData.splice(this.spouseData.findIndex(val => val.sfyx == '0'), 1);
      //移除配偶信息 从数据库中
      if (spouse.grxh) {
        await this.$http.post("/family/deleteUnderAgeChild", {
          grxh: spouse.grxh,
        }).then((res) => {
          console.log(res)
        });
      }
      await this.$loading.hide();
    },
    //删除子女
    async delChildrenFn(children) {
      await this.$loading.show();
      children.sfyx = '0';
      this.childrenData.splice(this.childrenData.findIndex(val => val.sfyx == '0'), 1);
      //移除未成年子女数据 从数据库
      if (children.grxh) {
        await this.$http.post("/family/deleteUnderAgeChild", {
          grxh: children.grxh,
        }).then((res) => {
          console.log(res)
        });
      }
      await this.$loading.hide();
    },
    //将配偶 子女 保存到gr jtcy中
    dealJtcyFn() {
      this.data.jtcy = [...this.spouseData, ...this.childrenData];
    },
    //读卡
    async cardOCR(gr) {
      let params = {
        name: 'cardOCR',
        uuid: this.$bit.uuid()
      }
      await this.externalDevices.cardOCR(params).then(res => {
        gr.grqch = res.value.grqch;
        gr.zjhm = res.value.zjhm;
        gr.zjlb = res.value.zjlb;
      })
    },
  }
};
</script>
<style lang="scss" scoped>
.modules-content {
  margin-top: 4px;
  margin-bottom: 8px;
  position: relative;
}
.tip-span {
  padding: 0 8px;
  font-size: 16px;
  display: inline-block;
  text-indent: 5px;
  color: #f0ad4e;
  line-height: 20px;
}
.add-btn {
  min-width: initial !important;
  padding: 0 !important;
  margin-right: 4px;
}
.tool-btn-div {
  width: 100%;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-bottom: -4px;
  padding: 2px 9px 0;
  padding-right: 5px;
}
.del-btn {
  position: relative;
  min-width: initial !important;
  padding: 0 !important;
  margin-left: 5px;
}
.tool-btn {
  min-width: 50px;
  height: 34px !important;
  margin-left: 5px;
}
</style>