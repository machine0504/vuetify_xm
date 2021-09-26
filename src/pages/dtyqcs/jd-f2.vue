<template>
  <div>
    <!-- 已登物 -->
    <div v-for="(zd,index) in dtzd" :key="'index_div' + index" class="modules-div">
      <v-form ref="form_yd_f2" lazy-validation v-if="zd.xslx == 'title'">
        <div class="bit-title">
          <bit-title :title="zd.zdzwmc"></bit-title>
        </div>
        <!-- 宗地 -->
        <template>
          <div class="modules-content">
            <v-card outlined>
              <v-card-text class="pa-1 pb-3 pt-1">
                <v-row class="pa-0 ma-0">
                  <template v-for="(zd,idx_zd) in zd.zjd">
                    <template v-if="zd.zdywmc=='zdmj'">
                      <v-col :key="'index1' + idx_zd" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled auto-grow :label="zd.zdzwmc" suffix="㎡" v-model="data.jd_f.zdmj"></bit-input>
                      </v-col>
                    </template>
                    <template v-if="zd.zdywmc=='zdyt'">
                      <v-col :key="'index1' + idx_zd" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled auto-grow :label="zd.zdzwmc" suffix="㎡" v-model="data.jd_f.tdyt"></bit-input>
                      </v-col>
                    </template>
                  </template>
                </v-row>
              </v-card-text>
            </v-card>
          </div>
        </template>
        <!-- 幢 -->
        <template v-if="data.yd_f.zhlist&&data.yd_f.zhlist.length>0">
          <div class="modules-content" v-for="(zh,index) in zd.zhlist" :key="'index_zh'+index">
            <template v-if="zh.hlist&&zh.hlist.length>0">
              <v-card outlined>
                <v-card-text class="pa-1 pb-3 pt-1" v-for="(f,index) in zh.hlist" :key="'index_yd_f'+index">
                  <v-row class="pa-0 ma-0">
                    <template v-for="(zd,idx_zd) in zd.zjd">
                      <template v-if="zd.zdywmc=='djdydm'">
                        <v-col :key="'index2' + idx_zd" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input :label="zd.zdzwmc" :disabled="!(data.hd.hdjdydmAbled==true&&canEdit())" :required="data.hd.hdjdydmAbled==true&&canEdit()" auto-grow v-model="f.hdjdydm" :rules="formRules.length(28)"></bit-input>
                        </v-col>
                      </template>
                      <template v-if="zd.zdywmc=='zl'">
                        <v-col :key="'index2' + idx_zd" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input :label="zd.zdzwmc" disabled auto-grow v-model="f.zl"></bit-input>
                        </v-col>
                      </template>
                      <template v-if="zd.zdywmc=='jzjg'">
                        <v-col :key="'index2' + idx_zd" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input :label="zd.zdzwmc" disabled auto-grow v-model="f.jzjg"></bit-input>
                        </v-col>
                      </template>
                      <template v-if="zd.zdywmc=='ghyt'">
                        <v-col :key="'index2' + idx_zd" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input :label="zd.zdzwmc" disabled auto-grow v-model="f.ghyt"></bit-input>
                        </v-col>
                      </template>
                      <template v-if="zd.zdywmc=='fwlx'">
                        <v-col :key="'index2' + idx_zd" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input :label="zd.zdzwmc" disabled auto-grow v-model="f.fwlx"></bit-input>
                        </v-col>
                      </template>
                      <template v-if="zd.zdywmc=='hxjg'">
                        <v-col :key="'index2' + idx_zd" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input :label="zd.zdzwmc" disabled auto-grow v-model="f.hxjg"></bit-input>
                        </v-col>
                      </template>
                      <template v-if="zd.zdywmc=='jzmj'">
                        <v-col :key="'index2' + idx_zd" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input :label="zd.zdzwmc" disabled auto-grow v-model="f.jzmj" suffix="㎡"></bit-input>
                        </v-col>
                      </template>
                      <template v-if="zd.zdywmc=='tnjzmj'">
                        <v-col :key="'index2' + idx_zd" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input :label="zd.zdzwmc" disabled auto-grow v-model="f.tnjzmj" suffix="㎡"></bit-input>
                        </v-col>
                      </template>
                    </template>
                  </v-row>
                </v-card-text>
              </v-card>
            </template>
          </div>
        </template>
      </v-form>
    </div>
  </div>

</template>
<script>
import { formRules } from '@/common/validate-rules.js';
export default {
  name: 'jd_f2',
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
    dtzd: {
      type: Array,
      default: () => {
        return {};
      }
    },
    confirm: {
      type: Object,
      default: () => {
        return {};
      }
    },
    title: {
      type: String,
      default: ''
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
    notitle: {
      type: Boolean,
      default: false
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
      isMiddleman: this.$bit.isMiddlemanFn(this.data, this.ywdy.hddy),
      isStaff: this.$bit.isStaffFn(this.data, this.ywdy.hddy),
      isAgent: this.$bit.isAgentFn(this.data, this.ywdy.hddy)
    };
  },
  created() {
    this.dtzd.forEach(item => {
      if (item.xslx == 'title') {
        item.zhlist = this.data.yd_f.zhlist
      }
    })
  },
  watch: {},
  mounted() { },
  methods: {
    reset() {
      this.$refs.form_jd_f2.reset();
    },
    validate() {
      return this.$refs.form_jd_f2.validate();
    },
    canEdit() {
      if (this.data.hd.type == 'revoke') {
        return false;
      } else if (this.ywdy.hddy.llywmc.indexOf('现房') != -1 && this.data.hd.jfjfz && this.data.hd.jfjfz == '是') {
        return false;
      } else if (this.ywdy.hddy.llywmc.indexOf('期房') != -1 && this.ywdy.hddy.sjywmc.indexOf('注销') != -1) {
        return false;
      } else if (this.data.hd.wqzt == '已备案' || this.data.hd.wqzt == '已网签') {
        if (this.isStaff == '是' && this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是') {
          return true;
        } else {
          return false;
        }
      } else {
        if (this.isMiddleman == '是') {
          if (this.confirm.jd_hasty == '是' || this.confirm.yd_hasty == '是') {
            return false;
          } else {
            return true;
          }
        } else if (this.isStaff == '是') {
          if (this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是') {
            return true;
          } else {
            return false;
          }
        } else {
          return this.$bit.canEditJDFn(this.data, this.confirm);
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
</style>
