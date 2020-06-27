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
                    {{steps[n -1].title}}
                </v-stepper-step>


                <v-stepper-content :key="`${n}-content`"
                                   :step="n">

                    <!--    动态插入各章节内容 根据ref挂载   -->
                    <component :is="steps[n-1].name"
                               v-model="htnr"
                               :yw-info="ywInfo"
                               class="ht-step"></component>
                </v-stepper-content>
            </template>
        </v-stepper>
        <v-speed-dial
                v-model="operation"
                bottom
                right
                fixed
                direction="left"
                transition="slide-x-reverse-transition"
                @click.stop="operation = !operation"
                @mouseover.stop="operation = true"
                @mouseout.stop="operation = false"

        >
            <template v-slot:activator>
                <v-btn
                        v-model="operation"
                        color="blue darken-2"
                        fab
                        dark
                >
                    <v-icon v-if="operation">mdi-close</v-icon>
                    <v-icon v-else>mdi-plus</v-icon>
                </v-btn>
            </template>
            <v-btn
                    fab
                    dark
                    color="green"
                    @click="saveHt"
            >
                提交
            </v-btn>
            <v-btn
                    fab
                    dark
                    color="indigo"
                    v-if="stepNow < steps.length"
                    @click="nextStep"
            >
                下一章
            </v-btn>
            <v-btn
                    fab
                    dark
                    v-if="stepNow !== 1"
                    color="red"
                    @click="previousStep"
            >
                上一章
            </v-btn>
        </v-speed-dial>
    </div>
</template>

<script>
    import {chapters, steps} from './cfg'
    import {queryContractDataByYwbh, saveContractData} from '../../../../apis/ctt-ht'


    export default {
        name: "qfht",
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
                data.htnr = this.htnr
                //发送请求
                saveContractData(data).then(() => {
                    this.$message.success('保存成功！')
                })
            }
        },
        mounted() {
            if (this.$route.query.ywbh) {
                let data = {
                    "ywbh": this.$route.query.ywbh,
                    "ywmcxh": this.$route.query.ywmcxh ? this.$route.query.ywmcxh : 3101
                }
                queryContractDataByYwbh(data).then((res) => {
                    this.ywInfo = res
                    this.htnr = this.ywInfo.htnr
                })
            } else {
                this.$message.error('未获取到 ywbh的值')
            }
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
