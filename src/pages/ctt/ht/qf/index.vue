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
        <v-btn
                v-if="zhbm==555"
                @click="applyTemplateOnZh"
                fixed
                fab
                bottom
                right
                dark
                color="primary"
                style="bottom: 76px"

        >
           加载<br/>模板
        </v-btn>
        <v-speed-dial
		v-if="ifshow"
                v-model="operation"
                bottom
                right
                fixed
                direction="left"
                @click.stop="operation = !operation"
                :open-on-hover="$vuetify.breakpoint.mdAndUp"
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
                    @click="saveHt"
            >
                保存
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
    import {steps, chapters} from './cfg'
    import {queryContractDataByYwbh, saveContractData} from '../../../../apis/ctt-ht'

    export default {
        name: "qfht",
        components: {
            ...chapters()
        },
        data() {
            return {
				ifshow: true,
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
                //幢编码用于模板使用
                zhbm: undefined,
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
            },
            applyTemplateOnZh(){
                let data = {
                    "ywbh": 999,
                    "ywmcxh": this.$route.query.ywmcxh ? this.$route.query.ywmcxh : 3101
                }
                queryContractDataByYwbh(data).then((res) => {
                    //只替编辑的换合同内容
                    if(res.htnr){
                        this.htnr = res.htnr
                    }else{
                        this.htnr = {}
                    }
					//单价和总价款
					this.htnr.t6p3_2 = this.ywInfo.t6p3_2;
					this.htnr.t6p3_4 = this.ywInfo.t6p3_4;
					//处理预售信息
					this.htnr.t1p1_1 = this.ywInfo.ysxx.zdqlxz;
					this.htnr.t1p1_2 = this.ywInfo.ysxx.zd;
					this.htnr.t1p1_3 = this.ywInfo.ysxx.zhlx;
					this.htnr.t1p1_4 = this.ywInfo.ysxx.zhao;
					this.htnr.t1p1_5 = this.ywInfo.ysxx.zdmj;
					this.htnr.t1p1_6 = this.ywInfo.ysxx.tdyt;
					this.htnr.t1p1_7 = this.ywInfo.ysxx.zdsyqqsrq;
					this.htnr.t1p1_8 = this.ywInfo.ysxx.zdsyqzzrq;
					
					this.htnr.t1p2_1 = this.ywInfo.ysxx.xmmc;
					this.htnr.t1p2_2 = this.ywInfo.ysxx.zh1;
					this.htnr.t1p2_3 = this.ywInfo.ysxx.zh2;
					
					this.htnr.t2p1_1 = this.ywInfo.ysxx.fzjg;
					this.htnr.ysxkzh = this.ywInfo.ysxx.ysxkzh;
					
					
                })
            }
        },
        mounted() {
            this.zhbm = this.$route.query.zhbm
			this.ifshow = this.$route.query.ifshow?false:true;
            //获取请求数据
            if (this.$route.query.ywbh) {
                let data = {
                    "ywbh": this.$route.query.ywbh,
                    "ywmcxh": this.$route.query.ywmcxh ? this.$route.query.ywmcxh : 3101
                }
                queryContractDataByYwbh(data).then((res) => {
                    this.ywInfo = res
                    this.htnr = this.ywInfo.htnr;
					console.log("this.htnr",this.htnr);
					//预售许可信息this.ywInfo.ysxx
					//未保存过的合同预存数据，默认加载999的模板
					if(!this.htnr.f2p2_1){
						this.applyTemplateOnZh();
					}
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
	
/* 	.theme--light.v-input input, .theme--light.v-input textarea {
	    color: rgba(0, 0, 255, 0.9);
		background-color: #abdfff;
	}
	.theme--light.v-input--is-disabled input{
		color: rgba(85, 85, 0, 0.9);
		background-color: rgba(135, 135, 135, 0.0);
	} */
	
	.some_edit{
		color: rgba(0, 0, 255, 0.9);
		background-color: #c1e8ff;
	}
	
</style>
