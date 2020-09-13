<template>
    <div>
        <v-stepper :value="stepNow"
                   vertical
                   light
                   style="box-shadow: none">
            <template v-for="n in steps.length">
                <v-stepper-step
                    :key="`${n}-step`"
                    :step="n"
                    @click="stepClick(n)">
                    {{ steps[n - 1].title }}
                </v-stepper-step>


                <v-stepper-content :key="`${n}-content`"
                                   :step="n">

                    <!--    动态插入各章节内容 根据ref挂载   -->
                    <component :is="steps[n-1].name"
                               v-model="htnr"
                               :yw-info="ywInfo"
                               :ycnr.sync="ycnr"
                               class="ht-step"
                               v-if="n === stepNow"
                    ></component>
                </v-stepper-content>
            </template>
        </v-stepper>

        <v-btn fixed
               fab
               bottom
               right
               dark
               class="btn_fab_r_2"
               color="green"
               @click="saveHt"
        >
            保存
        </v-btn>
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
        <v-btn fixed
               fab
               bottom
               right
               dark
               class="btn_fab_r_4"
               color="indigo"
               v-if="stepNow < steps.length"
               @click="nextStep"
        >
            下一章
        </v-btn>
        <v-btn fixed
               bottom
               right
               fab
               dark
               :class="stepNow < steps.length? 'btn_fab_r_5' : 'btn_fab_r_4'"
               color="red"
               v-if="stepNow !== 1"
               @click="previousStep"
        >
            上一章
        </v-btn>

        <!--        <v-speed-dial-->
        <!--		    v-if="ifShow"-->
        <!--                v-model="operation"-->
        <!--                bottom-->
        <!--                right-->
        <!--                fixed-->
        <!--                direction="left"-->
        <!--                @click.stop="operation = !operation"-->
        <!--                :open-on-hover="$vuetify.breakpoint.mdAndUp"-->
        <!--                transition="slide-x-reverse-transition"-->
        <!--        >-->
        <!--            <template v-slot:activator>-->
        <!--                <v-btn-->
        <!--                        v-model="operation"-->
        <!--                        color="blue darken-2"-->
        <!--                        dark-->
        <!--                        fab-->

        <!--                >-->
        <!--                    <v-icon v-if="operation" style="visibility: hidden;">mdi-close</v-icon>-->
        <!--                    <v-icon v-else>mdi-menu-open</v-icon>-->
        <!--                </v-btn>-->
        <!--            </template>-->
        <!--            <v-btn-->
        <!--                    fab-->
        <!--                    dark-->
        <!--                    color="green"-->
        <!--                    @click="saveHt"-->
        <!--            >-->
        <!--                保存-->
        <!--            </v-btn>-->
        <!--            <v-btn-->
        <!--                    fab-->
        <!--                    dark-->
        <!--                    color="indigo"-->
        <!--                    v-if="stepNow < steps.length"-->
        <!--                    @click="nextStep"-->
        <!--            >-->
        <!--                下一章-->
        <!--            </v-btn>-->
        <!--            <v-btn-->
        <!--                    fab-->
        <!--                    dark-->
        <!--                    v-if="stepNow !== 1"-->
        <!--                    color="red"-->
        <!--                    @click="previousStep"-->
        <!--            >-->
        <!--                上一章-->
        <!--            </v-btn>-->
        <!--        </v-speed-dial>-->
    </div>
</template>

<script>
import {http_no_response} from '@/common/http'
import {steps, chapters} from './cfg'
import {
    queryContractDataByYwbh,
    saveContractData,
    queryContractHistoryData,
    saveContractHistoryData,
    htlx,
    SAVE_SUCCESS_MSG
} from '@/apis/ctt-ht'

export default {
    name: "qfht",
    components: {
        ...chapters()
    },
    data() {
        return {
            ifShow: true,
            operation: true,
            stepNow: 1,
            steps,
            //业务Json数据
            ywInfo: {
                zrf: [{}],
                srf: [{
                    srfdlr: [{}]
                }],
                jjjg: {},
                h: [{}]
            },
            htnr: {},
            ycnr: {},
            //幢编码用于模板使用
            zhbm: undefined,
            ywbh: '',
        }
    },
    computed: {},
    watch: {
        steps(val) {
            if (this.stepNow > val.length) {
                this.stepNow = val.length
            }
        },
    },
    methods: {
        previousStep() {
            if (this.stepNow > 1) {
                this.stepNow = this.stepNow - 1
            }
        },
        nextStep() {
            if (this.stepNow < this.steps.length) {
                this.stepNow = this.stepNow + 1
            }
        },
        stepClick(val) {
            if (val === this.stepNow) {
                this.stepNow = 0
            } else {
                this.stepNow = val
            }
        },
        saveHt() {
            let data = {...this.ywInfo}
            this.htnr.hasSaved = true
            data.htnr = this.htnr
            //发送请求
            saveContractData(data).then(() => {
                this.$message.success(SAVE_SUCCESS_MSG)
                this.ywPdfPushTrigger()
            })
            saveContractHistoryData(htlx.spqfht, this.ycnr)
        },
        printHt() {
            let data = {...this.ywInfo,}
            this.htnr.hasSaved = true
            data.htnr = this.htnr
            //发送请求
            saveContractData(data).then((res) => {
                this.ywInfo.hasSaved = true
                let pdfUrl = `${window.baseConfig.baseUrl}/export/file/download?id=1005&ywbh=${this.ywbh}`
                const allUrl = '/pdf-view?pdfUrl=' + encodeURIComponent(pdfUrl)
                console.log(allUrl)
                this.$router.push(allUrl)
            })
        },
        ywPdfPushTrigger() {
            let pdfUrl = `${window.baseConfig.baseUrl}/export/file/download?id=1005&ywbh=${this.ywbh}&isup=1&wjxh=50`
            http_no_response.get(pdfUrl)
        }
    },
    mounted() {
        this.zhbm = this.$route.query.zhbm
        this.ifShow = this.$route.query.ifshow ? false : true;
        //获取请求数据
        if (this.$route.query.ywbh) {
            this.ywbh = this.$route.query.ywbh
            let data = {
                "ywbh": this.$route.query.ywbh,
                "htlx": htlx.spqfht
            }
            queryContractDataByYwbh(data).then((res) => {
                this.ywInfo = res
                this.htnr = this.ywInfo.htnr;
                //未保存过当前业务的合同数据，【计价方式，单价币种，单价，总价币种，总价】，取返回的数据
                if (!this.htnr || !this.htnr.hasSaved) {
                    console.log("未保存过当前业务的合同数据");
                    this.htnr.t6p1_1 = this.ywInfo.t6p1_1;
                    this.htnr.t6p3_1 = this.ywInfo.t6p3_1;
                    this.htnr.t6p3_2 = this.ywInfo.t6p3_2;
                    this.htnr.t6p3_3 = this.ywInfo.t6p2_3;
                    this.htnr.t6p3_4 = this.ywInfo.t6p3_4;
                }
                //户中层高，阳台数等数据分配其他变量保存
                if (!this.htnr.hInfo) {
                    this.htnr.hInfo = []
                }
                for (let index = 0; index < this.ywInfo.h.length; index++) {
                    if (!this.htnr.hInfo[index]) {
                        this.htnr.hInfo[index] = {}
                    }
                    this.htnr.hInfo[index] = {...this.ywInfo.h[index], ...this.htnr.hInfo[index]}
                }

                //总价使用业务信息，并不可更改
                this.htnr.t6p2_4 = this.ywInfo.t6p3_4;
                this.htnr.t6p3_4 = this.ywInfo.t6p3_4;
                this.htnr.t6p4_2 = this.ywInfo.t6p3_4;
                this.htnr.t6p5_3 = this.ywInfo.t6p3_4;
            })
        } else {
            this.$message.error('未获取到 ywbh的值')
        }

        //加载预存数据
        queryContractHistoryData(htlx.spqfht).then(resp => {
            this.ycnr = resp.ycnr
        })

    },
    beforeRouteLeave(to, from, next) {
        if (!this.htnr.hasSaved) {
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
