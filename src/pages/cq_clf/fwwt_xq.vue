<template>
    <div class="page" v-if='!isLoad'>
        <div class='pdf-button'>
            <v-btn v-if='!showpdf' dark  @click='showpdf = !showpdf' depressed color="primary">预览协议</v-btn>
            <v-btn v-if='showpdf' dark  @click='showpdf = !showpdf' depressed color="success">返回</v-btn>
        </div>
        <div class='page-content' v-show='!showpdf'>
            <div class="bit-title">
                <bit-title title="委托协议"></bit-title>
            </div>
            <v-card outlined>
                <v-card-text class="pa-1 pb-3 pt-1">
                    <v-form ref="submitform" lazy-validation>
                        <v-row class="pa-0 ma-0">
                            <!-- <v-col v-if="ywdy.hddy.sjywmc.indexOf('注销')>=0"  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input
                                    required
                                    :disabled="ywdy.hddy.hdwzh=='首活动'"
                                    label="注销原因"
                                    :noDefault='true'
                                    :rules="formRules.NOEmpty"
                                    v-model='saveObj.jd_ql.syq[0].sm'
                                ></bit-input>
                            </v-col> -->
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
                                    :items="fangshi" :disabled='!canEdit' v-model='saveObj.hd.ywxlxh'  item-text="text" item-value="value"
                                ></bit-select>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-date :disabled='!canEdit' :allowed-dates="datetestobj.alloweddate" :today="false" auto-grow date label="协议开始时间" :rules="formRules.NOEmpty" v-model='saveObj.jd_ql.syq[0].qlqsrq'></bit-date>
                            </v-col>
                            <v-col v-if="saveObj.hd.ywxlxh=='80011'||saveObj.hd.ywxlxh=='80081'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-date :disabled='!canEdit' :allowed-dates="datetestobj.alloweddate" :today="false" auto-grow date label="协议结束时间" :rules="formRules.NOEmpty" v-model='saveObj.jd_ql.syq[0].qljsrq'></bit-date>
                            </v-col>
                            <v-col v-if="saveObj.hd.ywxlxh=='80012'||saveObj.hd.ywxlxh=='80082'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled :today="false" auto-grow  label="协议结束时间" :rules="formRules.NOEmpty" v-model="showstr"></bit-input>
                            </v-col>
                            <v-col  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input
                                    required
                                    :disabled='!canEdit'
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
                                    :disabled='!canEdit'
                                    label="争议解决方式"
                                    :noDefault='true'
                                    @change="selectchange"
                                    :items="zhengyi" v-model='yjnr'  item-text="text" item-value="value"
                                ></bit-select>
                            </v-col>
                            <v-col v-if="yjnr=='其他'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input
                                    required
                                    :disabled='!canEdit'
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

            <div class="bit-title" v-if="grInfo.dqdwlb=='经纪企业'">
                <div class="bit-title">
                    <bit-title title="委托人信息"></bit-title>
                </div>
                <v-card outlined >
                    <v-card-text class="pa-1 pb-3 pt-1"  >
                        <template v-for='item in userInfo' >
                            <v-row class="pa-0 ma-0" :key='item.zjhm' >
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow label="姓名" v-model='item.grqch'></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow label="身份证号码" v-model='item.zjhm'></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow label="电话号码" v-model='item.lxdh'></bit-input>
                                </v-col>
                            </v-row>
                        </template>
                    </v-card-text>
                </v-card>
            </div>

            <div class="bit-title" v-if="grInfo.dqdwlb=='有房家庭'">
                <div class="bit-title">
                    <bit-title title="经办人信息"></bit-title>
                </div>
                <v-card outlined >
                    <v-card-text class="pa-1 pb-3 pt-1"  >
                        <v-row class="pa-0 ma-0"  >
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled auto-grow label="企业名称" v-model='saveObj.zjr[0].dwqch'></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
                                <bit-input disabled auto-grow label="企业信用代码" v-model='saveObj.zjr[0].dwxx.zjhm'></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled auto-grow label="经办人姓名" v-model='saveObj.zjr[0].grqch'></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input   disabled auto-grow label="经办人身份证号码" v-model='saveObj.zjr[0].zjhm'></bit-input>
                            </v-col>
                        </v-row>
                    </v-card-text>
                </v-card>
            </div>

            <div class="bit-title" >
                <div class="bit-title">
                    <bit-title title="不动产信息"></bit-title>
                </div>
                <v-card outlined >
                    <v-card-text class="pa-1 pb-3 pt-1"  >
                        <v-row class="pa-0 ma-0"  >
                            <v-col @click='showHouse=true' class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled auto-grow label="坐落" append-icon="mdi-magnify" v-model='saveObj.jd_f.zhlist[0].hlist[0].zl'></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled auto-grow label="建筑面积" v-model='saveObj.jd_f.zhlist[0].hlist[0].jzmj'></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled auto-grow label="规划用途" v-model='saveObj.jd_f.zhlist[0].hlist[0].ghyt'></bit-input>
                            </v-col>
                        </v-row>
                    </v-card-text>
                </v-card>
            </div>

            <div v-if="saveObj.hd.hdwzh=='尾活动'&&saveObj.hd.zt==1&&ywdy.hddy.sjywmc.indexOf('注销')<0">
                
                <div class="bit-title">
                    <bit-title title="房源核验码"></bit-title>
                </div>
                <div  >
                    FYHY{{ywbh}}
                </div>
             
               
                <div class="bit-title">
                    <bit-title title="房源核验二维码(微信)"></bit-title>
                </div>
                <div  ref ='qrCodeUrl' class='id-box'>
                    <img :src='shareUrl'>
                </div>
            </div>
        </div>
        
        <div class='page-content-pdf' v-show='showpdf'>
            <template  v-for="(ht, index) in ht">
			    <htyl :key="'index_htyl' + index" :isComponent="true" :urlStr="ht.lj"></htyl>
			</template>
        </div>

        <btn ref="btn" v-show='!showpdf' :btnType="btnType"></btn>

        <house_dialog  :dialog='showHouse'  :data='saveObj.jd_f.zhlist[0].hlist[0]' @cancel='showHouse=false' ></house_dialog>
    </div>
</template>

<script>

import house_dialog from './components/house_dialog.vue'
import { formRules } from '@/common/validate-rules.js';
import btn from '@/components/modules/btn';
import htyl from '@/pages/pdfView/pdfView.vue';
import cq_qianzimixin from './cq_qianzimixin.js'
export default {
    name:'fywt_xq',
    mixins: [cq_qianzimixin],
    components:{
        btn,htyl,house_dialog
    },
    async mounted(){
        if(this.versionType.indexOf('重庆')>=0){
			this.zhengyi[0] = {
					text:'向重庆仲裁委员会申请仲裁',
					value:'向重庆仲裁委员会申请仲裁'
				}
		}
        this.$loading.show()
        //获取ywdy
		this.ywbh = this.$route.query.ywbh
		this.ywxh = this.$route.query.ywxh
		this.ywdy = await this.getYwdy()
        if(this.ywdy.hddy.sjywmc.indexOf('变更')>=0){
            this.fangshi=[
                    {text:'按时间委托',value:'80081'},
                    {text:'按事件委托',value:'80082'}]
        }else{
            this.fangshi=[
                    {text:'按时间委托',value:'80011'},
                    {text:'按事件委托',value:'80012'}]
        }
        let reg = new RegExp('测试','g')
        let chengshi = this.versionType.replace(reg,'') 
        this.showstr = `${chengshi}市房屋买卖合同签订之日止`
        
        this.getYcInfo()
        //获取回显信息
	    await this.initYw()
        this.initHT()
        //判断卖方是否同意
        this.init()
    },
    data(){
        return {
            versionType: window.baseConfig.versionType,
            saveObj:{},
            zhengyi:[{text:'向仲裁委员会申请仲裁',value:'向仲裁委员会申请仲裁'},
                    {text:'向房屋所在地人民法院提起诉讼',value:'向房屋所在地人民法院提起诉讼'},
                    {text:'其他',value:'其他'}],
            fangshi:[{text:'按时间委托',value:'80011'},
                    {text:'按事件委托',value:'80012'},
                    {text:'按时间委托',value:'80081'},
                    {text:'按事件委托',value:'80082'}],
            formRules:formRules,
            
            ywbh:'',
            ywxh:'',
            ywdy:{},
            btnType:{},
            isLoad:true,
            showstr:'重庆市房屋买卖合同签订之日止',
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),

            ycDataInfo:{
					wt_ywdy:'',
					wt_ywcf:'',
					wt_ywyg:'',
					wt_ywzl:'',
					wt_ywwq:'',
				},
            //电子签章签字的判断
            needscan:this.$bit.isScanBegin(),

            userInfo:[],
            canEdit:false,
            
            showpdf:false,
            ht:null,
            shareUrl:'',

            showHouse:false,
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
        async init(){
            this.acceptObj = await this.$http.post('/workflow/hdsl/smxxxg',{ywbh:this.ywbh,optType:"query"})
            if(!(this.acceptObj&&this.acceptObj.yjnr)){
                await this.$http.post('/workflow/hdsl/smxxxg',{ywbh:this.ywbh,optType:'add',yjnr:0})
                this.acceptObj = await this.$http.post('/workflow/hdsl/smxxxg',{ywbh:this.ywbh,optType:"query"})
            }
            if(this.ywdy.hddy.hdwzh == '首活动'&&this.needscan){
                this.newQianZiZhang(()=>{
                    this.btnTypeFn()
                })
            }else{
                    this.btnTypeFn()
            }
        },
        //获取业务定义数组
		getYwdy(){
			return this.$api.getYwdy({ ywmcxh: this.ywxh })
		},
        //获取业务信息
		initYw(){
			return new Promise((reslove,reject)=>{
                this.$api.queryDetailData({ywbh:this.$route.query.ywbh+''}).then(res=>{
                        this.saveObj = res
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

                        this.saveObj.jd_gr.forEach(item=>{
						    if(item.qllb =='所有权'){
								this.userInfo.push(item)
							}
						})
                        reslove()
                })
            })
		},
        //合同维护
		initHT(){
            let dqwqlb = this.ywdy.hddy.hdczqllb;
            let jdyd = '将登'
            let sfkbj = 0
            this.$api.queryhtpage({ywbh: `${this.ywbh}`,dqwqlb,jdyd,sfkbj}).then(res=>{
                this.ht = res.htyl
            })
		},
        //生产按钮，以及页面样式大小生成
		btnTypeFn(){
            //如果样式为展示状态  已经开始电子签章签字
            if(!this.isEdit&&this.ywdy.hddy.hdwzh=='首活动'&&(this.qzIsBegin.isExist||this.status==5)){
                if(this.modulesData.zjjg&&this.modulesData.zjjg.jgxx&& this.modulesData.zjjg.jgxx.cjjg){
                    this.zjjgShow = false
                }else{
                    this.zjjgShow = true
                }
            }
			this.btnType = {backFn:'否',btns:[]}
            if(this.ywdy.hddy.hdwzh=='首活动'&&this.modulesData.hd.hdwzh=='首活动'){
                //需要电子签名签章的流程
                if(this.$bit.isFQRFn(this.modulesData,this.ywdy.hddy)=='是'){
                    if(this.ywdy.hddy.sjywmc.indexOf('注销')>=0){
                        this.btnType.btns.push({str: `保存`,color: '#1976d2',
                            fn:()=>{
                                this.$loading.show()
                                this.$api.saveData(this.modulesData).then(res=>{
                                    this.$loading.hide()
                                })
                            }
                        })
                        this.btnType.btns.push({str: `开始电子签名`,color: '#1976d2',
                            fn:async ()=>{
                                let fujianBoolean = await this.validatefile()
                                if(!fujianBoolean){
                                    this.$message.error('附件资料未上传完成')
                                    return false
                                }
                                let validate = await this.$bit.cqvalidateHouse(4,'',this.ywbh)
                                if(!validate.isPass){
                                    this.$loading.hide()
                                    this.$message.error(validate.mesg)
                                    return false
                                }
                                this.$api.saveData(this.modulesData).then(async res=>{
                                    await this.$api.queryhtpage({ ywbh:this.$route.query.ywbh,dqwqlb:'所有权',ydjd:'已登',sfkbj:'0'})
                                    this.qianziobj = await this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',{ywbh:this.ywbh,signusertype:1})
                                    this.qzIsBegin =  await this.$http.post('/adiAllPost/dsj-dzyq-getSignTask',{ywbh:this.ywbh})
                                    this.btnTypeFn()
                                })
                            }
                        })
                    }
                    if(!this.qzIsBegin.isExist||!this.needscan){
                        if(this.status=='1'){
                            this.btnType.btns.push({str: `下一步`,color: '#1976d2',
                            fn: async () => {
                                //保存转入方
                                if(this.modulesData.jd_gr.length<=0){
                                    this.$message.error('至少需要一个转入方')
                                    return false
                                }
                            
                                if(this.$refs.jd_xx&&this.$refs.jd_xx&&this.$refs.jd_xx.validate){
                                    if(!this.$refs.jd_xx.validate()){
                                        this.$message.error('请将信息填写完整')
                                        return false
                                    }
                                }

                                if(this.modulesData.jd_gr.length<=1&&this.modulesData.jd_gr[0].ql_gyqk!='单独所有'){
                                    this.$message.error('非单独所有时，买方至少应有两个人')
                                    return false
                                }
                                
                                //为添加的将登个人添加将登权利
                                this.modulesData.jd_gr.forEach(item=>{
                                    if(item.qllb=='所有权'){
                                        let addql =true
                                        //如果在将登权利里面存在将登个人的信息则不为这个人添加将登信息
                                        this.modulesData.jd_ql.syq.forEach(syq=>{
                                            if(syq.grqch==item.grqch&&syq.zjhm==item.zjhm){
                                                addql = false
                                            }
                                        })
                                        if(addql){
                                            this.$bit.addJDQLFn(this.modulesData,this.ywdy.hddy,item);
                                        }
                                    }
                                })
                                //将存在将登个人上面的值转到将登ql上面
                                this.modulesData.jd_gr.forEach(item=>{
                                    if(item.qllb=='所有权'){
                                        this.modulesData.jd_ql.syq.forEach(syq=>{
                                            if(syq.grqch==item.grqch&&syq.zjhm==item.zjhm){
                                                syq.gyqk = item.ql_gyqk
                                                syq.gyfe = item.ql_gyfe
                                            }
                                        })
                                    }
                                })
                              
                               
                                this.$loading.show()
                                this.$api.saveData(this.modulesData).then(async res=>{
                                    this.$loading.show()
                                    await this.initYw()
                                    this.$loading.show()
                                    await this.statusChange('add')
                                    this.btnTypeFn()
                                })
                            }
                            })
                        }
                        if(this.status=='2'||this.status=='3'){
                            if(this.status==3){
								let sfkbj=0;
								console.log('判断合同============');
								if(this.htwh && this.modulesData.hd.hdwzh=='首活动'){
									for(let i = 0; this.htwh.length > i; i++){
										if(this.htwh[i].mc.indexOf('放弃资管')!=-1){
											sfkbj=1;
										}
									}
								}
                                this.$api.queryhtpage({ ywbh:this.$route.query.ywbh,dqwqlb:'所有权',ydjd:'已登',sfkbj:sfkbj})
                            }
                            this.btnType.btns.push({str: `上一步`,color: '#1976d2',
                                fn:()=>{
                                    this.noValidateSave(()=>{
                                        this.btnTypeFn()
                                    })
                                }
                            })
                            this.btnType.btns.push({str: `下一步`,color: '#1976d2',
                                fn:async ()=>{
                                    if(this.status==3&&this.modulesData.zjjg&&this.modulesData.zjjg.jgxx==undefined){
                                        this.$loading.show()
                                        await this.$http.get('/v2/business/delete/fund/'+this.ywbh)
                                        
                                    }
                                    this.saveinfo(()=>{
                                        this.btnTypeFn();
                                    })
                                }
                            })
                           
                        }
                        if(this.status=='4'){
                            this.btnType.btns.push({str: `上一步`,color: '#1976d2',
                                fn:()=>{
                                    this.noValidateSave(()=>{
                                        this.btnTypeFn()
                                    })
                                }
                            })
                            this.btnType.btns.push({str: this.needscan?'开始电子签名':'分享给买卖双方扫码同意',color: '#1976d2',
                                fn:async ()=>{
                                    let fujianBoolean = await this.validatefile()
                                    if(!fujianBoolean){
                                        if(window.baseConfig.versionType.indexOf('连云港')>=0){
                                            this.$message.error('请上传不动产权证、户口簿、婚姻证明、房产分户图、宗地图等附件资料')
                                        }else{
                                            this.$message.error('附件资料未上传完成')
                                        }
                                        return false
                                    }
                                    let validateObj = {
                                        hdjdydm:'',
                                        grqch:"",
                                        zjhm:'',
                                        bdcqzh:'',
                                    }
                                    this.modulesData.yd_gr.forEach(item=>{
                                        if(item.qllb=='所有权'){
                                            validateObj.grqch = item.grqch
                                            validateObj.zjhm = item.zjhm
                                        }
                                    })
                                    validateObj.hdjdydm = this.modulesData.yd_f.zhlist[0].hlist[0].hdjdydm
                                    validateObj.bdcqzh = this.modulesData.yd_ql.syq[0].djywzmzshm
                                    //添加房源校验
                                    if(window.baseConfig.versionType.indexOf('重庆')>=0){
                                        //校验房屋是否有抵押查封 且在卖方名下
                                        let validate = await this.$bit.cqvalidateHouse(2,'',this.ywbh)
                                        if(!validate.isPass){
                                            this.$loading.hide()
                                            this.$message.error(validate.mesg)
                                            return false
                                        }
                                    }
                                    if(this.needscan){
                                        this.StatusFourFn()
                                    }else{
                                        if(this.grInfo.dwinfo.dwlb=='有房家庭'){
                                            await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
                                                await this.$bit.ywConfirm(this.ywbh,{sfyd:this.sfyd,qllb:'所有权',grlb:this.grlb}).then(async res4=>{
                                                    this.StatusFourFn()
                                                })
                                            })
                                        }else{
                                            this.StatusFourFn()
                                        }
                                    }
                                }
                            })
                        }
                        if(this.status=='5'){
                            if(this.showsubmit){
                                this.btnType.btns.push({str: this.ywdy.hddy.sjywmc.indexOf('抵')>=0?'提交,并开始抵押业务':'提交管理部门',color: '#1976d2',
                                    fn:async ()=>{
                                        this.$loading.show()
                                        this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: "同意" }).then(async (res4) => {
                                            await this.$loading.hide();
                                            if(this.ywdy.hddy.sjywmc.indexOf('抵')>=0){
                                                await this.$confirm('提交成功,请买方继续完成抵押业务!',[{text:'知道了',onPress:async()=>{this.$bit.router.replace("/index")}}])
                                            }else{
                                                await this.$message.success("提交成功!");
                                                this.$bit.router.replace("/index");
                                            }
                                        })
                                    }
                                })
                            }else{
                                this.btnType.btns.push({str: `上一步`,color: '#1976d2',
                                    fn:async ()=>{
                                        this.$loading.show()
                                        await this.statusChange('reduce')
                                        this.infoCanEdit = true
                                        this.qzIsBegin = {}
                                        this.getHtFn(()=>{
                                            this.isEdit = true
                                            this.btnTypeFn()
                                        })
                                    }
                                })
                                this.btnType.btns.push({str: `邀请买卖双方扫码同意`,color: '#1976d2',
                                    fn:()=>{
                                        let shareConfig={
                                            config1: `扫码确认买卖业务信息:`,
                                            config2: '有待确认的信息',
                                            config11: '业务编号:',
                                            config22: this.ywbh,
                                            config3: `请您确认信息是否无误`
                                        }
                                        this.$bit.shareCodeFn(shareConfig, '/fwmm_xq', `ywbh=${this.ywbh}&ywxh=${this.ywxh}`,false)
                                    }
                                })
                            }
                        }
                    }else{
                        if(!this.qianziobj.isFinish ){
                            this.btnType.btns.push({str: `上一步`,color: '#1976d2',
                                fn:async ()=>{
                                    this.$confirm('返回上一步将删除电子签字数据,是否返回上一步',[
                                        {text:'取消',onPress:()=>{}},
                                        {text:'确定',onPress:async ()=>{
                                            this.$loading.show()
                                            await this.$http.post('/jgdzqz/deleteDzqzInfo',{ywbh:this.ywbh})
                                            if(this.ywdy.hddy.sjywmc.indexOf('注销')<0){
                                                await this.statusChange('reduce')
                                                this.infoCanEdit = true
                                            }
                                            this.qzIsBegin = {}
                                            this.getHtFn(()=>{
                                                this.isEdit = true
                                                this.btnTypeFn()
                                            })
                                        }},
                                    ])
                                }
                            })
                            this.btnType.btns.push({str: `分享签字二维码`,color: '#1976d2',
                                fn:()=>{
                                    let shareConfig={
                                        config1: `扫码确认买卖业务信息:`,
                                        config2: '有待签署的文件',
                                        config11: '业务编号:',
                                        config22: this.ywbh,
                                        config3: `请您确认签字信息是否无误`
                                    }
                                    this.$bit.shareCodeFn(shareConfig, '/fwmm_xq', `ywbh=${this.ywbh}&ywxh=${this.ywxh}`,false)
                                }
                            })
                            if(this.grInfo.dwinfo.dwlb=='有房家庭'){
                                this.btnType.btns.push({str: `前往电子签名`,color: '#1976d2',fn:()=>{
                                    this.$router.push({path:"/qianziiframe",query:{ywbh:this.ywbh}})
                                }})
                            }
                            
                        }else{
                            this.btnType.btns.push({str: `提交管理部门`,color: '#1976d2',
                                fn:async ()=>{
                                    this.$loading.show()
                                    await this.$http.post('/jgdzqz/tldzqzxz',{ywbh:this.$route.query.ywbh},{bitload:false})
					                await this.$http.post('/jgdzqz/update/data',{ywbh:this.$route.query.ywbh})
                                    this.$loading.show()
                                    this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: "同意" }).then(async (res4) => {
                                        await this.$loading.hide();
                                        await this.$message.success("提交成功!");
                                        this.$bit.router.replace("/index");
                                    })
                                }
                            })
                        
                        }
                    }
                }
                if(this.grInfo.dwinfo.dwlb=='有房家庭' &&this.$bit.isFQRFn(this.modulesData,this.ywdy.hddy)!='是'){
                    //这里是不需要电子签名签字的按钮
                    if(!this.needscan){
                        if(this.status!=5){
                            this.btnType.btns.push({ str:this.modulesData.zjr.length>0?'请填写家庭信息,无误后等待经纪填写信息':'请填写家庭信息,无误后等待卖方填写信息',color: '#FF9652',fn:()=>{}})
                        }else{
                            if(!this.loginUser){
                                // this.btnType.btns.push({
                                //     str: `不同意`,color: '#FF9652',backFn:'否',fn: async () =>{
                                //         this.$loading.show()
                                //         await this.statusChange('reduce')
                                //         this.getHtFn(()=>{
                                //             this.btnTypeFn()
                                //         })
                                //     }
                                // })
                                this.btnType.btns.push({
                                    str: `同意`,color: '#1976d2',backFn:'否',fn: async () =>{
                                        await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy).then(async res1=>{
                                            await this.$bit.ywConfirm(this.ywbh,{sfyd:this.sfyd,qllb:'所有权',grlb:this.grlb}).then(async res4=>{
                                                await this.$loading.hide();
                                                await this.$confirm('确认成功!',[{text:'知道了',onPress:async ()=>{
                                                    await this.$bit.router.replace('/list_history');
                                                }}])
                                            })
                                        })
                                    }
                                })
                            }
                        }
                        this.isLoad = false
                        this.$loading.hide()
                        return false
                    }
                    
                    if(!this.qzIsBegin.isExist){
                        this.btnType.btns.push({ str:this.modulesData.zjr.length>0?'请等待经纪企业填写相关信息':'请等待卖方填写相关信息',color: '#808080',fn:()=>{}})
                    }else{
                        this.btnType.btns.push({str: `不同意`,color: '#1976d2',fn:()=>{
                            this.$confirm('不同意会导致其他业务参与人员的签字数据被清除',[
                                        {text:'取消',onPress:()=>{}},
                                        {text:'确定',onPress:async ()=>{
                                            this.$loading.show()
                                            await this.$http.post('/jgdzqz/deleteDzqzInfo',{ywbh:this.ywbh})
                                            await this.statusChange('reduce')
                                            this.qzIsBegin = {}
                                            this.getHtFn(()=>{
                                                this.btnTypeFn()
                                            })
                                        }},
                            ])
                        }})
                        this.btnType.btns.push({str: `前往电子签名`,color: '#1976d2',fn:()=>{
                            this.$router.push({path:"/qianziiframe",query:{ywbh:this.ywbh}})
                        }})
                    }
                }
            }
            this.isLoad = false
            this.$loading.hide()
		},
        //初始化业务信息
		getYcInfo(){
			this.$http.get(`v2/business/get/pre/store?ywbh=${this.ywbh}&sm=房源委托`).then(res=>{
                res.forEach(obj=>{
					for(let key in this.ycDataInfo){
						if(obj.name==key){
							if(obj.data=='否'){
                                this.ycDataInfo[key] = '无'
							}else if(obj.data=='是'){
								this.ycDataInfo[key] = '有'
							}else{
                                this.ycDataInfo[key]  = obj.data
							} 
							 
						}
					}
				})
			})
		},
         //生成二维码的方法
		initerweima(){
                let urltext = window.baseConfig.baseUrl
            	let url = urltext.split('/ii-ui')[0] 
                let wxtext = ''
				if(window.baseConfig.versionType.indexOf('重庆')>=0||window.baseConfig.versionType.indexOf('北海')>=0){
					wxtext = url + '/ii/#/queryCqHouse?ywbh='  + this.ywbh
				}
				
				else {
					wxtext =  'bitscan/queryCqHouse?ywbh=' +  this.ywbh
				}
				let codeUrl = encodeURIComponent(wxtext);
			    this.shareUrl = window.baseConfig.baseUrl + `/common/QRCode?content=${codeUrl}`;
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
.page-content-pdf{
    height: calc(100% - 60px);
    
    
}
.id-box{
    width: 100px;
    height: 100px;
    img{
        width: 100px;
    height: 100px;
    }
}
</style>>

