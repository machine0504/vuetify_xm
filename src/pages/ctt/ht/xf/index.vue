<template>
    <div id="ht-edit">
        <v-stepper :value="stepNow" vertical light style="box-shadow: none">
            <template v-for="n in steps.length">
                <v-stepper-step
                        :key="`${n}-step`"
                        :step="n"
                        @click="stepClick(n)">
                    {{steps[n -1].title}}
                </v-stepper-step>


                <v-stepper-content :key="`${n}-content`" :step="n">

                    <!--    动态插入各章节内容 根据ref挂载   -->
                    <component :is="steps[n-1].name" v-model="htnr" :yw-info="ywInfo" class="ht-step"></component>
                </v-stepper-content>
            </template>
        </v-stepper>
        <v-speed-dial
                v-model="operation"
                bottom
                right
                direction="left"
                open-on-hover
                transition="slide-x-reverse-transition"
        >
            <template v-slot:activator>
                <v-btn
                        v-model="operation"
                        color="blue darken-2"
                        dark
                        fab
                >
                    <v-icon v-if="operation">mdi-close</v-icon>
                    <v-icon v-else>mdi-plus</v-icon>
                </v-btn>
            </template>
            <v-btn
                    fab
                    dark
                    color="green"
            >
                提交
            </v-btn>
            <v-btn
                    fab
                    dark
                    color="indigo"
                    v-if="stepNow < steps.length"
            >
                下一张
            </v-btn>
            <v-btn
                    fab
                    dark
                    v-if="stepNow !== 1"
                    color="red"
            >
                上一章
            </v-btn>
        </v-speed-dial>
    </div>
</template>

<script>
    import {steps, chapters} from './cfg'
    import {queryContractDataByYwbh, saveContractData} from '../../../../apis/ctt-ht'


    export default {
        name: "xfht",
        components: {
            ...chapters()
        },
        data() {
            return {
                operation: false,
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
                htnr: {}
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
            previousStep(n) {
                if (n === 1) {
                    this.stepNow = 1
                } else {
                    this.stepNow = n - 1
                }
            },
            nextStep(n) {
                if (n === this.steps.length) {
                    this.stepNow = 1
                } else {
                    this.stepNow = n + 1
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
                data.htnr = this.htnr
                //发送请求
                saveContractData(data).then((res) => {
                    //todo 保存成功后操作
                    this.$message.success(res)
                })
            }
        },
        mounted() {
            //todo 获取请求数据
            let data =  {
                "ywbh":2020022600002,
                "ywmcxh": 3101
            }
            queryContractDataByYwbh(data).then((res) => {
                this.ywInfo = res
                this.htnr = this.ywInfo.htnr
            })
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

    #ht-edit .v-speed-dial {
        position: absolute;
    }

    #ht-edit .v-btn--floating {
        position: relative;
    }
</style>
