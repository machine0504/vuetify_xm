<template>
 <v-form ref="form" lazy-validation>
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
        <v-card flat v-if='false'>
        <div class="bit-title"><bit-title title="项目"></bit-title></div>
       <v-card outlined >
            <v-card-text class="pa-2 pb-3 pt-1">
                <add-ress :edit="canEdit" :area="{sheng:data.jd_f.sheng,shi:data.jd_f.shi,qx:data.jd_f.qx}"></add-ress>
                <v-row class="pa-0 ma-0">
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称" :disabled="!canEdit" v-model="data.jd_f.xmmc" clearable auto-grow></bit-input></v-col>
                </v-row>
            </v-card-text>
        </v-card>
        </v-card >
    </div>
    <div class="modules-div">
        <v-card flat>
        <div class="bit-title"><bit-title title="资金监管">
            <template slot="btn">
				<v-btn v-if='showadd&&canEdit' title="添加" class="add-btn px-0 " @click='jgyAddFn' depressed text color="primary" ><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
			</template>    
        </bit-title></div>
        <div v-for="(juyh,index1) in data.jd_gr"  :key="'indexjuyh_' + index1" class="modules-content" style="margin-bottom: 10px;">
                <v-card outlined v-if="juyh.dwlb=='监管银行'">
                    <div class="del-btn-div" v-if='showde&&canEdit'>
						<v-btn   title="移除" class="del-btn" depressed text color="error" @click="jgyhDelFn(juyh)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
					</div>
                    <v-card-text class="pa-2 pb-3 pt-1">
                        <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-select @change='zijinjianguan' label="是否为本次监管银行" :disabled="!canEdit"   v-model='juyh.js'  :items="jslbOpts" item-text="text" item-value="value"   clearable></bit-select>
                            </v-col>
                            <v-col v-if="juyh.js=='本次监管银行'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-select label="账户情况" :disabled="!canEdit"   v-model='juyh.shm'  :items="smarr" item-text="text" item-value="value"   clearable></bit-select>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="监管银行名称" :rules="formRules.NOEmpty" :disabled="!canEdit" v-model="juyh.dwqch" auto-grow clearable ></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="预售资金监管账户" :rules="formRules.NOEmpty" :disabled="!canEdit" v-model="juyh.khyh" auto-grow clearable ></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="预售资金监管账号" :rules="formRules.NOEmpty" :disabled="!canEdit" v-model="juyh.yhzh" auto-grow clearable ></bit-input></v-col>
                            <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="监管协议编号"  auto-grow clearable ></bit-input></v-col> -->
                            <v-col v-if="juyh.grxx&&juyh.grxx.length&&juyh.grxx.length>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="监管银行联系人" :rules="formRules.NOEmpty" :disabled="!canEdit" v-model="juyh.grxx[0].grqch" auto-grow clearable ></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="监管银行联系方式" :rules="formRules.NOEmpty" :disabled="!canEdit" v-model="juyh.lxdh" auto-grow clearable ></bit-input></v-col>
                        </v-row>
                    </v-card-text>
                </v-card>
            
        </div>
        <!-- <v-card-text class="pa-2 pb-3 pt-1">
                <span style="color: forestgreen;">
                    <p>*我公司承诺：与公积金中心、商业银行等机构合作按揭贷款业务时，购房人的按揭款由金融机构直接划到预售款缴款账户（托管账户）；承诺将购房人交纳的转为房款的定金、首付款、首期款、分期付款等各阶段购房款全部存入缴款账户（托管账户）；
                    承诺严格执行商品房预售资金监管各项规定，在本项目相应楼栋撤销预售资金监管前，依法依规使用预售资金。</p>
                </span>
            </v-card-text> -->
        </v-card>
    </div>
</v-form>
</template>

<script>

import { nameExit } from '@/pages/apply/name';
import { formRules,NOEmpty,mjRulesCanNull } from '@/common/validate-rules.js';
import addRess from '@/components/address/index.vue';
export default {
    components: { addRess},
  name:"zijin",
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
  
    
    data() {
		return {
			formRules,
			nameExit,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            jslbOpts:[
				{ text:'是',value:'本次监管银行' },
				{ text:'否',value:'监管银行' },
			
			],
            smarr:[
				{ text:'新建账户',value:'新建账户' },
				{ text:'沿用账户',value:'沿用账户' },
			
			],
            validateRules: {
				NOEmpty,
				mjRulesCanNull,
			},
            showadd:true,
            showde:true,
          
		};
	},  
    mounted(){
        this.watchjianguan()
    },
    methods:{
        zijinjianguan(){
            this.$forceUpdate();
        },
        validate() {
			return this.$refs.form.validate();
		},
        jgyAddFn(){
			this.data.jd_gr.push({
			dwqch:'',
            zh:'',
			bh:'',
			dwlb:'监管银行',
			js:'监管银行',
            zjlb:'统一社会信用代码',
			grxx:[
				{
					grlb: '抵押权人受托代理',
					js: '抵押权人受托代理',
					grqch: '',
					lxdh: '',
				}
			]
		})
        this.watchjianguan()
        this.$forceUpdate();
        },
        jgyhDelFn(jgyh){
			jgyh.cccc='t'
			let delIndex = this.data.jd_gr.findIndex(val => val.cccc && val.cccc == 't');
			this.data.jd_gr.splice(delIndex, delIndex>-1?1:0);
            this.watchjianguan()
			this.$forceUpdate();
		},
        watchjianguan(){
           let yinhangshu = 0
           this.data.jd_gr.forEach(item=>{
               if(item.dwlb=='监管银行'){
                   yinhangshu = yinhangshu + 1
               }
           })
           
           if(yinhangshu<3){
               this.showadd = true
           }else{
               this.showadd = false
           }

           if(yinhangshu<2){
               this.showde = false
           }else{
               this.showde = true
           }
           if(yinhangshu==0){
               this.jgyAddFn()
           }
        },
        
    } 
}
</script>

<style lang="scss" scoped>
.del-btn-div {
	width: 100%;
	display: flex;
	justify-content: flex-end;
	align-items: center;
	margin-bottom: -16px;
}
</style>