<template>
  <v-form ref="form1" lazy-validation>
    <div class="modules-div">
      <v-card flat>
        <div class="modules-content">
          <div>
            <div v-draggable class="bit-title"  >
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
          
          <div v-for="(zhuang, index) in data.jd_f.zhlist" :key="'fangyuan' + index">
            <div class="bit-title">
              <bit-title title="幢"></bit-title>
            </div>
            <v-card outlined>
              <v-card-text class="pa-2 pb-3 pt-1" > 
                <v-row class="pa-0 ma-0">
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="幢号" disabled v-model='zhuang.lh'  clearable auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="幢坐落" v-model='zhuang.zl' disabled  clearable auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select label="有无自留房源" v-model="zhfangyuan[index]"  :items="booleanlist" item-text="text" item-value="text"  :disabled="!canEdit"   auto-grow></bit-select>
                  </v-col>
                  </v-row>

                  <bit-title title="幢-自留房源" v-if="zhfangyuan[index]=='有'">
										<!-- <template slot="btn">
											<v-btn title="添加" v-if='canEdit' class="add-btn px-0 " @click='appendHilst(index)' depressed text color="primary"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
										</template> -->
									</bit-title>
                  <v-card outlined v-if="zhfangyuan[index]=='有'">
                      <!-- <div class="del-btn-div" v-if='fang.hdjdydm!=999999'>
                        <v-btn title="移除" v-if='canEdit' class="del-btn" depressed text color="error" @click="delFangYuan(index,fxh)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
                      </div> -->
                      <v-card-text >
                          <v-row class="pa-0 ma-0" >
                               <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input label="自留住宅房号" v-model="zhuang.zlzzfh"  :disabled="!canEdit"  clearable auto-grow></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input label="自留住宅建筑面积" v-model="zhuang.zlzzjzmj"  :disabled="!canEdit" suffix ="㎡"   clearable auto-grow></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-date label="自留住宅期限" v-model="zhuang.zlzzqx"  :disabled="!canEdit"  clearable auto-grow :today="false"> </bit-date>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input label="自留商业房号" v-model="zhuang.zlsyfh"   :disabled="!canEdit" clearable auto-grow></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input label="自留商业建筑面积" v-model="zhuang.zlsyjzmj"  :disabled="!canEdit"  suffix ="㎡"   clearable auto-grow></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-date label="自留商业期限" v-model="zhuang.zlsyqx"  :disabled="!canEdit"  clearable auto-grow :today="false"> </bit-date>
                                </v-col>
                                 <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input label="自留办公房号" v-model="zhuang.zlbgfh"  :disabled="!canEdit"  clearable auto-grow></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input label="自留办公建筑面积" v-model="zhuang.zlbgjzmj"  :disabled="!canEdit"  suffix ="㎡"   clearable auto-grow></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-date label="自留办公期限" v-model="zhuang.zlbgqx"   :disabled="!canEdit" clearable auto-grow :today="false"> </bit-date>
                                </v-col>
                                 <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input label="自留车位房号" v-model="zhuang.zlcwfh"   :disabled="!canEdit" clearable auto-grow></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input label="自留车位个数"   v-model="zhuang.zlcwgs"  :disabled="!canEdit"  suffix ="个"   clearable auto-grow></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-date label="自留车位期限" v-model="zhuang.zlcwqx"   :disabled="!canEdit" clearable auto-grow :today="false"> </bit-date>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input label="自留其他房号" v-model="zhuang.zlqtfh"  :disabled="!canEdit"   clearable auto-grow></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input label="自留其他建筑面积" v-model="zhuang.zlqtjzmj"   :disabled="!canEdit"  suffix ="㎡"   clearable auto-grow></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-date label="自留其他期限" v-model="zhuang.zlqtqx"   :disabled="!canEdit" clearable auto-grow :today="false"> </bit-date>
                                </v-col>
                               
                          </v-row>
                      </v-card-text>
                  </v-card>
                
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
    this.zhfangyuan = []
      this.data.jd_f.zhlist.forEach(zh=>{
        if(
          (zh.zlzzjzmj!=''&&zh.zlzzjzmj!=null&&zh.zlzzjzmj>0)||
          (zh.zlsyjzmj!=''&&zh.zlsyjzmj!=null&&zh.zlsyjzmj>0)||
          (zh.zlbgjzmj!=''&&zh.zlbgjzmj!=null&&zh.zlbgjzmj>0)||
          (zh.zlqtjzmj!=''&&zh.zlqtjzmj!=null&&zh.zlqtjzmj>0)||
          (zh.zlcwgs!=''&&zh.zlcwgs!=null&&zh.zlcwgs>0)
          ){
            
            this.zhfangyuan.push('有')
            console.log(this.zhfangyuan)
          }else{
            this.zhfangyuan.push('无')
          }
      })
  },
  data() {
    return {
      formRules,
      nameExit,
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      zhfangyuan:[],
      booleanlist:[{
        key:'无',
        text:'无'
      },
      {
        key:'有',
        text:'有'
      }
      ]
    };
  },
  

  methods: {
      appendHilst(index){
        let hindex = this.data.jd_f.zhlist[index].hlist.length
        this.data.jd_f.zhlist[index].hlist.push({
                hdjdydm :  this.$bit.uuid(),
                bkslb:'自留',
                jzmj:this.data.jd_f.zhlist[index].hlist[hindex-1].jzmj,
                shm:this.data.jd_f.zhlist[index].hlist[hindex-1].shm,
                bksqx :this.data.jd_f.zhlist[index].hlist[hindex-1].bksqx,
                ghyt:this.data.jd_f.zhlist[index].hlist[hindex-1].ghyt,
        })
        this.$forceUpdate();
      },
      delFangYuan(index,fxh){
          this.data.jd_f.zhlist[index].hlist.splice(fxh,1)
          this.$forceUpdate();
      },
  },
}
</script>

<style lang="scss" scoped>
.add-btn {
	min-width: initial !important;
	padding: 0 !important;
	margin-right: 4px;
  float: right;
}
.del-btn-div {
	width: 100%;
	display: flex;
	justify-content: flex-end;
	align-items: center;
	margin-bottom: -16px;
}
.del-btn {
	position: relative;
	right: 9px;
	top: 2px;
	z-index: 1;
	min-width: initial !important;
	padding: 0 !important;
}
</style>