<template>
  <v-form ref="wy_form" lazy-validation>
        <div class="modules-div">
            <v-card flat>
            <div class="bit-title"><bit-title title="业务"></bit-title></div>
                <v-card outlined>
                    <v-card-text class="pa-2 pb-3 pt-1">
                        <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" v-model="ywbh"></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled auto-grow label="业务名称" :value="nameExit(ywdy.ywdy.hdmc)"></bit-input>
                            </v-col>
                        </v-row>
                    </v-card-text>
                </v-card>
            </v-card>
        </div>
        <div class="modules-div">
            <div class="bit-title" v-if='false'><bit-title title="项目"></bit-title></div>
                <v-card outlined v-if='false'>
                    <v-card-text class="pa-2 pb-3 pt-1">
                        <add-ress :edit="canEdit" :area="{sheng:data.jd_f.sheng,shi:data.jd_f.shi,qx:data.jd_f.qx}"></add-ress>
                        <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称" :disabled="!canEdit" v-model="data.jd_f.xmmc" clearable auto-grow></bit-input></v-col>
                        </v-row>
                    </v-card-text>
                </v-card>
            <div class="bit-title"><bit-title title="物业服务企业"></bit-title></div>
                <v-card outlined >
                    <v-card-text class="pa-2 pb-3 pt-1">
                        <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="是否实行前期物业管理" :disabled="!canEdit" :rules="formRules.NOEmpty" v-model="qqwygl" :items="iswuye" item-text="text" item-value="value"></bit-select></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业服务企业全称"  :disabled="!canEdit" :append-icon="'mdi-magnify'" @click:append="query" :rules="formRules.NOEmpty" v-model="wyfwqy.dwqch" ></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业服务企业信用代码" :rules="formRules.NOEmpty"   :append-icon="'mdi-magnify'" @click:append="query" :disabled="!canEdit"   v-model="wyfwqy.zjhm"></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="物业服务企业信用等级" :disabled="!canEdit" v-model="wyfwqy.zzzjhm" :items="$selectList.wyfwqyxydj" item-text="dickey" item-value="dickey"   auto-grow clearable></bit-select></v-col>
                            <v-col class="pa-0 px-2" v-if="zhuangfwlxObj||cqfwytArr.indexOf('商业服务用房')>=0" cols="12" sm="12" md="6" lg="4"><bit-input label="商业物业费" v-model="shangye" :rules="formRules.NUMRules" suffix="元/平米" :disabled="!canEdit"  auto-grow clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" v-if="zhuangfwlxObj||cqfwytArr.indexOf('办公用房')>=0" cols="12" sm="12" md="6" lg="4"><bit-input label="办公物业费" v-model="bangong" :rules="formRules.NUMRules" suffix="元/平米" :disabled="!canEdit"  auto-grow clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" v-if="zhuangfwlxObj||cqfwytArr.indexOf('停车用房')>=0" cols="12" sm="12" md="6" lg="4"><bit-input label="车位物业费" v-model="chewei" :rules="formRules.NUMRules" suffix="元/个" :disabled="!canEdit"  auto-grow clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" v-if="(zhuangfwlxObj||cqfwytArr.indexOf('住宅')>=0)&&(wylxArr.indexOf('独立别墅')>-1||wylxArr.indexOf('联排别墅')>-1||wylxArr.indexOf('合院别墅')>-1)" cols="12" sm="12" md="6" lg="4"><bit-input  label="联排别墅物业费" v-model="lianpai" :rules="formRules.NUMRules" suffix="元/平米" :disabled="!canEdit"  auto-grow clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" v-if="(zhuangfwlxObj||cqfwytArr.indexOf('住宅')>=0)&&(wylxArr.indexOf('叠拼')>-1)" cols="12" sm="12" md="6" lg="4"><bit-input label="叠拼别墅物业费"  v-model="deiping" :rules="formRules.NUMRules" suffix="元/平米" :disabled="!canEdit"  auto-grow clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" v-if="(zhuangfwlxObj||cqfwytArr.indexOf('住宅')>=0)&&(wylxArr.indexOf('跃层板式多层')>-1||wylxArr.indexOf('板式多层')>-1||wylxArr.indexOf('跃层非板式多层')>-1||wylxArr.indexOf('平层板式多层')>-1||wylxArr.indexOf('平层非板式多层')>-1)" cols="12" sm="12" md="6" lg="4"><bit-input label="多层物业费"  v-model="duoceng" :rules="formRules.NUMRules" suffix="元/平米" :disabled="!canEdit"  auto-grow clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" v-if="(zhuangfwlxObj||cqfwytArr.indexOf('住宅')>=0)&&(wylxArr.indexOf('板式小高层')>-1||wylxArr.indexOf('非板式小高层')>-1)"  cols="12" sm="12" md="6" lg="4"><bit-input label="小高层物业费" v-model="xiaogaoceng" :rules="formRules.NUMRules" suffix="元/平米" :disabled="!canEdit"  auto-grow clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" v-if="(zhuangfwlxObj||cqfwytArr.indexOf('住宅')>=0)&&(wylxArr.indexOf('板式高层')>-1||wylxArr.indexOf('非板式高层')>-1)" cols="12" sm="12" md="6" lg="4"><bit-input label="高层物业费"   v-model="gaoceng" :rules="formRules.NUMRules" suffix="元/平米" :disabled="!canEdit"  auto-grow clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" v-if="(zhuangfwlxObj||cqfwytArr.indexOf('住宅')>=0)&&(wylxArr.indexOf('超高层')>-1)" cols="12" sm="12" md="6" lg="4"><bit-input label="超高层物业费"  v-model="chaogaoceng" :rules="formRules.NUMRules" suffix="元/平米" :disabled="!canEdit"  auto-grow clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" v-if="(zhuangfwlxObj||cqfwytArr.indexOf('住宅')>=0)&&(wylxArr.indexOf('大平层')>-1)" cols="12" sm="12" md="6" lg="4"><bit-input label="大平层物业费"  v-model="dapingceng" :rules="formRules.NUMRules" suffix="元/平米" :disabled="!canEdit"  auto-grow clearable></bit-input></v-col>
                            <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业服务企业选聘单位" :disabled="!canEdit"  v-model="wyxpqy.dwqch" auto-grow clearable></bit-input></v-col> -->
                            <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业服务企业备案部门" :disabled="!canEdit"  v-model="wybabm.dwqch" auto-grow clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业服务企业备案编号"  :disabled="!canEdit" v-model="wyfwqy.wyfwqybabh" @change="wybabmChangeFn($event,wyfwqy.wyfwqybabh)" auto-grow clearable></bit-input></v-col> -->
						</v-row>
                    </v-card-text>
                </v-card>
        </div>
        <div class="modules-div">
            <div class="bit-title"><bit-title title="物业服务用房"></bit-title></div>
            <div style="margin-top: 10px;" v-for="(wyfw, index) in data.jd_f.zhlist" :key="'indexjd_' + index">
                <v-card outlined >
                    <v-card-text class="pa-2 pb-3 pt-1">
                        <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢号" disabled  v-model="wyfw.lh" auto-grow clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业用房位置" disabled  v-model="wyfw.wyyfzl" auto-grow clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业用房面积" disabled  v-model="wyfw.wyyfmj" suffix="㎡" auto-grow clearable></bit-input></v-col>
                            <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业用房面积" :disabled="!canEdit" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"   v-model="wyfw.wyyfmj" auto-grow clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="临时物业服务用房坐落" :disabled="!canEdit" v-model="wyfw.lswyyfzl" auto-grow clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="临时物业用房面积" :disabled="!canEdit" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"   v-model="wyfw.lswyyfmj" auto-grow clearable></bit-input></v-col> -->
                        </v-row>
                    </v-card-text>
                </v-card>
            </div>
        </div>
</v-form>
</template>

<script>

import { nameExit } from '@/pages/apply/name';
import { formRules,NOEmpty,mjRulesCanNull } from '@/common/validate-rules.js';
import addRess from '@/components/address/index.vue';
export default {
    components: { addRess},
  name:"wuyefuwu",
  props: {
        canEdit:{
            type:Boolean,
            default:()=>{
                return false
            }
        },
        
		data: {
			type: Object,
			default: () => {
				return {};
			}
		},
        wyfwqy: {
			type: Object,
			default: () => {
				return {};
			}
		},
        wybabm: {
			type: Object,
			default: () => {
				return {};
			}
		},
        wyxpqy: {
			type: Object,
			default: () => {
				return {};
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
		},
        zhuangfwlxObj:{
			type:Boolean,
			default:()=>{
				return false
			}
		}
	},
    mounted(){
        let arr = ['','','','']
        if( this.data.jd_f.zhlist[0].wyf!=''&& this.data.jd_f.zhlist[0].wyf!=null){
             arr = this.data.jd_f.zhlist[0].wyf.split('/')
        }
        if(arr.length>0){
            
            this.lianpai   = arr[0]
            this.deiping   = arr[1]
            this.duoceng   = arr[2]
            this.xiaogaoceng   = arr[3]
            this.gaoceng   = arr[4]
            this.chaogaoceng   = arr[5]
            this.dapingceng   = arr[6]

            this.shangye   = arr[7] 
            this.bangong   = arr[8]
            this.chewei    = arr[9]

            if( this.lianpai=='undefined'){
                 this.lianpai = 0
            }
            if( this.deiping=='undefined'){
                 this.deiping = 0
            }
            if( this.duoceng=='undefined'){
                 this.duoceng = 0
            }
            if( this.xiaogaoceng=='undefined'){
                 this.xiaogaoceng = 0
            }
            if( this.gaoceng=='undefined'){
                 this.gaoceng = 0
            }
            if( this.chaogaoceng=='undefined'){
                 this.chaogaoceng = 0
            }
            if( this.dapingceng=='undefined'){
                 this.dapingceng = 0
            }
            if( this.shangye=='undefined'){
                 this.shangye = 0
            }
            if( this.bangong=='undefined'){
                 this.bangong = 0
            }
            if( this.chewei=='undefined'){
                 this.chewei = 0
            }
        }
         this.data.jd_f.zhlist.forEach(zh=>{
            if(this.wylxArr.indexOf(zh.wylx)<0){
                this.wylxArr.push(zh.wylx)
            }
            this.cqfwytArr = this.cqfwytArr + zh.jzwjbyt
            console.log( this.cqfwytArr)
         })
          console.log(this.wylxArr)
        

    },
    data() {
		return {
			formRules,
			nameExit,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            jslbOpts:[
				{ text:'独建',value:'独建' },
				{ text:'联建',value:'联建' },
				{ text:'主建',value:'主建' },
				{ text:'从建',value:'从建' },
			],
            iswuye:[
                { text:'是',value:'是' },
                { text:'否',value:'否' },
            ],
            qqwygl:'是',
            validateRules: {
				NOEmpty,
				mjRulesCanNull,
			},
            
            
            shangye:"",
            bangong:"",
            chewei:'',

            lianpai:'',
            deiping:'',
            duoceng:"",
            xiaogaoceng:"",
            gaoceng:"",
            chaogaoceng:"",
            dapingceng:'',

            wylxArr:[],

            cqfwytArr:''
            
		};
	},  
    methods:{
        validate() {
			return this.$refs.wy_form.validate();
		},
        wybabmChangeFn(e, param){
			if(param){
				this.qqwygl='是';
			}else{
				this.qqwygl='否';
			}
		},
        savewuye(){
            let feiyong = this.lianpai + '/' + this.deiping + '/' + this.duoceng + '/' + 
                          this.xiaogaoceng + '/' + this.gaoceng +  '/' + this.chaogaoceng + '/' + this.dapingceng + '/' +
                           this.shangye + "/" +this.bangong + '/' + this.chewei
            this.data.jd_f.zhlist.forEach(item=>{
                 item.wyf = feiyong
            })
        },
        query(text){
            this.$loading.show()
            this.$http.post("/adimsg/getEnterpriseInfo", {name:this.wyfwqy.dwqch,tyshxydm: this.wyfwqy.zjhm,}).then(res=>{
                this.$loading.hide()
                if(res.type == "success" && JSON.stringify(res.data) == "{}"){
                    this.$message.error('该信用代码未搜索到相关企业')
                }else{
                    this.wyfwqy.dwqch = res.data.YWXX.QYMC;
                    this.wyfwqy.zjhm = res.data.YWXX.TYSHXYDM;
                    this.$forceUpdate();
                }
            })
        },
    }
}
</script>

<style lang="scss" scoped>

</style>