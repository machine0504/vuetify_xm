<template>
    <div class="page" v-if='!isLoad'>
        <div class='page-content'>
            <div class="bit-title" >
                <div class="bit-title">
                    <bit-title title="资金冲正详情"></bit-title>
                </div>
                <v-form ref="submitform" lazy-validation>
                <v-card outlined >
                    <v-card-text class="pa-1 pb-3 pt-1"  >
                        <v-row class="pa-0 ma-0"  >
                            <v-col class="pa-0 px-2"  cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled  auto-grow label="资金冲正业务编号" v-model='dataInfo.ywbh'></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2"  cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled  auto-grow label="监管银行" v-model='dataInfo.regulatedBankName'></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2"  cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled  auto-grow label="监管账号" v-model='dataInfo.regulatedBankNum'></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2"  cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled  auto-grow label="买方户名" v-model='dataInfo.buyerAccountName'></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2"  cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled  auto-grow label="买方预留卡号" v-model='dataInfo.buyerAccountNumber'></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2"  cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled  auto-grow label="付款人户名" v-model='dataInfo.payerAccountName'></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2"  cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled  auto-grow label="付款人卡号" v-model='dataInfo.payerAccountNumber'></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2"  cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled  auto-grow label="银行流水号" v-model='dataInfo.bankSerialNumber'></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2"  cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled  auto-grow label="付款时间" v-model='dataInfo.paymentDate'></bit-input>
                            </v-col>
                        </v-row>
                    </v-card-text>
                </v-card>
                </v-form>
            </div>
        
           
            
            
            
        </div>
        <btn ref="btn" :btnType="btnType"></btn>
      
    </div>
</template>

<script>

import btn from '@/components/modules/btn';

export default {
    name:'fwcz_clf_cz',
    components:{
        btn
    },
    async mounted(){

        //获取ywdy
		this.ywbh = this.$route.query.ywbh
        this.ywxh = this.$route.query.ywxh
        this.$loading.show()
        await this.getYwdy()
        this.dataInfo =  await this.$http.get(' /v2/business/query/justify?ywbh='+this.ywbh)
        this.btnTypefn()
		
		
    },
    data(){
        return {
           ywbh:'',
           isLoad:true,
           btnType:{},
           dataInfo:{},
           ywdy:{},
        }
    },
    methods:{
       
        btnTypefn(){
            if(this.ywdy.hddy.hdmc=='申请'){
                this.btnType = {
                    backFn:'否',
                    btns:[
                        {
                            str: `提交`,
                            color: '#1976d2',
                            fn: async () => {
                                this.$loading.show()
                                this.$api.submitData({ywbh: this.$route.query.ywbh,yijian: '同意',ywxh: this.ywxh}).then(res=>{
                                    this.$message.success('资金冲正提交成功')
                                    this.$router.push({path:"/index"})
                                })
                            }
                        },
                    
                    ]
                }
            }
            this.$loading.hide()
            this.isLoad = false
        },
        getYwdy() {
            return new Promise((resolve,reject)=>{
                this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(async (res) => {
                    this.ywdy = res;
                    resolve()
                });
            })
        },
    }
}
</script>

<style lang="scss" scoped>
.page{
	box-sizing: border-box;
	width: 100%;
	position: fixed;
	z-index: 4;
	top: 60px;
	left: 0;
    padding: 10px;
    height: 100%;
}
.page-content{
    height: calc(100% - 60px);
    padding-bottom: 60px;
    overflow-y: scroll;
}
</style>>

