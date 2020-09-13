<template>
    <v-container >
        <v-row  class="ht-step">
            <v-col cols="12">
                <HtContent v-model="htnr" :yw-info="ywInfo" :ycnr.sync="ycnr" v-if="showContent"/>
            </v-col>
        </v-row>
        <v-btn
            @click="printHt"
            fixed
            fab
            bottom
            right
            dark
            class="btn_fab_r_3"
            color="green"

        >
            预览
        </v-btn>
		<v-btn
                @click="saveHt"
                fixed
                fab
                bottom
                right
                dark
                class="btn_fab_r_2"
                color="primary"

        >
           保存
        </v-btn>
    </v-container>
</template>

<script>
    import HtContent from './HtContent'
    import {
        queryContractDataByYwbh,
        saveContractData,
        htlx,
        saveContractHistoryData,
        queryContractHistoryData,
		SAVE_SUCCESS_MSG
    } from '@/apis/ctt-ht'
    import {http_no_response} from '@/common/http'


    export default {
        name: "qfht",
        components: {
            HtContent
        },
        data() {
            return {
                //业务Json数据
                ywInfo: {
                    zrf:[{}],
                    srf:[{
                        srfdlr:[{}]
                    }],
                    jjjg:{},
                    h:[{}]
                },
                htnr: {},
                ycnr:{},
                //控制合同数据收到后显示合同
                ywInfoIsOk:false,
                ycnrIsOk:false,
                showContent:false,
                ywbh:'',
            }
        },
        computed: {},
        methods: {
            saveHt() {
                let data = {...this.ywInfo,}
                this.htnr.hasSaved = true
                data.htnr = this.htnr
                //发送请求
                saveContractData(data).then((res) => {
                    //保存成功后操作
                    this.$message.success(SAVE_SUCCESS_MSG)
                    this.ywInfo.hasSaved = true
                    this.ywPdfPushTrigger()
                })
                saveContractHistoryData(htlx.dydbht,this.ycnr)
            },
            printHt(){
                let data = {...this.ywInfo,}
                this.htnr.hasSaved = true
                data.htnr = this.htnr
                //发送请求
                saveContractData(data).then((res) => {
                    this.ywInfo.hasSaved = true
                    let pdfUrl = `${window.baseConfig.baseUrl}/export/file/download?id=1018&ywbh=${this.ywbh}`
                    const allUrl = '/pdf-view?pdfUrl=' + encodeURIComponent(pdfUrl)
                    console.log(allUrl)
                    this.$router.push(allUrl)
                })
            },
            ywPdfPushTrigger() {
                let pdfUrl = `${window.baseConfig.baseUrl}/export/file/download?id=1018&ywbh=${this.ywbh}&isup=1&wjxh=54`
                http_no_response.post(pdfUrl)
            }
        },
        watch:{
            ywInfoIsOk(val){
                if(val && this.ycnrIsOk){
                    this.showContent = true
                }
            },
            ycnrIsOk(val){
                if(val && this.ywInfoIsOk){
                    this.showContent = true
                }
            }
        },
        created() {
            if(this.$route.query.ywbh ) {
                this.ywbh = this.$route.query.ywbh
                let data = {
                    ywbh: this.$route.query.ywbh,
                    htlx: htlx.dydbht
                }
                queryContractDataByYwbh(data).then((res) => {
                    res.dyqr = []
                    this.ywInfo = res
                    this.htnr = this.ywInfo.htnr
                    //未保存过当前业务的合同数据，【总价】，取业务返回的数据
                    // if(!this.htnr || !this.htnr.hasSaved){
                    //     console.log("未保存过当前业务的合同数据");
                        this.htnr.t2p1_1 = this.ywInfo.t6p3_4;
                    // }
                    //使用页面传递的数据
                    if(!this.htnr.hasSaved){
                        let dysj = this.$bit.router.get(this)
                        if(dysj){
                            if(!this.ywInfo.pgjg && dysj.pgjg){
                                this.ywInfo.pgjg = dysj.pgjg
                            }
                            if(!this.ywInfo.cjjg && dysj.cjjg){
                                this.ywInfo.cjjg = dysj.cjjg
                            }
                            if(!this.ywInfo.qlqsrq && dysj.qlqsrq){
                                this.ywInfo.qlqsrq = dysj.qlqsrq
                            }
                            if(!this.ywInfo.qljsrq && dysj.qljsrq){
                                this.ywInfo.qljsrq = dysj.qljsrq
                            }
                        }
                    }
                    this.ywInfoIsOk = true
                })
            }else{
                this.$message.error('未获取到 ywbh的值')
            }

            //加载预存数据
            queryContractHistoryData(htlx.dydbht).then(resp => {
                this.ycnr = resp.ycnr
                this.ycnrIsOk = true
            })
        },
        beforeRouteLeave(to,from,next){
            if(!this.htnr.hasSaved){
                this.saveHt()
            }else{
                this.ywPdfPushTrigger()
            }
            next()
        }
    }
</script>

<style>
    .ht-step p {
        text-indent: 2em;
        line-height: 2.5em;
        margin-bottom: 0;
    }

    .ht-step h3 {
        margin-bottom: 20px;
        margin-top: 15px;
    }

    .ht-step input {
        text-align: center;
    }

    .ht-step label {
        text-indent: 0;
    }
</style>
