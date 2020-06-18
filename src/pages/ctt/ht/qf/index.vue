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
                    <component  :is="steps[n-1].name" v-model="htnr" :yw-info="ywInfo" class="ht-step"></component>

                    <v-row justify="center">

                        <v-btn color="primary" @click="previousStep(n)" class="mt-6" v-if="e1 !== 1">
                            上一章
                        </v-btn>
                        <v-btn color="primary" @click="nextStep(n)" class="mt-6 ml-3" v-if="e1 < steps.length">
                            下一章
                        </v-btn>
                        <v-btn color="primary" @click="saveHt(n)" class="mt-6 ml-3" v-else>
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
    import {queryContractDataByYwbh,saveContractData} from '../../../../apis/ctt-ht'


    export default {
        name: "qfht",
        components:{
            ...chapters()
        },
        data() {
            return {
                e1: 1,
                steps,
                altLabels: true,
                editable: true,
                //业务Json数据
                ywInfo:{
                    zrf:[{}],
                    srf:[{
                        srfdlr:[{}]
                    }],
                    jjjg:{},
                    h:[{}]
                },
                htnr:{}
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
            saveHt(){
                let data = {...this.ywInfo}
                data.htnr = this.htnr
                //发送请求
                saveContractData(data).then((res) =>{
                    //todo 保存成功后操作
                    this.$message.success(res)
                })
            }
        },
        mounted() {
            //todo 获取请求数据
            let data = {
                "ywbh": 2020020300002,
                "ywmcxh": 3101
            }
           queryContractDataByYwbh(data).then(( res)=>{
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
    .ht-step input{
        text-align: center;
    }
    .ht-step label{
        text-indent: 0;
    }
</style>
