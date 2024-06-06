<template>
    <div class="page" v-if='!isLoad'>
        <div class='pdf-button'>
            <v-btn v-if="!showpdf&&ywdy.hddy.sjywmc.indexOf('注销')>=0"  dark  @click='showpdf = !showpdf' depressed color="primary">预览确认单</v-btn>
            <v-btn v-if="!showpdf&&ywdy.hddy.sjywmc.indexOf('注销')<0"  dark  @click='showpdf = !showpdf' depressed color="primary">预览协议</v-btn>
            <v-btn v-if='showpdf' dark  @click='showpdf = !showpdf' depressed color="success">返回</v-btn>
        </div>
        <div class='page-content' v-show='!showpdf'>
            <v-form ref="submitform" lazy-validation>
            <div class="bit-title">
                <bit-title title="委托协议"></bit-title>
            </div>
            <v-card outlined>
                <v-card-text class="pa-1 pb-3 pt-1">
                   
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
                            <v-col v-if="saveObj.hd.ywxlxh=='80011'||saveObj.hd.ywxlxh=='80081'||saveObj.hd.ywxlxh=='801007'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-date :disabled='!canEdit' :allowed-dates="datetestobj.alloweddate" :today="false" auto-grow date label="协议结束时间" :rules="formRules.NOEmpty" v-model='saveObj.jd_ql.syq[0].qljsrq'></bit-date>
                            </v-col>
                            <v-col v-if="saveObj.hd.ywxlxh=='80012'||saveObj.hd.ywxlxh=='80082'||saveObj.hd.ywxlxh=='801010'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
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
                   
                </v-card-text>
            </v-card>

            <div class="bit-title" >
                <div class="bit-title">
                    <bit-title title="委托人信息"></bit-title>
                </div>
                <v-card outlined >
                    <v-card-text class="pa-1 pb-3 pt-1"  >
                        <div v-for='item in userInfo' :key='item.zjhm'>
                            <v-row class="pa-0 ma-0"  >
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow label="姓名" v-model='item.grqch'></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow label="身份证号码" v-model='item.zjhm'></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select auto-grow label="证件名称" disabled  v-model="item.zjlb" :items="$selectList.zjzl_ty" itemValue="dickey" itemText="dicvalue" ></bit-select></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow label="电话号码" v-model='item.lxdh'></bit-input>
                                </v-col>
                            </v-row>
                            <template  v-for='dlr in saveObj.zjr'>
                                <v-row v-if='dlr.bdlrzjhm&&dlr.bdlrzjhm.indexOf(item.zjhm)>=0' :key="dlr.zjhm+'2222'"  class="pa-0 ma-0"  >
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input disabled auto-grow label="法定代理人姓名" v-model='dlr.grqch'></bit-input>
                                    </v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input disabled auto-grow label="法定代理人身份证号码" v-model='dlr.zjhm'></bit-input>
                                    </v-col>
                                </v-row>
                            </template>
                            
                        </div>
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
                                <bit-input   disabled auto-grow label="经办人身份证号码" v-model='saveObj.zjr[0].zjhmtm'></bit-input>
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
                            <v-col v-if="versionType.indexOf('重庆')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-select :disabled='!canEdit' label="发证机关所在区县"  :rules="formRules.NOEmpty"  :noDefault='true' v-model='saveObj.hd.fzjgqxdm' :items="qx" item-text="dickey" item-value="dicvalue"></bit-select>
                            </v-col>
                            <v-col v-if="versionType.indexOf('重庆')<0" @click='showHouse=true' class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled auto-grow label="坐落" append-icon="mdi-magnify" v-model='saveObj.jd_f.zhlist[0].hlist[0].zl'></bit-input>
                            </v-col >
                            <v-col v-if="versionType.indexOf('重庆')<0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled auto-grow label="建筑面积" v-model='saveObj.jd_f.zhlist[0].hlist[0].jzmj'></bit-input>
                            </v-col>
                            <v-col v-if="versionType.indexOf('重庆')<0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled auto-grow label="规划用途" v-model='saveObj.jd_f.zhlist[0].hlist[0].ghyt'></bit-input>
                            </v-col>
                            
                            <v-col  v-if="versionType.indexOf('重庆')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input :rules="formRules.hbdcdyhRules" :disabled='!canEdit' v-model="saveObj.jd_f.zhlist[0].hlist[0].hdjdydm"  auto-grow label="不动产单元号" ></bit-input>
                            </v-col>
                            <v-col v-if="versionType.indexOf('重庆')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input :disabled='!canEdit' :rules="formRules.NOEmpty" v-model='saveObj.jd_ql.syq[0].djywzmzshm' auto-grow label="产权证号"></bit-input>
                            </v-col>
                            <v-col v-if="versionType.indexOf('重庆')>=0" @click='showHouse=true' class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input :disabled='!canEdit' :rules="formRules.NOEmpty" auto-grow label="坐落" append-icon="mdi-magnify" v-model='saveObj.jd_f.zhlist[0].hlist[0].zl'></bit-input>
                            </v-col >
                            <v-col v-if="versionType.indexOf('重庆')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input :disabled='!canEdit' auto-grow :rules="formRules.NOEmpty" label="建筑面积" v-model='saveObj.jd_f.zhlist[0].hlist[0].jzmj'></bit-input>
                            </v-col>
                            <v-col v-if="versionType.indexOf('重庆')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input :disabled='!canEdit' :rules="formRules.NOEmpty" v-model="saveObj.jd_f.zhlist[0].hlist[0].tnjzmj" auto-grow label="套内面积"></bit-input>
                            </v-col>
                            <v-col v-if="versionType.indexOf('重庆')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-select :disabled='!canEdit' label="建筑结构"  :rules="formRules.NOEmpty"  :noDefault='true' v-model='saveObj.jd_f.zhlist[0].hlist[0].jzjg' :items="$selectList.jzjg" item-text="dickey" item-value="dickey"></bit-select>
                            </v-col>
                            <v-col v-if="versionType.indexOf('重庆')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-select :disabled='!canEdit' label="房屋户型"  :rules="formRules.NOEmpty"  :noDefault='true' v-model='saveObj.jd_f.zhlist[0].hlist[0].hx' :items="$selectList.hxjg" item-text="dickey" item-value="dickey"></bit-select>
                            </v-col>
                            <v-col v-if="versionType.indexOf('重庆')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input :disabled='!canEdit' :rules="formRules.NOEmpty" v-model="saveObj.jd_f.zhlist[0].xmmc" auto-grow label="小区名称"></bit-input>
                            </v-col>
                            <v-col v-if="versionType.indexOf('重庆')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-select :disabled='!canEdit' label="规划用途"  :rules="formRules.NOEmpty"  :noDefault='true' v-model='saveObj.jd_f.zhlist[0].hlist[0].ghyt' :items="$selectList.fwlx" item-text="dickey" item-value="dickey"></bit-select>
                            </v-col>
                            

                            <v-col  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input v-if="versionType.indexOf('重庆')<0" disabled auto-grow label="有无抵押" v-model='ycDataInfo.wt_ywdy'></bit-input>
                                <bit-select :disabled='!canEdit' v-else label="是否抵押"  :rules="formRules.NOEmpty"  :noDefault='true' v-model="ycDataInfo.wt_ywdy" :items="$selectList.boolean" item-text="dickey" item-value="dickey"></bit-select>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input v-if="versionType.indexOf('重庆')<0" disabled auto-grow label="有无查封" v-model='ycDataInfo.wt_ywcf'></bit-input>
                                <bit-select :disabled='!canEdit' v-else label="是否查封"  :rules="formRules.NOEmpty"   :noDefault='true' v-model="ycDataInfo.wt_ywcf" :items="$selectList.boolean" item-text="dickey" item-value="dickey"></bit-select>
                            </v-col>
                            <v-col v-if="versionType.indexOf('重庆')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-select :disabled='!canEdit'  label="居住权有无"  :rules="formRules.NOEmpty"   :noDefault='true' v-model="ycDataInfo.wt_ywzl" :items="$selectList.boolean" item-text="dickey" item-value="dickey"></bit-select>
                            </v-col>
                        </v-row>
                    </v-card-text>
                </v-card>
            </div>
        </v-form>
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
                <div  id='qfcodeurl' class='id-box'>
                    <img v-if="versionType.indexOf('重庆')<0" :src='shareUrl'>
                </div>
            </div>

           
            <div v-if='sfdlr||!this.rlrz'>
                <up-load :ywbh="ywbh"  :uploadAble="ywdy.hddy.hdmc=='申请'" :xczupload ='false'  :sfzupload='false' :zjlbData="fileList"></up-load>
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
import upLoad from '@/components/uploads/zjdata';
import QRCode from "qrcodejs2";
import { saveInfoFn } from './commonFn.js';
import { updateWdTb } from '@/pages/ctt/ht/edit-contract/update-contract-behind';
import { async } from 'q';
export default {
    name:'fywt_xq',
    mixins: [cq_qianzimixin],
    components:{
        btn,htyl,house_dialog,upLoad
    },
    async mounted(){
        
        if(this.versionType.indexOf('重庆')>=0){
			this.zhengyi[0] = {
					text:'向重庆仲裁委员会申请仲裁',
					value:'向重庆仲裁委员会申请仲裁'
				}
            let xqqh =  JSON.parse(this.$bit.storage.getItem('allXZQH'))
            xqqh.forEach(sheng=>{
                if(sheng.dickey=='重庆市'){
                    this.qx = sheng.shiList[0].qxList
                }
            })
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
        }else if(this.ywdy.hddy.sjywmc.indexOf('注销')>=0){
            this.fangshi=[
                    {text:'按时间委托',value:'801007'},
                    {text:'按事件委托',value:'801010'}]
        }
        else{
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
            ycDataArr:[],
            //电子签章签名的判断
            needscan:this.$bit.isScanBegin(),

            userInfo:[],
            canEdit:false,
            
            showpdf:false,
            ht:null,
            shareUrl:'',

            showHouse:false,
            qx: [],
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
            },
            //是否为代理人模式
            sfdlr:false,
            //是否人脸认证失败
            rlrz:true,
            fileList:[],

            cqxg:"/",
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
            this.getFileList()
            if(this.ywdy.hddy.hdwzh == '首活动'&&this.needscan){
                this.QianZiQianZhang(()=>{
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
                        this.saveObj.zjr.forEach(item=>{
                            if(item.grlb=='法定代理人'){
                                this.sfdlr = true
                                if(this.saveObj.hd&&this.saveObj.hd.agentInfo){
                                    for(let key in this.saveObj.hd.agentInfo){
                                        if(this.saveObj.hd.agentInfo[key].indexOf(item.zjhm)>=0){
                                            if(item.bdlrzjhm==null||item.bdlrzjhm ==undefined){
                                                item.bdlrzjhm = [key]
                                            }else{
                                                if(item.bdlrzjhm.indexOf(key)<0){
                                                    item.bdlrzjhm.push(key)
                                                }
                                            } 
                                        }
                                    }
                                }
                               
                            }
                        })
                        if(this.saveObj.hd.faceStatus){
                            for(let key in this.saveObj.hd.faceStatus){
                                if(!this.saveObj.hd.faceStatus[key]){
                                    this.rlrz = false
                                }
                            }
                        }
                        this.saveObj.zjr[0].zjhmtm =  this.saveObj.zjr[0].zjhm.replace(/^(.{3})(?:\d+)(.{4})$/, "$1****$2")
                        reslove()
                })
            })
		},
        //获取附件
        getFileList(){
            this.$api.getZjList({ ywbh: this.$route.query.ywbh }).then(res=>{
                if(this.acceptObj.yjnr=='3'&&this.grInfo.dqdwlb=='经纪企业'){
                    this.fileList = res.total
                }else{
                    this.fileList = res.total.filter(file=>{
                        return file.wjmc!='现场签约照' && file.wjmc!='签字页' && file.wjmc!='身份证'
                    })
                }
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
            //房源委托的流程分为签名和不电子签名  电子签名则在电子签名成功之后自动提交流程 不签名则在同意之后直接提交流程
            this.isLoad = true
			if(this.ywdy.hddy.hdwzh=='首活动'&&this.saveObj.hd.hdwzh=='首活动'){
                this.btnType = {backFn:'否',btns:[]}
                //判断用户是否同意
                if(this.acceptObj.yjnr=='2'){
                    if(this.grInfo.dqdwlb=='有房家庭'){
                        this.btnType.btns.push({str: `请等待经纪企业修改信息`,color: '#808080',fn:async()=>{}})
                    }
                    if(this.grInfo.dqdwlb=='经纪企业'){
                       
                        this.canEdit = true
                        if(this.ywdy.hddy.sjywmc.indexOf('注销')>=0){this.canEdit = false}
                        this.btnType.btns.push({
                            str:  this.needscan&&!this.sfdlr?'修改信息,并邀请卖方签名':"修改信息",
							color: '#1976d2',
                            fn:async()=>{
                                if(this.ycDataInfo.wt_ywcf=='是'){
                                    this.$message.error('房屋有查封，不允许交易!')
                                    return false
                                }
                                if(!this.$refs.submitform.validate()){
                                    this.$message.error('请将信息填写完整或正确')
                                    return false
                                }
                                if(this.yjnr=='其他'){
                                    if(this.bcyjnr==''||this.bcyjnr==null||this.bcyjnr==undefined){
										this.$message.error('请将争议解决方式补充填写完成')
										return false
									}
								}
								if(this.yjnr == '其他'){
									this.saveObj.jd_ql.syq[0].sm = this.bcyjnr
								}else{
									this.saveObj.jd_ql.syq[0].sm =  this.yjnr 
								}
								this.$loading.show()
								await this.$http.post('/workflow/hdsl/smxxxg',{ywbh:this.ywbh,optType:"modify",yjnr:'0'})
								await this.$http.get(`/v2/business/change/ywbh/item?ywbh=${this.ywbh}&item=${this.saveObj.hd.ywxlxh}`)
                                this.$loading.show()
                                
                                this.saveObj.jd_f.zhlist.forEach(item=>{
                                    item.hlist.forEach(h=>{
                                        h.cjjg = this.saveObj.jd_ql.syq[0].cjjg
                                    })
                                })
                                //权证号保存
                                this.saveObj.jd_ql.syq.forEach(item=>{
                                    item.djywzmzshm = this.saveObj.jd_ql.syq[0].djywzmzshm
                                })
                                saveInfoFn(this.saveObj,this.ycDataInfo,this.ycDataArr,async ()=>{
                                    if(this.needscan&&!this.sfdlr){
                                        await updateWdTb(this.ywbh)
                                        this.BeginnewQianZi(()=>{
                                            let shareConfig={
                                                config1: `邀请卖方扫码签名:`,
                                                config2: '有待签署的文件',
                                                config11: '业务编号:',
                                                config22: this.ywbh,
                                                config3: `请您确认签名信息是否无误`,
                                                buttonControl:'房源委托'
                                            }
                                            this.$bit.shareCodeFn(shareConfig, '/fwwt_xq', `ywbh=${this.ywbh}&ywxh=${this.ywxh}`,false)
                                        })
                                    }else{
                                        this.isLoad = true
                                        this.init()
                                        this.$message.success('保存成功')
                                    }
                                })
                            }
                        })
                    }
                }
                else if(!this.acceptObj||this.acceptObj.yjnr=='0'){
                    if(this.grInfo.dqdwlb=='有房家庭'){
                        //不同意存在于任何阶段
                        if(this.QianZiZhuangTai.status!='2'){
                            this.btnType.btns.push(
                                {
                                    str: '不同意',
                                    color: '#1976d2',
                                    fn: async () =>{
                                        //判断是否需要电子签名签名
                                        this.$loading.show()
                                        await this.$http.post('/workflow/hdsl/smxxxg',{ywbh:this.ywbh,optType:"modify",yjnr:'2'})
                                        if(this.needscan){
                                            await this.$http.post('/jgdzqz/deleteDzqzInfo',{ywbh:this.ywbh})
                                        }
                                        this.isLoad = true
                                        this.init()
                                    }
                                }
                            )
                        }
                        //直接同意就办结
                        if(!this.needscan){
                            this.btnType.btns.push(
                                {
                                    str: '同意并提交',
                                    color: '#1976d2',
                                    fn: async () =>{
                                        //判断是否需要电子签名签名
                                        this.$loading.show()
                                        this.$api.submitData({ywbh: this.$route.query.ywbh,yijian: '同意',ywxh: this.$route.query.ywxh}).then(async res=>{
                                            this.$loading.show()
                                            let yw = await  this.$api.queryDetailData({ywbh:this.$route.query.ywbh})
                                            this.$api.submitData({ywbh: this.$route.query.ywbh,yijian: '同意',ywxh: yw.ywxh})
                                            this.$message.success('提交业务成功')
                                            this.$router.push({path:"/index",query:{ywbh:this.ywbh}})
                                        })
                                    }
                                }
                            )
                            
                            this.isLoad = false
                            let that = this
                            setTimeout(()=>{that.initerweima()},50)
                            this.$loading.hide()
                            return false
                        }
                        //代理人模式 
                        if(this.sfdlr){
                            this.btnType.btns.push(
                                {
                                    str: '同意',
                                    color: '#1976d2',
                                    fn: async () =>{
                                        this.$loading.show()
                                        await this.$http.post('/workflow/hdsl/smxxxg',{ywbh:this.ywbh,optType:"modify",yjnr:'3'})
                                        this.isLoad = true
                                        this.init()
                                    }
                                }
                            )
                        }
                        //人脸识别失败的模式
                        if(!this.rlrz){
                            this.btnType.btns.push(
                                {
                                    str: '同意,线下签',
                                    color: '#1976d2',
                                    fn: async () =>{
                                        this.$loading.show()
                                        await this.$http.post('/workflow/hdsl/smxxxg',{ywbh:this.ywbh,optType:"modify",yjnr:'3'})
                                        this.$loading.hide()
                                        this.$confirm(`请联系中介进行线下签署?`, [
                                            {
                                                text: '确定',
                                                onPress: async () => {
                                                    this.$router.replace({path:"/index",query:{ywbh:this.ywbh}})
                                                }
                                            }
                                        ])
                                    }
                                }
                            )
                            this.btnType.btns.push(
                                {
                                    str: '前往电子签名',
                                    color: '#1976d2',
                                    fn: async () =>{
                                        this.$loading.show()
                                        if(this.ywdy.hddy.sjywmc.indexOf('注销')>=0){
                                            this.$router.push({path:"/qianziiframe",query:{ywbh:this.ywbh,yjnr:'房源委托注销'}})
                                        }else{
                                            this.$router.push({path:"/qianziiframe",query:{ywbh:this.ywbh}})
                                        }
                                        
                                    }
                                }
                            )
                        }
                        //常规电子签名签章流程
                        if(!this.sfdlr&&this.rlrz){
                            if(this.QianZiZhuangTai.status=='0'){
                                this.btnType.btns.push({str: `开始电子签名`,color: '#1976d2',fn:async()=>{
                                    this.$loading.show()
                                    await updateWdTb(this.ywbh)
                                    this.BeginnewQianZi(()=>{
                                        if(this.ywdy.hddy.sjywmc.indexOf('注销')>=0){
                                            this.$router.push({path:"/qianziiframe",query:{ywbh:this.ywbh,yjnr:'房源委托注销'}})
                                        }else{
                                            this.$router.push({path:"/qianziiframe",query:{ywbh:this.ywbh}})
                                        }
                                    })
                                }})
                            }
                            if(this.QianZiZhuangTai.status=='1'){
                                this.btnType.btns.push({str: `前往电子签名`,color: '#1976d2',fn:async()=>{
                                    this.$loading.show()
                                    if(this.ywdy.hddy.sjywmc.indexOf('注销')>=0){
                                        this.$router.push({path:"/qianziiframe",query:{ywbh:this.ywbh,yjnr:'房源委托注销'}})
                                    }else{
                                        this.$router.push({path:"/qianziiframe",query:{ywbh:this.ywbh}})
                                    }
                                }})
                            }
                            if(this.QianZiZhuangTai.status=='2'&&this.ywdy.hddy.sjywmc.indexOf('注销')<0){
                                this.btnType.btns.push({str: `邀请经纪人电子签章`,color: '#1976d2',fn:async()=>{
                                    let shareConfig={
                                        config1: `扫码前往确认信息:`,
                                        config2: '有待签署的文件',
                                        config11: '业务编号:',
                                        config22: this.ywbh,
                                        config3: `请您确认签名信息是否无误`,
                                        buttonControl:'房源委托'
                                    }
                                    this.$bit.shareCodeFn(shareConfig, '/fwwt_xq', `ywbh=${this.ywbh}&ywxh=${this.ywxh}`,false)
                                }})
                            }
                        }
                    }
                    if(this.grInfo.dqdwlb=='经纪企业'){
                        if(this.QianZiZhuangTai.status=='2'){
                            if(this.qianZhangObj.status=='0'){
                                if(this.grInfo.dqdwlb=='经纪企业'){
                                    this.btnType.btns.push({str: `开始签章`,color: '#1976d2',fn:async()=>{
                                            this.$loading.show()
                                            this.newQianZhang()
                                        }}
                                    )   
                                }
                            }else if(this.qianZhangObj.status=='1'){
                                //this.btnType.btns.push({str: `请等待签章完毕`,color: '#808080',fn:async()=>{}})
                                this.btnType.btns.push(
                                    {
                                        str: '提交',
                                        color: '#1976d2',
                                        fn: async () =>{
                                            this.$loading.show()
                                            this.$api.submitData({ywbh: this.$route.query.ywbh,yijian: '同意',ywxh: this.$route.query.ywxh}).then(async res=>{
                                                this.$loading.show()
                                                let yw = await  this.$api.queryDetailData({ywbh:this.$route.query.ywbh+''})
                                                this.$api.submitData({ywbh: this.$route.query.ywbh,yijian: '同意',ywxh: yw.ywxh})
                                                this.$message.success('提交业务成功')
                                                this.$router.push({path:"/index",query:{ywbh:this.ywbh}})
                                            })
                                        }
                                    }
                                )
                            }else if(this.qianZhangObj.status=='2'){
                                this.btnType.btns.push(
                                    {
                                        str: '提交',
                                        color: '#1976d2',
                                        fn: async () =>{
                                            this.$loading.show()
                                            this.$api.submitData({ywbh: this.$route.query.ywbh,yijian: '同意',ywxh: this.$route.query.ywxh}).then(async res=>{
                                                this.$loading.show()
                                                let yw = await  this.$api.queryDetailData({ywbh:this.$route.query.ywbh+''})
                                                this.$api.submitData({ywbh: this.$route.query.ywbh,yijian: '同意',ywxh: yw.ywxh})
                                                this.$message.success('提交业务成功')
                                                this.$router.push({path:"/index",query:{ywbh:this.ywbh}})
                                            })
                                        }
                                    }
                                )
                            }
                        } 
                        if(this.needscan&&!this.sfdlr&&this.rlrz){
                            if(this.QianZiZhuangTai.status!='2'){
                                this.btnType.btns.push({str: `邀请卖方电子签名`,color: '#1976d2',fn:async()=>{
                                        let shareConfig={
                                            config1: `扫码前往确认信息:`,
                                            config2: '有待签署的文件',
                                            config11: '业务编号:',
                                            config22: this.ywbh,
                                            config3: `请您确认签名信息是否无误`,
                                            buttonControl:'房源委托'
                                        }
                                        this.$bit.shareCodeFn(shareConfig, '/fwwt_xq', `ywbh=${this.ywbh}&ywxh=${this.ywxh}`,false)
                                }})
                            }
                            
                        }
                        if(this.sfdlr||!this.rlrz){
                            this.btnType.btns.push({str: `请等待卖方同意`,color: '#808080',fn:async()=>{
                               this.$message.warning('请等待卖方同意线下签属')
                            }})
                        }
                        
                    }
                }
                if(this.acceptObj.yjnr=='3'){
                    if(this.grInfo.dqdwlb=='经纪企业'){
                        this.btnType.btns.push(
                            {
                                str: '提交',
                                color: '#1976d2',
                                fn: async () =>{
                                    let validate = true
                                    this.fileList.forEach(item=>{
                                        if(item.wjmc!='电子签名'&&item.uploadList.length<1){
                                            validate = false
                                        }
                                    })
                                    if(!validate){
                                        this.$message.error('请先上传附件')
                                        return false
                                    }
                                    //判断是否需要电子签名签名
                                    this.$loading.show()
                                    this.$api.submitData({ywbh: this.$route.query.ywbh,yijian: '同意',ywxh: this.$route.query.ywxh}).then(async res=>{
                                        this.$loading.show()
                                        let yw = await  this.$api.queryDetailData({ywbh:this.$route.query.ywbh+''})
                                        this.$api.submitData({ywbh: this.$route.query.ywbh,yijian: '同意',ywxh: yw.ywxh})
                                        this.$message.success('提交业务成功')
                                        this.$router.push({path:"/index",query:{ywbh:this.ywbh}})
                                    })
                                }
                            }
                        )
                    }
                }
            }else{
                this.btnType = {backFn:'否',btns:[]}
                this.$loading.show()
                if(this.grInfo.dqdwlb=='有房家庭'&&this.versionType.indexOf('重庆')<0){
                    this.btnType.btns.push({str: `房源复核`,color: '#1976d2',fn:async()=>{
                        this.$confirm(`确认发起房源复核申请业务?`, [
                            { text: '暂不申请' },
                            {
                                text: '确认申请',
                                onPress: async () => {
                                    let fuhe = {
                                        hd:{ywxlxh:''}
                                    } 
                                    fuhe.jd_f = this.saveObj.jd_f
                                    fuhe.jd_ql = this.saveObj.jd_ql
                                    fuhe.jd_gr = this.saveObj.jd_gr.filter(dw=>{
                                        return dw.dwlb!='经纪企业'
                                    })
                                    fuhe.jd_ql.syq[0].sm = ''
                                    fuhe.ywxh = 90080
                                    fuhe.hd.ywxlxh = '90070'
                                    this.$api.saveData(fuhe).then(res=>{
                                        this.$router.push({path:'/fwfh_xq',query:{ywbh:res,ywxh:90080}})
                                    })
                                }
                            }
                        ])
                    }})
                }
                
            }
            this.isLoad = false;
            let that = this
            setTimeout(()=>{that.initerweima()},50)
		    this.$loading.hide()
			
		},
        //初始化业务信息
		getYcInfo(){
			this.$http.get(`v2/business/get/pre/store?ywbh=${this.ywbh}&sm=房源委托`).then(res=>{
                this.ycDataArr = res
                res.forEach(obj=>{
					for(let key in this.ycDataInfo){
						if(obj.name==key){
							if(obj.data=='否'){
                                this.ycDataInfo[key] = '否'
							}else if(obj.data=='是'){
								this.ycDataInfo[key] = '是'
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
				if(window.baseConfig.versionType.indexOf('重庆')>=0||window.baseConfig.versionType.indexOf('北海')>=0){
                    let wxtext = ''
					wxtext = url + '/ii/#/queryCqHouse?ywbh='  + this.ywbh
                    new QRCode( document.getElementById('qfcodeurl'), {
                        text: wxtext,
                        width: 200,
                        height: 200,
                        colorDark: "#333333", //二维码颜色
                        colorLight: "#ffffff", //二维码背景色
                        correctLevel: QRCode.CorrectLevel.L, //容错率，L/M/H
                    });
				}else {
                    let wxtext = ''
                    wxtext = url + '/ii/#/queryCqHouse?ywbh='  + this.ywbh
					wxtext =  'bitscan/queryCqHouse?ywbh=' +  this.ywbh
                    let codeUrl = encodeURIComponent(wxtext);
			        this.shareUrl = window.baseConfig.baseUrl + `/common/QRCode?content=${codeUrl}`;
				}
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
    overflow: scroll;
    
}
.id-box{
    width: 100px;
    height: 100px;
    img{
        width: 100px;
    height: 100px;
    }
}
</style>
