<template>
    <div >
        <div class="bit-title">
            <bit-title :title="'抵押权'">
                <template slot="btn">
                    <template v-if="canEdit()">
                        <v-btn @click='addql' title="添加" class="add-btn px-0 ml-3" depressed text color="primary"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
                    </template>
                </template>
            </bit-title>
        </div>
        <v-card style="margin-top:10px" v-for='(ql,index) in qlarr' :key="index+'ql'">
            <div class="tool-btn-div" >
                <template v-if="canEdit()&&qlarr.length>1">
                    <v-btn @click='delql(index)' title="移除" class="del-btn" depressed text color="error" ><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
                </template>	
            </div>
            <v-row class="pa-0 px-2"  >
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select
                        :disabled="!canEdit()&&+ql.sfyx!=1"
                        :required="canEdit()"
                        auto-grow
                        noDefault
                        label="贷款类别"
                        v-model="ql.dklb"
                        :items="[{ text: '商业贷款', value: '商业贷款' }, { text: '公积金贷款', value: '公积金贷款' },{text:'组合贷款',value:'组合贷款'},{text:'其它',value:'其它'}]"
                        :rules="canEdit()?formRules.NOEmpty:[]"
                        @change="selectchange(ql,index)"
                    ></bit-select>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-date 
                        :disabled="!canEdit(ql)&&+ql.sfyx!=1"
                        :required="canEdit(ql)&&!ql.qlqx"
                        :today="false"
                        auto-grow 
                        date
                        label="债务履行起始日期" 
                        placeholder="请选择日期" 
                        v-model="ql.qlqsrq" 
                        :max="ql.qljsrq" 
                        :rules="canEdit(ql)&&!ql.qlqx?formRules.NOEmpty:[]"
                    ></bit-date>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-date 
                        :disabled="!canEdit(ql)&&+ql.sfyx!=1"
                        :required="canEdit(ql)&&!ql.qlqx"
                        :today="false"
                        auto-grow 
                        date 
                        label="债务履行终止日期" 
                        placeholder="请选择日期" 
                        v-model="ql.qljsrq" 
                        :min="ql.qlqsrq"
                        :rules="canEdit(ql)&&!ql.qlqx?formRules.NOEmpty:[]"
                    ></bit-date>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input
                        :disabled="!canEdit(ql)&&+ql.sfyx!=1"
                        :required="canEdit(ql)&&(!ql.qlqsrq||!ql.qljsrq)" 
                        auto-grow 
                        label="贷款期限" 
                        v-model="ql.qlqx" 
                        suffix="个月" 
                        :rules="canEdit(ql)&&(!ql.qlqsrq||!ql.qljsrq)?formRules.intRules:[]"
                    ></bit-input>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input-2
                        :disabled="!canEdit(ql)&&+ql.sfyx!=1"
                        :required="canEdit(ql)" 
                        uppercase 
                        auto-grow 
                        :label="'抵押物价值'" 
                        v-model="ql.pgjg" 
                        suffix="万元" 
                        :rules="canEdit(ql)?formRules.NOEmpty:[]"
                    ></bit-input-2>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input-2
                        :disabled="!canEdit(ql)&&+ql.sfyx!=1"
                        :required="canEdit(ql)" 
                        uppercase 
                        auto-grow 
                        label="被担保债权数额" 
                        placeholder="请输入金额"
                        v-model="ql.cjjg" 
                        suffix="万元" 
                        :rules="canEdit(ql)?formRules.NOEmpty:[]"
                    ></bit-input-2>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input 
                        disabled
                        auto-grow 
                        label="抵押合同号" 
                        v-model="data.hd.ywbh" 
                    ></bit-input>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input 
                        disabled
                        auto-grow 
                        label="借款合同号" 
                        v-model="data.hd.ywbh" 
                    ></bit-input>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input 
                        :disabled="!canEdit(ql)&&+ql.sfyx!=1"
                        auto-grow 
                        label="担保范围"
                        v-model="ql.wqqk" 
                    ></bit-input>
                </v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="data.hCount>1">
									<bit-input
										disabled 
										auto-grow 
										date 
										label="坐落" 
										v-model="ql.zl"
									></bit-input>
								</v-col>
            </v-row>
        </v-card>
    </div>
</template>

<script>
import { formRules } from '@/common/validate-rules.js';
import { http_noLoadingAndErrorMsg } from '@/common/http';
export default {
    name:'dyqxx',
    data(){
        return {
            formRules,
        }
    },
    props: {
		qlarr: {
			type: Array,
			default: () => {
				return [];
			}
		},
        ywdy: {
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
	
	},
    watch:{
        qlarr: {
            handler() {
                if(this.qlarr.length == 0){
                    this.addql()
                    http_noLoadingAndErrorMsg.post('/spfzjjg/gjjGetDkxx',{ywbh:this.data.ywbh}).then(res=>{
                        this.$loading.hide();
                        if(res){
                            try{
                                let data = JSON.parse(res)
                                console.log(data)
                                this.qlarr[0].qlqsrq =  data.DKKSSJ 
                                this.qlarr[0].qljsrq =  data.DKJSSJ
                                this.qlarr[0].cjjg =  data.ZZQSE
                                this.qlarr[0].pgjg =  data.DYWJZ 
                                this.qlarr[0].dklb = '公积金贷款'
                                this.$forceUpdate();
                            }catch(e){
                                this.$message.error('未自动获取到公积金贷款信息，请手工填写')
                            }
                 
                        }else{
                            this.$message.error('未自动获取到公积金贷款信息，请手工填写')
                        }
                        
                    }).catch(err=>{
                        this.$message.error('未自动获取到公积金贷款信息，请手工填写')
                    })
                }
            },
            deep: true,
            immediate: true,
        },
    },
    mounted(){
        if(this.qlarr&&this.qlarr.lengtn<1){
            this.addql()
        }
      
    },
    methods:{
        canEdit(){
			if(this.ywdy.hddy.hdwzh=='首活动'){
                return true
            }else{
                false
            }
		},
        addql(){
            let hList = [];
            this.data.yd_f.zhlist.forEach(zh=>{
                if(zh.hlist){
                    zh.hlist.forEach(h=>{
                        hList.push(h)
                    })
                }
            })
            let obj = {
                fwdm: this.data.yd_ql.dyq[ 0 ].fwdm ? this.data.yd_ql.dyq[ 0 ].fwdm : '',
                djdydm: this.data.yd_ql.dyq[ 0 ].djdydm ? this.data.yd_ql.dyq[ 0 ].djdydm : '',
                hdjdydm: this.data.yd_ql.dyq[ 0 ].hdjdydm ? this.data.yd_ql.dyq[ 0 ].hdjdydm : '',
                cjjg: '',
                qllx: this.data.yd_ql.dyq[ 0 ].qllx ? this.data.yd_ql.dyq[ 0 ].qllx : '',
                pgjg: this.data.yd_ql.dyq[ 0 ].cjjg ? this.data.yd_ql.dyq[ 0 ].cjjg : '',
                qlxz: this.data.yd_ql.dyq[ 0 ].qlxz ? this.data.yd_ql.dyq[ 0 ].qlxz : '',
                sm: this.data.yd_ql.dyq[ 0 ].sm ? this.data.yd_ql.dyq[ 0 ].sm : '',
                sfyx: '1'
            }
            hList.forEach(h=>{
                this.qlarr.push( {
                    ...obj,
                    ...{
                        fwdm:h.fwdm,
                        djdydm:h.djdydm,
                        hdjdydm:h.hdjdydm,
                        zl:h.zl,
                    }
                } );
            })
            this.$forceUpdate();
        },
        delql(index){
            this.qlarr.splice(index,1);
			this.$forceUpdate();
        },
        //贷款类别改变
        selectchange(ql,index){
					return false
            // let index2 = index
            // if(this.qlarr.length<2){
            //     return false
            // }else{
            //     let dklb = ql.dklb
            //     let count = 0
            //     this.qlarr.forEach(ql=>{
            //         if(ql.dklb==dklb){
            //             count = count + 1
            //         }
            //     })
            //     if(count>=2){
            //         this.$confirm('贷款类别不能重复!', [{ text: '知道了' ,onPress:()=>{
            //             this.qlarr[index2].dklb = null 
            //             this.$forceUpdate()
            //         }},]);
            //     }
            // }

        },
    },
}
</script>

<style lang="scss" scoped>
.tool-btn-div{
		width: 100%;
		display: flex;
		justify-content: flex-end;
		align-items: center;
		padding-right: 3px;
		
	}
</style>