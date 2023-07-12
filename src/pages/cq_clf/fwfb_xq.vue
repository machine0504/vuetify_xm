<template>
    <div class="page" v-if='!isLoad'>
        <div class='page-content'>
            <div class="bit-title" >
                <div class="bit-title">
                    <bit-title title="不动产信息"></bit-title>
                </div>
                <v-form ref="submitform" lazy-validation>
                <v-card outlined >
                    <v-card-text v-for="zh in saveObj.jd_f.zhlist" :key="zh.zxh" class="pa-1 pb-3 pt-1"  >
                        <v-row v-for="(h,index) in zh.hlist" :key="h.fbm"  class="pa-0 ma-0" style="margin-top:30px"  >
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input v-if='!changeMoney' disabled auto-grow label="委托售价"  v-model='saveObj.jd_ql.syq[index].cjjg'></bit-input>
                                <bit-input v-else required :rules="formRules.NOEmpty" :disabled='!canEdit' auto-grow label="委托售价"  v-model='saveObj.jd_ql.syq[index].cjjg'></bit-input>
                            </v-col>
                            <v-col v-if="versionType.indexOf('重庆')<0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-date :disabled='!canEdit'  :today="false" auto-grow date label="发布有效期" v-model='saveObj.jd_ql.syq[0].qljsrq'></bit-date>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-select auto-grow :noDefault='true' required label="房屋朝向" v-model="h.chx" :disabled='!canEdit' :items="$selectList.fwcx" item-text="dickey" item-value="dicvalue"  :rules="formRules.NOEmpty"></bit-select>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-select auto-grow :noDefault='true' required label="装修情况" v-model="h.zxsp" :disabled='!canEdit' :items="$selectList.zxqk" item-text="dickey" item-value="dicvalue"  :rules="formRules.NOEmpty"></bit-select>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-select auto-grow :noDefault='true' required label="房屋状态" v-model="h.bkslb" :disabled='!canEdit' :items="$selectList.fwzt" item-text="dickey" item-value="dicvalue"  :rules="formRules.NOEmpty"></bit-select>
                            </v-col>
                            <v-col v-if="index==0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-select auto-grow :noDefault='true' required label="梯户比例" v-model="ycDataInfo.fb_thbi" :disabled='!canEdit' :items="$selectList.thbl" item-text="dickey" item-value="dicvalue"  :rules="formRules.NOEmpty"></bit-select>
                            </v-col>
                             <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input auto-grow :noDefault='true' required label="房屋居住状态" v-model="ycDataInfo.fb_fwjzzt" :disabled='!canEdit'    :rules="formRules.NOEmpty"></bit-input>
                            </v-col> -->
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input auto-grow :noDefault='true' required label="总层数" v-model="zh.zcs" :disabled='!canEdit'    :rules="formRules.NOEmpty"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input auto-grow :noDefault='true' required label="所在楼层 " v-model="h.qsc" :disabled='!canEdit'    :rules="formRules.NOEmpty"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input auto-grow :noDefault='true' required label="户型结构 " v-model="h.hxjg" :disabled='!canEdit'    :rules="formRules.NOEmpty"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-select auto-grow :noDefault='true' required label="是否配备电梯" v-model="zh.sfydt" :disabled='!canEdit' :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"  :rules="formRules.NOEmpty"></bit-select>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input auto-grow   label="小区名称" required v-model="zh.xmmc"  :disabled='!canEdit' :rules="formRules.NOEmpty"  ></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" @click='showHouse=true' cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled auto-grow label="坐落" v-model='h.zl'></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled auto-grow label="建筑面积" v-model='h.jzmj'></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled auto-grow label="规划用途" v-model='h.ghyt'></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled auto-grow label="户型" v-model='h.hx'></bit-input>
                            </v-col>
                            <v-col v-if="versionType.indexOf('邢台')<0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled auto-grow label="有无查封" v-model='ycDataInfo.fb_ywcf'></bit-input>
                            </v-col>
                            <v-col v-if="versionType.indexOf('邢台')<0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled auto-grow label="有无抵押" v-model='ycDataInfo.fb_ywdy'></bit-input>
                            </v-col>
                        </v-row>
                    </v-card-text>
                </v-card>
                </v-form>
            </div>
            <div class="bit-title" >
                <div class="bit-title">
                    <bit-title title="房主信息"></bit-title>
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
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow label="电话号码" v-model='item.lxdh'></bit-input>
                                </v-col>
                            </v-row>
                            <template  v-for='dlr in saveObj.zjr'>
                                <v-row v-if='dlr.bdlrzjhm&&dlr.bdlrzjhm.indexOf(item.zjhm)>=0'  :key="dlr.zjhm+'2222'"  class="pa-0 ma-0"  >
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

            <div class="bit-title" v-if="grInfo.dqdwlb=='有房家庭'&&saveObj.zjr.length>0">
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
            <up-load v-if="(!rlrz||sfdlr)&&ywdy.hddy.sjywmc.indexOf('注销')>=0" :ywbh="ywbh"  :uploadAble="ywdy.hddy.hdmc=='申请'" :xczupload ='false'  :sfzupload='false' :zjlbData="fileList"></up-load>
            <up-load v-else-if="versionType.indexOf('重庆')<0" :ywbh="ywbh"  :uploadAble="ywdy.hddy.hdmc=='申请'" :xczupload ='false'  :sfzupload='false' :zjlbData="fileList"></up-load>
        </div>
        <btn ref="btn" :btnType="btnType"></btn>
        <house_dialog  :dialog='showHouse'  :data='saveObj.jd_f.zhlist[0].hlist[0]' @cancel='showHouse=false' ></house_dialog>
    </div>
</template>

<script>
import { formRules } from '@/common/validate-rules.js';
import btn from '@/components/modules/btn';
import house_dialog from './components/house_dialog.vue'
import { saveInfoFn } from './commonFn.js';
import cq_qianzimixin from './cq_qianzimixin.js'
import upLoad from '@/components/uploads/zjdata';
import QRCode from "qrcodejs2";
export default {
    name:'fywt_sq',
    mixins: [cq_qianzimixin],
    components:{
        btn,house_dialog,upLoad
    },
    async mounted(){
        
        this.$loading.show()
        //获取ywdy
		this.ywbh = this.$route.query.ywbh
		this.ywxh = this.$route.query.ywxh
		this.ywdy = await this.getYwdy()
       
        if(this.ywdy.hddy.sjywmc.indexOf('注销')>=0){
            
            this.acceptObj = await this.$http.post('/workflow/hdsl/smxxxg',{ywbh:this.ywbh,optType:"query"})
            if(!(this.acceptObj&&this.acceptObj.yjnr)){
                await this.$http.post('/workflow/hdsl/smxxxg',{ywbh:this.ywbh,optType:'add',yjnr:0})
                this.acceptObj = await this.$http.post('/workflow/hdsl/smxxxg',{ywbh:this.ywbh,optType:"query"})
            }
            
        }else if(this.versionType.indexOf('重庆')<0){
            this.getFileList()
        }
        
        this.getYcInfo()
        //获取回显信息
        if(this.needscan){
            this.newQianZi(async ()=>{
                await this.initYw()
                this.btnTypeFn()
            })
        }else{
            await this.initYw()
            this.btnTypeFn()
        }
	    
        //按钮生成
        
    },
    data(){
        return {
            versionType: window.baseConfig.versionType,
            saveObj:{},
            formRules:formRules,
            ywbh:'',
            ywxh:'',
            ywdy:{},
            btnType:{},
            isLoad:true,
            showstr:'重庆市房屋买卖合同签订之日止',
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),

            ycDataArr:[],
            ycDataInfo:{
              fb_scjy:"",
              fb_thbi:"",
              fb_cqnx:"",
              fb_xqmc:'',
              fb_ywdy:'',
              fb_ywcf:'',
              fb_fwjzzt:""
           },

            canEdit:false,
            userInfo:[],
            showHouse:false,
            //电子签章签字的判断
            needscan:this.$bit.isScanBegin(),
            //是否为代理人模式
            sfdlr:false,
             //是否人脸认证失败
            rlrz:true,

            acceptObj:{},

            fileList:[],
            changeMoney:true,
        }
    },
    methods:{
        //获取附件
        getFileList(){
            this.$api.getZjList({ ywbh: this.$route.query.ywbh }).then(res=>{
                this.fileList = res.total.filter(file=>{
                    return file.wjmc!='电子签名'
                })
            })
        },
        //获取业务定义数组
		getYwdy(){
			return this.$api.getYwdy({ ywmcxh: this.ywxh })
		},
        //初始化业务信息
		getYcInfo(){
            this.$http.get(`/v2/business/get/pre/store?ywbh=${this.ywbh}&sm=房源发布`).then(res=>{
                this.ycDataArr = res
                this.ycDataArr.forEach(obj=>{
                    for(let key in this.ycDataInfo){
                        if(obj.name==key){
                            this.ycDataInfo[key]  = obj.data
                        }
                    }
                })
            })
        },
        //获取业务信息
		initYw(){
			return new Promise((reslove,reject)=>{
                this.$api.queryDetailData({ywbh:this.ywbh}).then(res=>{
                    this.saveObj =  res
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
                        if(item.grlb=='代理人'){
                            this.changeMoney = false
                        }
                    })
                    if(this.saveObj.hd.faceStatus){
                        for(let key in this.saveObj.hd.faceStatus){
                            if(!this.saveObj.hd.faceStatus[key]){
                                this.rlrz = false
                            }
                        }
                    }
                    reslove()
                })
            })
		},
        //生产按钮，以及页面样式大小生成
		btnTypeFn(){
            //this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: "同意" })
            if (this.ywdy.hddy.hdwzh == "首活动" &&this.ywdy.hddy.xtmc == "一体化") {
                this.canEdit = true;
                //2022/10/25 房源发布要求不签字    吴主任要求的
                // if(this.ywdy.hddy.sjywmc.indexOf('注销')>=0){
                //     this.canEdit = false
                //     this.btnType = { backFn:'否',btns:[]}
                //     if(this.needscan){
                //         if(this.grInfo.dqdwlb=='有房家庭'){
                //             if(this.QianZiZhuangTai.status==0||this.QianZiZhuangTai.status==1){
                //                 this.btnType.btns.push({
                //                     color: '#1976d2',str: `前往电子签名页面`,
                //                     fn:()=>{
                //                         this.$loading.show()
                //                         if(this.QianZiZhuangTai.status==1){
                //                             this.$router.push({path:"/qianziiframe",query:{ywbh:this.ywbh,yjnr:'房源发布注销'}})
                //                         }else{
                //                             this.$loading.show()
                //                             this.BeginnewQianZi(()=>{
                //                                 this.$router.push({path:"/qianziiframe",query:{ywbh:this.ywbh,yjnr:'房源发布注销'}})
                //                             })
                //                         }
                //                     }
                //                 })
                //             }
                //             if(!this.rlrz){
                //                 if(this.acceptObj.yjnr=='0'){
                //                     this.btnType.btns = [
                //                         {
                //                             str: '前往电子签名',
                //                             color: '#1976d2',
                //                             fn: async () =>{
                //                                 this.$loading.show()
                //                                 this.$router.push({path:"/qianziiframe",query:{ywbh:this.ywbh,yjnr:'房源发布注销'}})
                //                             }
                //                         },
                //                         {
                //                             color: '#1976d2',
                //                             str: `同意,线下签`,
                //                             fn:()=>{
                //                                 this.$loading.show()
                //                                 this.$http.post('/workflow/hdsl/smxxxg',{ywbh:this.ywbh,optType:"modify",yjnr:'1'}).then(res=>{
                //                                     this.acceptObj = res
                //                                     this.btnTypeFn()
                //                                 })
                //                             }
                //                         }
                //                     ]
                //                 }
                //                 if(this.acceptObj.yjnr=='1'){
                //                     this.btnType.btns = [{color: '#1976d2',str: `等待经纪企业上传附件并提交`,fn:()=>{}}]
                //                 }
                //             }
                //             if(this.sfdlr){
                //                 if(this.acceptObj.yjnr=='0'){
                //                     this.btnType.btns = [
                //                         {
                //                             color: '#1976d2',
                //                             str: `同意,线下签`,
                //                             fn:()=>{
                //                                 this.$loading.show()
                //                                 this.$http.post('/workflow/hdsl/smxxxg',{ywbh:this.ywbh,optType:"modify",yjnr:'1'}).then(res=>{
                //                                     this.acceptObj = res
                //                                     this.btnTypeFn()
                //                                 })
                //                             }
                //                         }
                //                     ]
                //                 }
                //                 if(this.acceptObj.yjnr=='1'){
                //                     this.btnType.btns = [{color: '#1976d2',str: `等待经纪企业上传附件并提交`,fn:()=>{}}]
                //                 }
                                
                //             }
                //         }else if(this.grInfo.dqdwlb=='经纪企业'){
                //             this.btnType.btns.push({str: `邀请委托人电子签名`,color: '#1976d2',fn:async()=>{
                //                 let shareConfig={
                //                     config1: `扫码前往确认信息:`,
                //                     config2: '有待签署的文件',
                //                     config11: '业务编号:',
                //                     config22: this.ywbh,
                //                     config3: `请您确认签名信息是否无误`,
                //                     buttonControl:'房源发布'
                //                 }
                //                 this.$bit.shareCodeFn(shareConfig, '/fwfb_xq', `ywbh=${this.ywbh}&ywxh=${this.ywxh}`,false)
                //             }})
                //             if(this.sfdlr||!this.rlrz){
                //                 if(this.acceptObj.yjnr=='0'){
                //                     this.btnType.btns = [
                //                         {color: '#1976d2',str: `等待卖方同意线下签写`,fn:()=>{}}
                //                     ]
                //                 }
                //                 if(this.acceptObj.yjnr=='1'){
                //                     this.btnType.btns = [
                //                         {
                //                             color: '#1976d2',
                //                             str: `提交`,
                //                             fn:()=>{
                //                                 let validate = true
                //                                 this.fileList.forEach(item=>{
                //                                     if(item.wjmc!='电子签名'&&item.uploadList.length<1){
                //                                         validate = false
                //                                     }
                //                                 })
                //                                 if(!validate){
                //                                     this.$message.error('请先上传附件')
                //                                     return false
                //                                 }
                //                                 this.$loading.show()
                //                                 this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: "同意" }).then(async (res4) => {
                //                                     this.$message.success('提交业务成功')
                //                                     this.$router.push({path:"/index",query:{ywbh:this.ywbh}})
                //                                 })
                //                             }
                //                         }
                //                     ]
                //                 }
                //             }
                //         }
                //     }else{
                //         if(this.grInfo.dqdwlb=='有房家庭'){
                //             this.btnType.btns.push(
                //                 {
                //                     str: `同意并注销`,
                //                     color: '#1976d2',
                //                     fn: async () => {
                //                         this.$loading.show()
                //                         this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: "同意" }).then(async (res4) => {
                //                             await this.$loading.hide();
                //                             await this.$message.success("成功!");
                //                             this.$bit.router.replace("/index");
                //                         })
                //                     }
                //                 }
                //             ) 
                //         }else{
                //             this.btnType.btns.push({
                //                 color: '#1976d2',str: `邀请卖方核实信息并提交`,
                //                 fn:()=>{
                //                     let shareConfig={
                //                         config1: `扫码前往确认信息:`,
                //                         config2: '有待提交的业务',
                //                         config11: '业务编号:',
                //                         config22: this.ywbh,
                //                         config3: `请您确认业务信息是否无误`,
                //                         buttonControl:'房源发布'
                //                     }
                //                     this.$bit.shareCodeFn(shareConfig, '/fwfb_xq', `ywbh=${this.ywbh}&ywxh=${this.ywxh}`,false)
                //                 }
                //             })
                //         }
                //     }
                // }else{
                    if((this.grInfo.dqdwlb=='经纪企业'&&this.saveObj.zjr&&this.saveObj.zjr.length>0)||(this.grInfo.dqdwlb=='有房家庭'&&this.saveObj.zjr.length<=0)){
                        this.canEdit = true;
                        this.btnType = {
                            backFn:'否',
                            btns:[
                                {
                                    str: `保存信息`,
                                    color: '#1976d2',
                                    fn: async () => {
                                        if(this.$refs.submitform.validate()){
                                            this.$loading.show()
                                            saveInfoFn(this.saveObj,this.ycDataInfo,this.ycDataArr,()=>{
                                                this.$loading.hide()
                                                this.$message.success('保存信息成功')
                                            })
                                        }else{
                                            this.$message.error('必填信息未填写完整，或格式错误')
                                        }
                                    
                                    }
                                },
                                {
                                    str: `发布信息`,
                                    color: '#1976d2',
                                    fn: async () => {
                                        if(this.$refs.submitform.validate()){
                                        this.$loading.show()
                                            saveInfoFn(this.saveObj,this.ycDataInfo,this.ycDataArr,()=>{
                                                this.$loading.show()
                                                this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: "同意" }).then(async (res4) => {
                                                    if(this.versionType.indexOf('重庆')>=0){
                                                        let yw = await  this.$api.queryDetailData({ywbh:this.$route.query.ywbh+''})
                                                        this.$loading.show()
                                                        this.$api.submitData({ hdxh:yw.ywxh, ywbh: this.ywbh, yijian: "同意" }).then(res=>{
                                                            this.$loading.hide();
                                                            this.$message.success("成功!");
                                                            this.$bit.router.replace("/index");
                                                        })
                                                    }else{
                                                        await this.$loading.hide();
                                                        await this.$message.success("成功!");
                                                        this.$bit.router.replace("/index");
                                                    }
                                                    
                                                    
                                                })
                                            })
                                        }else{
                                            this.$message.error('必填信息未填写完整，或格式错误')
                                        }
                                    
                                    }
                                }
                            ]
                        }
                        if(this.saveObj.hd.sjywmc.indexOf('注销')>=0){
                            this.canEdit = false
                            this.btnType = {
                                backFn:'否',
                                btns:[
                                    {
                                        str: `房源下架`,
                                        color: '#1976d2',
                                        fn: async () => {
                                            if(this.$refs.submitform.validate()){
                                            this.$loading.show()
                                                saveInfoFn(this.saveObj,this.ycDataInfo,this.ycDataArr,()=>{
                                                    this.$loading.show()
                                                    this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: "同意" }).then(async (res4) => {
                                                        if(this.versionType.indexOf('重庆')>=0){
                                                            let yw = await  this.$api.queryDetailData({ywbh:this.$route.query.ywbh+''})
                                                            this.$loading.show()
                                                            this.$api.submitData({ hdxh:yw.ywxh, ywbh: this.ywbh, yijian: "同意" }).then(res=>{
                                                                this.$loading.hide();
                                                                this.$message.success("成功!");
                                                                this.$bit.router.replace("/index");
                                                            })
                                                        }else{
                                                            await this.$loading.hide();
                                                            await this.$message.success("成功!");
                                                            this.$bit.router.replace("/index");
                                                        }
                                                        
                                                        
                                                    })
                                                })
                                            }else{
                                                this.$message.error('必填信息未填写完整，或格式错误')
                                            }
                                        
                                        }
                                    }
                                ]
                            }
                        }
                    }
               // }
            }
             this.isLoad = false;
            let that = this
            setTimeout(()=>{
                that.initerweima()
            },50)
           
		    this.$loading.hide()
			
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
.page{
    height: 100%;
    padding: 10px;
}
.page-content{
    height: calc(100% - 60px);
    overflow-y:scroll;
    padding-bottom: 60px;
}
</style>>

