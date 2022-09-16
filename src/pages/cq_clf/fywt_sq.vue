<template>
    <div class="page" v-if='!isLoad'>
        <div class='page-content'>
            <div class="bit-title">
                <bit-title title="委托协议"></bit-title>
            </div>
            <v-card outlined>
			<v-card-text class="pa-1 pb-3 pt-1">
            <v-form ref="submitform" lazy-validation>
            <v-row class="pa-0 ma-0">
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input
                        auto-grow
                        disabled
                        label="业务编号"
                        v-model='ywbh'
                    ></bit-input>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select
                        required
                        label="委托方式"
                        :noDefault='true'
                        :items="fangshi" v-model='saveObj.hd.ywxlxh'  item-text="text" item-value="value"
                    ></bit-select>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-date :today="false" :allowed-dates="datetestobj.alloweddate" auto-grow date label="协议开始时间" :rules="formRules.NOEmpty" v-model='saveObj.jd_ql.syq[0].qlqsrq'></bit-date>
                </v-col>
                <v-col v-if="saveObj.hd.ywxlxh!='80012'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-date :today="false" :allowed-dates="datetestobj.alloweddate" auto-grow date label="协议结束时间" :rules="formRules.NOEmpty" v-model='saveObj.jd_ql.syq[0].qljsrq'></bit-date>
                </v-col>
                <v-col v-if="saveObj.hd.ywxlxh=='80012'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled :today="false" auto-grow  label="协议结束时间" :rules="formRules.NOEmpty" v-model="showstr"></bit-input>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input
                        required
                        uppercase
                        auto-grow
                        label="委托售价"
                        suffix="元"
                        :rules="formRules.moneyRules"
                        v-model='saveObj.jd_ql.syq[0].cjjg'
                        :noDefault='true'
                    ></bit-input>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select
                        required
                        label="争议解决方式"
                        :noDefault='true'
                        @change="selectchange"
                        :items="zhengyi" v-model='yjnr'  item-text="text" item-value="value"
                    ></bit-select>
                </v-col>
                <v-col v-if="yjnr=='其他'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input
                        required
                        label="争议解决方式补充"
                        :noDefault='true'
                        :rules="formRules.NOEmpty"
                        v-model='bcyjnr'
                    ></bit-input>
                </v-col>
            </v-row>
            </v-form>
            </v-card-text>
            </v-card>
        </div>
        <btn ref="btn" :btnType="btnType"></btn>
    </div>
</template>

<script>
import { formRules } from '@/common/validate-rules.js';
import btn from '@/components/modules/btn';
export default {
    name:'fywt_sq',
    components:{
        btn
    },
    async mounted(){
        if(this.versionType.indexOf('重庆')>=0){
			this.zhengyi[0] = {
					text:'向重庆仲裁委员会申请仲裁',
					value:'向重庆仲裁委员会申请仲裁'
				}
		}
        this.$loading.show()
        let reg = new RegExp('测试','g')
        let chengshi = this.versionType.replace(reg,'') 
        this.showstr = `${chengshi}市房屋买卖合同签订之日止`
        //获取ywdy
		this.ywbh = this.$route.query.ywbh
		this.ywxh = this.$route.query.ywxh
		this.ywdy = await this.getYwdy()
        //获取回显信息
	    await this.initYw()
        //按钮生成
        this.btnTypeFn()
    },
    data(){
        return {
            versionType: window.baseConfig.versionType,
            saveObj:{},
            zhengyi:[{text:'向仲裁委员会申请仲裁',value:'向仲裁委员会申请仲裁'},
                    {text:'向房屋所在地人民法院提起诉讼',value:'向房屋所在地人民法院提起诉讼'},
                    {text:'其他',value:'其他'}],
            fangshi:[{text:'按时间委托',value:'80011'},
                    {text:'按事件委托',value:'80012'}],
            formRules:formRules,
            
            ywbh:'',
            ywxh:'',
            ywdy:{},
            btnType:{},
            isLoad:true,
            showstr:'重庆市房屋买卖合同签订之日止',
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            datetestobj:{
                alloweddate :date=>{
                    let nowvalDa = new Date()
                    let valDa = new Date(date)
                    let riqicha = nowvalDa - valDa
                    if(riqicha<86400000){
                        return true
                    }
                    if(valDa>=nowvalDa){
                        return true}
                    else{
                        return false
                    }
                    
                }
            }
        }
    },
    methods:{
        selectchange(){
            if(this.yjnr=='其他'){

            }else{
                this.bcyjnr = ''
            }
            this.$forceUpdate();
        },
        //获取业务定义数组
		getYwdy(){
			return this.$api.getYwdy({ ywmcxh: this.ywxh })
		},

        //获取业务信息
		initYw(){
			return new Promise((reslove,reject)=>{
                this.$http.get('/v2/business/get/temp/data?ywbh='+ this.ywbh).then(res=>{
                        this.saveObj =  JSON.parse(res).data
                        if(this.saveObj.jd_ql.syq.length==0){
                            this.saveObj.jd_ql.syq.push({
                                qlqsrq:null,
                                qljsrq:null,
                                cjjg:null,
                                sm:null,
                            })
                        }
                        let yijianarr = []
                        this.zhengyi.forEach(item=>{
                            yijianarr.push(item.text)
                        })
                        if(this.saveObj.jd_ql.syq[0].sm==''||
                            this.saveObj.jd_ql.syq[0].sm==null||
                            this.saveObj.jd_ql.syq[0].sm==undefined){
                            this.yjnr = ''
                            this.bcyjnr = ''
                        }
                        else if(yijianarr.indexOf(this.saveObj.jd_ql.syq[0].sm)>=0){
                                this.yjnr = this.saveObj.jd_ql.syq[0].sm
                                this.bcyjnr = ''
                        }else{
                            this.yjnr = '其他'  
                            this.bcyjnr = this.saveObj.jd_ql.syq[0].sm
                        }
                        try{
                            this.qiye = this.saveObj.zjr[0].dwxx
                            this.jingjiren  = this.saveObj.zjr[0]
                        }catch(e){

                        }
                        
                        reslove()
                })
            })
		},

        //生产按钮，以及页面样式大小生成
		btnTypeFn(){
			this.btnType = {
					backFn:'否',
					btns:[
						{
							str: `分享二维码给卖方`,
							color: '#1976d2',
							fn: async () => {
                                if(this.$refs.submitform.validate()){
                                    if(this.yjnr == '其他'){
                                        this.saveObj.jd_ql.syq[0].sm = this.bcyjnr
                                    }else{
                                            this.saveObj.jd_ql.syq[0].sm =  this.yjnr 
                                    
                                    }
                                    this.$http.post('/v2/business/save/temp/data',{ywbh:this.ywbh,data:this.saveObj}).then(async res=>{
                                            let shareConfig={
                                                config1: `经办人${ this.grInfo.grqch}邀请您授权:`,
                                                config2: '房源委托',
                                                config11: '业务编号:',
                                                config22: this.ywbh,
                                                config3: `请权利人使用APP应用扫描此二维码`,
                                                buttonControl:'房源委托申请'
                                                }   
                                    this.$bit.shareCodeFn(shareConfig, '/list_clf_fb', `ywxh=${80020}&ywbh=${this.ywbh}`,false)
                                    })
                                }else{
                                    this.$message.error('必填信息未填写完整，或格式错误')
                                }
                            
							}
						}
					]
			}
            this.isLoad = false;
		    this.$loading.hide()
			
		},
    }
}
</script>

<style lang="scss" scoped>
.page{
	box-sizing: border-box;
	width: 100%;
	position: fixed;
	z-index: 4;
	top: 60px;
	left: 0;
    padding: 10px;
}
.page-content{
    height: calc(100% - 60px);
}
</style>>

