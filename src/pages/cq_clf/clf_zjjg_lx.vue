<template>
    <div class="page" >
        <div class='page-content' v-show='!showpdf'>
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
                            v-model='yh'  
                            item-text="text" 
                            item-value="value"
                        ></bit-select>
                    </v-col>
                </v-card-text>
            </v-card>
            <div class="bit-title">
                <bit-title title="解税利息信息"></bit-title>
            </div>
            <v-card outlined>
                <v-card-text class="pa-1 pb-3 pt-1">
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input auto-grow disabled label="监管账户" v-model='ywdata.zzh'></bit-input>
                        <bit-input auto-grow disabled label="可解缴利息" v-model='ywdata.kjjlx'></bit-input>
                        <bit-input auto-grow disabled label="结息利率" v-model='ywdata.jxln'></bit-input>
                        <bit-input auto-grow disabled label="结息截止时间" v-model='ywdata.jxjzsj'></bit-input>
                        <bit-input auto-grow  label="本次解缴金额" v-model='ywdata.jjje'></bit-input>
                        <bit-input auto-grow  label="非税票号" v-model='ywdata.fsph'></bit-input>
                        <!-- <bit-input auto-grow disabled label="收款银行联行号" v-model='ywdata.skyhlhh'></bit-input> -->
                        <bit-input auto-grow  label="收款账户名称" v-model='ywdata.skzhmc'></bit-input>
                        <bit-input auto-grow  label="收款账号" v-model='ywdata.skzh'></bit-input>
                        <bit-input auto-grow  label="收款银行名称" v-model='ywdata.skzh'></bit-input>
                    </v-col>
                </v-card-text>
            </v-card>
        </div>
        <btn ref="btn" :btnType="btnType"></btn>
    </div>
</template>

<script>
    export default{
        name:"clf_zjjg_lx",
        data(){
            return {
                jgyh:[],
                yh:"",
                ywdata:{},
                btnType:{}
            }
        },
        mounted(){
            this.$loading.show()
            this.$api.getDwListByDwlb({dwlb:'监管银行'}).then(res=>{
                this.jgyh = res
                this.$loading.hide()
            })
        },
        methods:{
            selectchange(){

            },
            btnTypeFn(){
                this.btnType = {backFn:'否',btns:[]}
                this.btnType.btns.push({str: `提交解税利息`,color: '#1976d2',fn:async()=>{
                    this.$loading.show()
                    this.$http.post('/v2/business/create/submit',{...this.ywdata}).then(res=>{
                        this.$message.success('提交成功')
                        this.$router.push({path:"/index"})
                    })
                }})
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