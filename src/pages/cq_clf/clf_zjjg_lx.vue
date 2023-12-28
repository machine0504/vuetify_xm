<template>
    <div class="page" >
        <div class='page-content'>
            <div class="bit-title">
                <bit-title title="选择监管银行"></bit-title>
            </div>
            <v-card outlined>
                <v-card-text class="pa-1 pb-3 pt-1">
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-select
                            label="监管银行"
                            :noDefault='true'
                            @change="selectchange"
                            :items="jgyh" 
                            v-model='jgyhmc'  
                            item-text="dwqch" 
                            item-value="dwqch"
                        ></bit-select>
                    </v-col>
                </v-card-text>
            </v-card>
            <div v-if="ywdata.jgyh" class="bit-title">
                <bit-title title="解税利息信息"></bit-title>
            </div>
            <v-card v-if="ywdata.jgyh" outlined>
                <v-form ref="submitform" lazy-validation>
                <v-card-text class="pa-1 pb-3 pt-1">
                    <v-row class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input auto-grow disabled label="监管账户" v-model='ywdata.zzh'></bit-input>
                            <!-- <bit-input auto-grow disabled label="收款银行联行号" v-model='ywdata.skyhlhh'></bit-input> -->
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input auto-grow disabled label="可解缴利息" v-model='ywdata.kjjlx'></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input auto-grow disabled label="结息截止时间" v-model='ywdata.jxjzsj'></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input auto-grow required :rules="formRules.NOEmpty"  label="本次解缴金额" v-model='ywdata.jjje'></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input auto-grow required label="非税票号" :rules="formRules.NOEmpty" v-model='ywdata.fsph'></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input auto-grow  label="收款账户名称" v-model='ywdata.skzhmc'></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input auto-grow  label="收款账号" v-model='ywdata.skzh'></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" @click="showbankdialog = true" cols="12" sm="12" md="6" lg="4">
                            <bit-input auto-grow  label="收款银行名称" readonly v-model='ywdata.skyhmc'></bit-input>
                        </v-col>
                    </v-row>
                   
                </v-card-text>
                </v-form>
            </v-card>
        </div>
        <btn ref="btn" :btnType="btnType"></btn>
        <bankselect :title='titleString' :showbank='showbankdialog' @bankid='khyhFn' @cancel='showbankdialog=false'></bankselect> 
    </div>
</template>

<script>
import btn from '@/components/modules/btn';
import bankselect from './components/bankselect.vue'
import { formRules } from '@/common/validate-rules.js';
    export default{
        name:"clf_zjjg_lx",
        components:{btn,bankselect},
        data(){
            return {
                jgyh:[],
                yh:"",
                ywdata:{},
                btnType:{},
                titleString:'选择收款银行名称',
                showbankdialog:false,
                formRules,
                jgyhmc:""
            }
        },
        mounted(){
            this.$loading.show()
            this.$api.getDwListByDwlb({dwlb:'监管银行',js:'存量房监管账户'}).then(res=>{
                this.jgyh = res
                this.$loading.hide()
            })
        },
        methods:{
            selectchange(){
                let chaxun = true
                if(chaxun){
                    chaxun = false
                    this.$loading.show()
                    this.$http.post('/clfzjjg/queryInterest',{body:this.jgyhmc}).then(res=>{
                        this.ywdata = res
                        chaxun = true
                        this.btnTypeFn()
                    })
                }else{
                    return false
                }
               
            },
            btnTypeFn(){
                this.btnType = {backFn:'否',btns:[]}
                if(this.ywdata.kjjlx==''||this.ywdata.kjjlx==null||this.ywdata.kjjlx==undefined){
                    this.$message.error('可解缴利息必须大于0')
                    return false
                }
                if(this.ywdata.jjje>this.ywdata.kjjlx){
                    this.$message.error('本次解缴金额必须小于可解缴利息')
                    return false
                }
                this.btnType.btns.push({str: `提交解税利息`,color: '#1976d2',fn:async()=>{
                    if(this.$refs.submitform.validate()){
                        this.$loading.show()
                        this.$http.post('/v2/business/create/submit',{...this.ywdata}).then(res=>{
                            this.$message.success('提交成功')
                            this.$router.push({path:"/zjjg_js"})
                        })
                    }else{
                        this.$message.error('必填信息未填写完整，或格式错误')
                    }
                   
                }})
            },
            //接受开户银行的信息
            khyhFn(obj){
                
                    console.log(obj)
                    this.ywdata.skyhmc = obj.yhmc
                    this.ywdata.skyhlhh = obj.lhh
                
            },
        }

    }
</script>

<style lang="scss" scoped>
.pdf-button{
    position: fixed;
    top: 70px;
    right: 30px;
    
    z-index:20;
}
.page{
	box-sizing: border-box;
	width: 100%;
	position: fixed;
    height: 100%;
	z-index: 4;
	top: 60px;
	left: 0;
    padding: 10px;
}
.page-content{
    height: calc(100% - 120px);
    overflow-y: scroll;
    
}
</style>