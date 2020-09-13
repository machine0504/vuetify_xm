<template>
    <v-container >
        <v-row  class="ht-step">
            <v-col cols="12">
                <HtContent v-model="htnr" :yw-info="ywInfo" :ycnr.sync="history" v-if="showContent"/>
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
        htlx,
        queryContractDataByYwbh,
        queryContractHistoryData,
        saveContractData,
        saveContractHistoryData,
		SAVE_SUCCESS_MSG
    } from '@/apis/ctt-ht'
    import http_no_response from '@/common/http'


    export default {
        name: "zlht",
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
                let data = {...this.ywInfo}
                this.htnr.hasSaved = true
                data.htnr = this.htnr
                //发送请求
                saveContractData(data).then((res) => {
                    //保存成功后操作
                    this.$message.success(SAVE_SUCCESS_MSG)
                    this.ywPdfPushTrigger()
                })
                saveContractHistoryData(htlx.zlht,this.ycnr)
            },
            printHt(){
                let data = {...this.ywInfo,}
                this.htnr.hasSaved = true
                data.htnr = this.htnr
                //发送请求
                saveContractData(data).then((res) => {
                    //todo 保存成功后操作
                    // this.$message.success(SAVE_SUCCESS_MSG)
                    let pdfUrl = `${window.baseConfig.baseUrl}/export/file/download?id=1015&ywbh=${this.ywbh}`
                    const allUrl = '/pdf-view?pdfUrl=' + encodeURIComponent(pdfUrl)
                    console.log(allUrl)
                    this.$router.push(allUrl)
                })
            },
            ywPdfPushTrigger() {
                let pdfUrl = `${window.baseConfig.baseUrl}/export/file/download?id=1015&ywbh=${this.ywbh}&isup=1&wjxh=60`
                http_no_response.post(pdfUrl)
            }
        },
        created() {
            if(this.$route.query.ywbh ) {
                this.ywbh = this.$route.query.ywbh
                let data = {
                    "ywbh": this.$route.query.ywbh,
                    "htlx": htlx.zlht
                }
                queryContractDataByYwbh(data).then((res) => {
                    this.ywInfo = res
                    this.htnr = this.ywInfo.htnr
                    this.ywInfoIsOk = true
                })
            }else{
                this.$message.error('未获取到 ywbh的值')
            }
            //加载预存数据
            queryContractHistoryData(htlx.zlht).then(resp => {
                this.ycnr = resp.ycnr
                this.ycnrIsOk = true
            })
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
        beforeRouteLeave(to,from,next){
            if(!this.htnr.hasSaved){
                this.saveHt()
            }else {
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
