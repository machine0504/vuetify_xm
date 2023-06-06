<template>
  <v-col class="pa-0 px-2 pt-3" cols="12" sm="12" md="12" lg="12" v-if="ywdy.hddy.hdczqllb=='所有权'">
    <v-form ref="form_family_members" lazy-validation v-model="valid">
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
                  <bit-title title="邀请配偶">
                    <span style="font-size:14px;color:rgba(0,0,0,0.6)" v-if="canEdit">
                      (<v-btn class="del-btn px-0" depressed text color="primary" @click="updateSpouse">
                        从民政获取
                      </v-btn>
                      )
                    </span>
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
                    <span style="font-size:14px;color:rgba(0,0,0,0.6)" v-if="canEdit&&versionType.indexOf('铜陵')!=-1">
                      (<v-btn class="del-btn px-0" depressed text color="primary" @click="updateSpouse">
                        从民政获取
                      </v-btn>
                      )
                    </span>
                    <template slot="btn">
                      <div class="tool-btn-div" v-if="canEdit">
                      </div>
                    </template>
                  </bit-title>
                  <v-row class="pa-0 ma-0 mb-2">
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input disabled auto-grow label="姓名" v-model="spouse.grqch"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-select disabled auto-grow label="证件名称" v-model="spouse.zjlb" :items="tempSelectList.zjzl_ty" itemValue="dickey" itemText="dicvalue"></bit-select>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input disabled auto-grow label="证件号码" v-model="spouse.zjhm"></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input disabled auto-grow label="联系电话" v-model="spouse.lxdh"></bit-input>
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
                      <v-btn v-if="childrenData.length>0" title="保存" class="tool-btn mr-2" depressed color="primary" @click="saveFamilyMembersFn">保存</v-btn>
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
                      <bit-input :disabled="!canEdit" required auto-grow label="证件号码" v-model="children.zjhm" :rules="children.zjlb=='居民身份证'?Idrules:formRules.maxLength(50)"></bit-input>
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
import { http_noLoadingAndErrorMsg } from '../../common/http';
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
    }
  },
  components: {},
  data() {
    return {
      formRules,
      versionType: window.baseConfig.versionType,
      tempSelectList: JSON.parse(this.$bit.storage.getItem('tempSelectList')),
      grInfo: null,
      spouseData: [],
      childrenData: [],
      dwid: '',
      dwqch: '',
      lb: window.baseConfig.lb,
      valid: true,
      Idrules: [
        v => !!v || "身份证不能为空",
        v =>
          /(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(v) ||
          "身份证格式不正确"
      ],
    };
  },
  async created() {
    await this.getFamily()
  },
  watch: {},
  mounted() { },
  computed: {},
  methods: {
    reset() {
      this.$refs.form_family_members.reset();
    },
    validate() {
      return this.$refs.form_family_members.validate();
    },
    //添加配偶
    async addSpouseFn() {
      if (this.dwid && this.dwqch) {
        let shareConfig = {
          config3: `请配偶用APP扫描此二维码,加入家庭`
        }
        this.$shareCode.show(shareConfig, '/user/joinunit', `dwid=${this.dwid}&dwqch=${this.dwqch}`, false);
      } else {
        await this.$confirm(`请${this.data.grqch}先注册!`, [{ text: '知道了' }])
      }
    },
    //更新配偶信息
    async updateSpouse() {
      if (this.data.grqch && this.data.zjhm) {
        this.$confirm(`若结果不准确，请联系工作人员！`, [
          {
            text: '取消',
            onPress: () => {

            }
          },
          {
            text: '确定',
            onPress: () => {
              this.$http.post(`/family/updateFamilyMenbers`, { grqch: this.data.grqch, zjhm: this.data.zjhm }).then(async res => {
                await this.getFamily();
              })
            }
          }
        ])
      } else {
        this.$message.error('权利人不存在！')
      }
    },
    //添加子女
    addChildrenFn() {
      this.childrenData.unshift({
        grqch: '',
        grxh: '',
        zjlb: '居民身份证',
        zjhm: '',
        lxdh: '',
        sfyx: '1'
      });
    },
    zjlbChange(e) {
      setTimeout(() => {
        this.validate();
      }, 0)
    },
    //获取家庭成员
    getFamily() {
      http_noLoadingAndErrorMsg.post("/family/getSpouseAndChildren", {
        zjhm: this.data.zjhm,
        grqch: this.data.grqch,
      }).then(async (res) => {
        this.spouseData = res.spouse ? [res.spouse] : [];
        console.log(120, this.spouseData.length, this.canEdit)
        this.childrenData = res.children ? res.children : [];
				this.data.jtcy = [...this.spouseData, ...this.childrenData];
        this.dwid = res.dwxh;
        this.dwqch = res.dwqch;
      });
    },
    //删除配偶
    async delSpouseFn(spouse) {
      await this.$loading.show();
      spouse.sfyx = '0';
      this.spouseData.splice(this.spouseData.findIndex(val => val.sfyx == '0'), 1);
      await this.$loading.hide();
    },
    //删除子女
    async delChildrenFn(children) {
      await this.$loading.show();
      if (children.grxh) {
        await this.$http.post(`/family/deleteUnderAgeChild`, { grxh: children.grxh }).then(async res => {
          await this.getFamily();
        })
      } else {
        children.sfyx = '0';
        this.childrenData.splice(this.childrenData.findIndex(val => val.sfyx == '0'), 1);
      }
      await this.$loading.hide();
    },
    //添加未成年子女以及更新子女信息
    async saveFamilyMembersFn() {
      if (this.dwid && this.dwqch) {
        if (this.$refs.form_family_members.validate()) {
          await this.$loading.show();
          await this.updateChildrenFn(async () => {
            await this.saveChildrenFn(async () => {
              await this.getFamily();
              await this.$loading.hide();
            })
          })
        } else {
          await this.$message.warning('请完善未成年子女信息!')
        }
      } else {
        await this.$confirm(`请${this.data.grqch}先注册!`, [{ text: '知道了' }])
      }

    },
    //公安接口判断姓名身份证是否匹配
    policeValidate(arr) {
      return new Promise((resolve, reject) => {
        let flag = 0
        arr.forEach(async v => {
          await this.$http.post('/adiAllPost/dsj-ga-gmsfxxcx', {
            zjhm: v.zjhm,
            name: v.grqch
          }).then(res => {
            if (res.YWXX) {
              flag++
              if (flag == arr.length) {
                resolve(flag)
              }
            } else {
              this.$confirm(`未查询到${v.grqch}的证件号码信息 请确认无误!`, [
                {
                  text: '取消',
                  onPress: () => {
                    reject('用户取消操作')
                  }
                },
                {
                  text: '确定',
                  onPress: () => {
                    flag++
                    if (flag == arr.length) {
                      resolve(flag)
                    }
                  }
                }
              ])
            }
          })
        })
      })
    },
    //新增 子女
    async saveChildrenFn(callback) {
      let saveData = [];
      saveData = this.childrenData.filter(val => { return val.sfyx == '1' });
      if (saveData.length > 0) {
        await this.policeValidate(saveData).then(async res => {
          await this.$http.post(`/family/saveUnderAgeChildren`, { children: saveData, dwxh: this.dwid }).then(async res => {
            this.$message.success('保存成功')
            if (callback) {
              callback();
            }
          });
        })
      } else {
        if (callback) {
          callback();
        }
      }
    },
    //更新子女信息
    async updateChildrenFn(callback) {
      let updateData = [];
      updateData = this.childrenData.filter(val => { return !val.sfyx });
      if (updateData.length > 0) {
        let count = 0;
        updateData.forEach(async val => {
          await this.$http.post(`/family/updateUnderAgeChild`, val).then(async res => {
            count++;
            if (count == updateData.length) {
              if (callback) {
                callback();
              }
            }
          });
        });
      } else {
        if (callback) {
          callback();
        }
      }
    }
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