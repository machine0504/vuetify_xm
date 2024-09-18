<template>
  <!-- 将登物 -->
  <div class="modules-div">
    <v-form ref="form_jd_f2" lazy-validation>
      <div v-if="!notitle" class="bit-title">
        <bit-title :title="title"></bit-title>
      </div>
      <!-- 宗地 -->
      <template>
        <div class="modules-content" v-if="!isGW">
          <!-- <v-card outlined>
            <v-card-text class="pa-1 pb-3 pt-1">
              <v-row class="pa-0 ma-0">
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-input disabled auto-grow label="宗地面积" suffix="㎡" v-model="data.jd_f.zdmj"></bit-input>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-input disabled auto-grow label="宗地用途" v-model="data.jd_f.tdyt"></bit-input>
                </v-col>
              </v-row>
            </v-card-text>
          </v-card> -->
        <template v-if="data.jd_f.zhlist&&data.jd_f.zhlist.length>0">
        <div class="modules-content" v-for="(zh,index) in data.jd_f.zhlist" :key="'index_zh'+index">
          <template v-if="zh.hlist&&zh.hlist.length>0">
            <v-card outlined>
              <v-card-text class="pa-1 pb-3 pt-1" v-for="(f,index) in zh.hlist" :key="'index_yd_f'+index">
                <v-row class="pa-0 ma-0">
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input disabled auto-grow label="不动产单元号" v-model="f.hdjdydm"></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input auto-grow label="坐落" v-model="f.zl"></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <!-- <bit-input auto-grow label="建筑结构" v-model="f.jzjg"></bit-input> -->
                    <bit-select label="建筑结构" v-model="f.jzjg"  item-text="dickey" item-value="dickey"
                    :items="$selectList.jzjg"></bit-select>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <!-- <bit-input auto-grow label="规划用途" v-model="f.ghyt"></bit-input> -->
                    <bit-select label="规划用途" v-model="f.ghyt"  item-text="dickey" item-value="dickey"
                    :items="$selectList.fwghyt_ty"></bit-select>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <!-- <bit-input auto-grow label="房屋类型" v-model="f.fwlx"></bit-input> -->
                    <bit-select label="房屋类型" v-model="f.fwlx"  item-text="dickey" item-value="dickey"
                    :items="$selectList.fwlx"></bit-select>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <!-- <bit-input auto-grow label="户型结构" v-model="f.hxjg"></bit-input> -->
                    <bit-select label="户型结构" v-model="f.hxjg"  item-text="dickey" item-value="dickey"
                    :items="$selectList.hxjg"></bit-select>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input auto-grow label="建筑面积" suffix="㎡" v-model="f.jzmj"></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input auto-grow label="套内建筑面积" suffix="㎡" v-model="f.tnjzmj"></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input  auto-grow label="所在层" v-model="f.qsc"></bit-input>
                  </v-col>
                </v-row>
              </v-card-text>
            </v-card>
          </template>
        </div>
      </template>
        </div>
      </template>
      <!-- 幢 -->
      <template v-if="data.jd_f.zhlist&&data.jd_f.zhlist.length>0&&isGW">
        <div class="modules-content" v-for="(zh,index) in data.jd_f.zhlist" :key="'index_zh'+index">
          <template v-if="zh.hlist&&zh.hlist.length>0">
            <v-card outlined>
              <v-card-text class="pa-1 pb-3 pt-1" v-for="(f,index) in zh.hlist" :key="'index_yd_f'+index">
                <v-row class="pa-0 ma-0">
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input disabled auto-grow label="不动产单元号" v-model="f.hdjdydm"></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input :disabled="!isGW" auto-grow label="坐落" v-model="f.zl"></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input disabled auto-grow label="建筑结构" v-model="f.jzjg"></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input disabled auto-grow label="规划用途" v-model="f.ghyt"></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input disabled auto-grow label="房屋类型" v-model="f.fwlx"></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input disabled auto-grow label="户型结构" v-model="f.hxjg"></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input :disabled="!isGW" auto-grow label="建筑面积" suffix="㎡" v-model="f.jzmj"></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input :disabled="!isGW" auto-grow label="套内建筑面积" suffix="㎡" v-model="f.tnjzmj"></bit-input>
                  </v-col>
                </v-row>
              </v-card-text>
            </v-card>
          </template>
        </div>
      </template>

    </v-form>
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
    },
    isGW: {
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
    //存量房更物
    if(!this.isGW){
      if(this.data.jd_f.zhlist&&this.data.jd_f.zhlist[0].hlist){
        this.data.jd_ql=this.data.yd_ql
        this.data.jd_gr=this.data.yd_gr
      }else{
        this.data.jd_f=JSON.parse(JSON.stringify(this.data.yd_f))
        this.data.jd_ql=this.data.yd_ql
        this.data.jd_gr=this.data.yd_gr
      }
    }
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
      if (this.data.hd.cxjysfyba && this.data.hd.cxjysfyba === true) {
        return false;
      } else if (this.data.hd.type == 'revoke') {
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
