<template>
    <div>
        <v-stepper v-model="e1" vertical>
            <template v-for="n in steps.length">
                <v-stepper-step
                        :key="`${n}-step`"
                        :complete="e1 > n"
                        :step="n"
                        :editable="editable"
                >
                    {{steps[n -1].title}}
                </v-stepper-step>


                <v-stepper-content :key="`${n}-content`" :step="n">


                    <!--    动态插入各章节内容 根据ref挂载   -->
                    <component  :is="steps[n-1].name" v-model="ywInfo"></component>

                    <v-row justify="center">

                        <v-btn color="primary" @click="previousStep(n)" class="mt-6">
                            上一章
                        </v-btn>
                        <v-btn color="primary" @click="nextStep(n)" class="mt-6 ml-3" v-if="e1 < steps.length">
                            下一章
                        </v-btn>
                        <v-btn color="primary" @click="nextStep(n)" class="mt-6 ml-3" v-else>
                            提交
                        </v-btn>
                    </v-row>
                </v-stepper-content>
            </template>

        </v-stepper>
    </div>
</template>

<script>
    import {steps,chapters} from './cfg'
    import chapter3 from '../qf/chapter3'
    import {queryContractDataByYwbh} from '../../../../apis/ctt-ht'

    export default {
        name: "xfht",
        components:{
          ...chapters()
        },
        data() {
            return {
                e1: 1,
                steps: steps,
                altLabels: true,
                editable: true,
                //业务Json数据
                ywInfo:{},
                com:'chapter3'
            }
        },
        computed: {},
        watch: {
            steps(val) {
                if (this.e1 > val.length) {
                    this.e1 = val.length
                }
            },
        },

        methods: {
            previousStep(n){
                if (n === 1) {
                    this.e1 = 1
                } else {
                    this.e1 = n - 1
                }
            },
            nextStep(n) {
                if (n === this.steps.length) {
                    this.e1 = 1
                } else {
                    this.e1 = n + 1
                }
            },
            getChapterId(index) { //index 从 0 开始
                return 'chapter' + index
            }
        },
        created() {
            this.ywInfo = queryContractDataByYwbh({
                "ywbh":2020022600002,
                "ywmcxh": 3101
            })
            console.log(this.ywInfo)
        }
    }
</script>

<style scoped>

</style>
