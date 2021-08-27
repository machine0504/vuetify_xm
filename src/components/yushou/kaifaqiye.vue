<template>
    <v-form ref="form1" lazy-validation>
        <div class="modules-div">
            <v-card flat>
                <div class="modules-content">
                    <template >
                        <div class="bit-title"><bit-title title="企业信息"></bit-title></div>
                        <div >
                            <!-- <v-card outlined v-if="gr.qllb == '所有权'"> -->
                            <v-card outlined >
                                <v-card-text class="pa-2 pb-3 pt-1">
                                    <v-row class="pa-0 ma-0">
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="建设类别" :disabled="!canEdit" :items="jslbOpts"
                                            itemText="text"
                                            itemValue="value" v-model='data.jslb'></bit-select></v-col>
                                        <!-- <v-col v-if="data.jslb=='从建'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="所属集团公司名称"  ></bit-input></v-col>
                                        <v-col v-if="data.jslb=='从建'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="所属集团公司信用代码" auto-grow></bit-input></v-col> -->
                                        <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="所占比例" :disabled="!canEdit"  suffix="%" v-model='data.szbl'></bit-input></v-col> -->
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业全称" disabled v-model="data.dwqch"></bit-input></v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业统一社会信用代码"  auto-grow disabled v-model="data.zjhm"></bit-input></v-col>
                                        <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="企业资质等级" v-model="gr.zzzjhm" :items="[{dickey:'暂定二级',dicvalue:'暂定二级'},{dickey:'主建',dicvalue:'主建'},{dickey:'从建',dicvalue:'从建'}]" itemValue="dickey" itemText="dicvalue"></bit-select></v-col> -->
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="开发资质等级证书编号"   @click:append="query" :disabled="!canEdit" :auto-grow='false' v-model="data.zzzjhm"  :append-icon="'mdi-magnify'"></bit-input></v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="开发资质等级" :disabled="!canEdit" auto-grow v-model="data.zzzjqc" ></bit-input></v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="资质有效开始日期" :disabled="!canEdit"  auto-grow v-model="data.zzsx1rq" clearable :today="false" ></bit-date></v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="资质有效结束日期" :disabled="!canEdit"  auto-grow v-model="data.zzsx2rq" clearable :today="false" ></bit-date></v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业电话号码" v-model="data.lxdh" auto-grow  disabled></bit-input></v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业地址" auto-grow v-model="data.dz" disabled ></bit-input></v-col>
                                        <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业邮编" disabled ></bit-input></v-col> -->
                                        
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业法人代表姓名" v-model="fr.grqch" disabled></bit-input></v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业法人代表身份证号码" v-model="fr.zjhm"  auto-grow disabled></bit-input></v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业法人代表电话号码" v-model="fr.lxdh" auto-grow disabled></bit-input></v-col>
                                        <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="法定代表人邮编" v-model="fr.yb" ></bit-input></v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="法定代表人微信"  v-model="fr.wxno"  ></bit-input></v-col> -->
                                        
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业委托代理人姓名" :disabled="!canEdit" v-model="dlr.grqch"  auto-grow></bit-input></v-col>
                                        <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业委托代理人身份证号码" :disabled="!canEdit" v-model="dlr.zjhm" auto-grow  ></bit-input></v-col> -->
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="企业委托代理人电话号码" :disabled="!canEdit" v-model="dlr.lxdh" auto-grow  ></bit-input></v-col>
                                        <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="委托代理人邮编" v-model="dlr.yb"  auto-grow  ></bit-input></v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="委托代理人微信"  v-model="dlr.wxno" auto-grow  ></bit-input></v-col> -->

                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目负责人姓名" :disabled="!canEdit"  v-model='fzr.grqch'  ></bit-input></v-col>
                                        <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目负责人身份证号码" :disabled="!canEdit"  v-model='fzr.zjhm'  auto-grow  ></bit-input></v-col> -->
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目负责人电话号码" :disabled="!canEdit"  v-model='fzr.lxdh'  auto-grow  ></bit-input></v-col>
                                        <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目负责人邮编"  v-model='fzr.yb'  auto-grow  ></bit-input></v-col>
                                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目负责人微信"  v-model='fzr.wxno'  auto-grow  ></bit-input></v-col> -->
                                    </v-row>
                                </v-card-text>
                            </v-card>
                            <!-- </v-card> -->
                        </div>
                    </template>
                </div>
            </v-card>
        </div>
    </v-form>	
</template>

<script>
import { formRules } from '@/common/validate-rules.js';
import { nameExit } from '@/pages/apply/name';
export default {
    name: 'kaifaqiye',
    props: {
        data: {
			type: Object,
			default: () => {
				return {};
			}
		},
        canEdit:{
            type:Boolean,
            default:()=>{
                return false
            }
        },
        fr:{
            type:Object,
            default: () => {
				return {};
			}
        },
         fzr:{
            type:Object,
            default: () => {
				return {};
			}
        },
         dlr:{
            type:Object,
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
				{ text:'独建',value:'独建' },
				{ text:'联建',value:'联建' },
				{ text:'主建',value:'主建' },
				{ text:'从建',value:'从建' },
			],
		};
	},
    methods:{
        query(){
            if(this.data.zzzjhm!=''&&this.data.zzzjhm!=null){
                 this.$http.post('/adiAllPost/dsj-zj-qyzzdjzs',{zsbh:this.data.zzzjhm}).then(res=>{
                        if(res.JCXX){
                            this.data.zzzjqc = res.YWXX.ZZDJ
                            this.data.zzsx1rq = res.JCXX.FZRQ
                            this.data.zzsx2rq = res.JCXX.YXJZRQ
                        }else{
                             this.$message.error('该资质登记证书编号未查询到数据')
                        }
                 })
            }else{
                this.$message.error('请先输入开发企业资质登记证书编号')
            }
            
        },
    },
}
</script>

<style lang="scss" scoped>

</style>