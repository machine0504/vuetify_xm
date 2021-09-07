<template>
  <v-form ref="form1" lazy-validation>
    <div class="modules-div">
      <v-card flat>
        <div class="modules-content">
          <div>
            <div class="bit-title">
              <bit-title title="业务"></bit-title>
            </div>
            <v-card outlined>
              <v-card-text class="pa-2 pb-3 pt-1">
                <v-row class="pa-0 ma-0">
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input disabled auto-grow label="业务编号" v-model="ywbh"></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input disabled auto-grow label="业务名称" :value="nameExit(ywdy.ywdy.hdmc)"></bit-input>
                  </v-col>
                </v-row>
              </v-card-text>
            </v-card>
          </div>
          <div class="bit-title">
            <bit-title title="自留房源"></bit-title>
          </div>
          <div >
            <v-card outlined>
              <v-card-text class="pa-2 pb-3 pt-1" v-for="(zhuang, index) in data.jd_f.zhlist" :key="'fangyuan' + index"> 
                <v-row class="pa-0 ma-0">
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="幢号" disabled v-model='zhuang.lh'  clearable auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="幢坐落" v-model='zhuang.zl' disabled  clearable auto-grow></bit-input>
                  </v-col>
                  <v-card outlined v-for='(fang,index) in zhuang.hlist' :key="'fang' + index">
                      <v-card-text>
                          <v-row class="pa-0 ma-0">
                               <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input label="房号" v-model="fang.hh"   clearable auto-grow></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input label="建筑面积" v-model='fang.jzmj'   clearable auto-grow></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input label="规划用途" v-model='fang.ghyt'   clearable auto-grow></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input label="自留期限"   clearable auto-grow></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input label="备注" v-model='fang.shm'  clearable auto-grow></bit-input>
                                </v-col>
                          </v-row>
                      </v-card-text>
                  </v-card>
                </v-row>
              </v-card-text>
            </v-card>
          </div>
          
        </div>
      </v-card>
    </div>
  </v-form>
</template>

<script>

import { nameExit } from '@/pages/apply/name';
import { formRules} from '@/common/validate-rules.js';


export default {

  name: "fangyuan",

  props: {
    data: {
      type: Object,
      default: () => {
        return {};
      }
    },
    canEdit: {
      type: Boolean,
      default: () => {
        return false
      }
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
    }
  },
  async mounted() {

  },
  data() {
    return {
      formRules,
      nameExit,
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
    
     
    };
  },
  methods: {

  },
}
</script>

<style lang="scss" scoped>
</style>