<template>
    <div class="page" v-if='!isLoad'>
        <!-- //经纪人编写的状态 -->
        <div v-if='isEdit'  class='page-content' ref="pagescroll">
            <!-- //录入转入方 -->
            <div v-show="status=='1'">
                <title_new :title="titleStr">
                </title_new>
                <clf_jd_xx ref='jd_xx' :datainfo="modulesData" :caneditinfo ='infoCanEdit' :ywdy="ywdy" :ywbh="ywbh"  @changge_jd='changeJD'></clf_jd_xx>
                <gh2  :title="'水 电 气 有线电视'" :isNewApply='true' v-if="versionType.indexOf('重庆')<0"  :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></gh2>
            </div>
            <!-- //录入买卖合同 -->
            <div class='page-content-box' v-show="status=='2'">
                <title_new :title="`录入买卖合同信息(当前步骤:2/总步骤:${stepCount}) ${this.ywbh}`">
                </title_new>
                <template v-if="htwh.length>0&&htwh[0].lj.indexOf('editContractCol') != -1">
                    <htcol :isComponent="true" :urlStr="htwh[0].lj" ref="htwh"></htcol>
                </template>
                <template v-else-if="htwh.length>0&&htwh[0].lj.indexOf('editContract') != -1">
                    <htwh :isComponent="true" :urlStr="htwh[0].lj" ref="htwh"></htwh>
                </template>
                <template v-if="false">
                    <htyl :isComponent="true" :urlStr="htwh[0].lj"></htyl>
                </template>
            </div>
            <!-- 录入转出方询问笔录 -->
            <div class='page-content-box' v-show="status=='2.1'">
                <title_new :title="`录入转出方询问笔录(当前步骤:3/总步骤:${stepCount}) ${this.ywbh}`">
                </title_new>
                <template >
                    <htwh v-if='zcfhtwh.lj' :isComponent="true" :urlStr="zcfhtwh.lj" ref="htwh1"></htwh>
                </template>
            </div>
            <!-- 录入转入方询问笔录 -->
            <div class='page-content-box' v-show="status=='2.2'">
                <title_new v-if='stepCount!=7' :title="`录入转入方询问笔录(当前步骤:${stepCount - 2}/总步骤:${stepCount}) ${this.ywbh}`">
                 </title_new>
                <title_new v-if='stepCount==7' :title="`录入转入方询问笔录(当前步骤:${stepCount - 3}/总步骤:${stepCount}) ${this.ywbh}`">
                </title_new>
                <template >
                    <htwh v-if='zrfhtwh.lj' :isComponent="true" :urlStr="zrfhtwh.lj" ref="htwh2"></htwh>
                </template>
            </div>
            <!-- //录入资金监管对应信息 -->
            <div v-show="status=='3'">
                <title_new :title="`录入资金监管信息(当前步骤:${stepCount - 2}/总步骤:${stepCount}) ${this.ywbh}`">
                </title_new>
                 <zjjg_clf @change_jgyh="change_jgyh" :sfdlr='sfdlr' :sfkje='sfkje'  ref='zjjg_clf'  :datainfo="modulesData" :caneditinfo ='infoCanEdit' :ywdy="ywdy" :ywbh="ywbh"  :htwh="htwh" :htyl="htyl"  @changge_jd='changeJD'></zjjg_clf>
            </div>
            <!-- 上传附件信息 -->
            <div v-show="status=='4'">
                <title_new v-if='this.QianZiZhuangTai&&this.QianZiZhuangTai.status'  :title="`买卖双方电子签名(当前步骤:${stepCount - 1}/总步骤:${stepCount}) ${this.ywbh}`"></title_new>
                <title_new v-else :title="`上传相关资料(当前步骤:${stepCount - 1}/总步骤:${stepCount}) ${this.ywbh}`"></title_new>
				<template v-if="ywdy.hddy.llywmc.indexOf('存量房转移') != -1&&versionType.indexOf('连云港')!=-1">
					<div class="pa-2 paddingbox">
						<span>资料下载：</span>
						<div style='padding-top:10px'><v-btn color="primary" @click='exportWord(52175)'>夫妻约定</v-btn><v-btn style="margin-left: 10px;" color="primary" @click='exportWord(52181)'>婚姻状况声明书</v-btn></div>
					</div>
				</template>
                <up-load v-if="versionType.indexOf('重庆')<0||!faceStatus" :ywbh="ywbh" :sfzupload='false' :data='modulesData' :confirm="confirmData"  :uploadAble="infoCanEdit" :zjlbData="fileList"></up-load>
                
                <title_new v-if="versionType.indexOf('重庆')>=0&&faceStatus" :title="`请确认买卖双方信息无误后再开始电子签名`"></title_new>
                <people_info v-if="versionType.indexOf('重庆')>=0&&faceStatus" :caneditinfo ='infoCanEdit' :ywdy="ywdy" :ywbh='ywbh' :datainfo="modulesData"></people_info>
            </div>
            <!-- //预览合同信息 -->
            <div v-show="status=='5'">
                <title_new :title="'买卖双方电子签名(当前步骤:5/总步骤:5) ${this.ywbh}'">
                </title_new>
                <template v-if="htyl.length>0&&htyl[0].lj.indexOf('editContractCol') != -1">
                    <htcol :isComponent="true" :urlStr="htyl[0].lj" ref="htyl"></htcol>
                </template>
                <template v-else-if="htyl.length>0&&htyl[0].lj.indexOf('editContract') != -1">
                    <htwh :isComponent="true" :urlStr="htyl[0].lj" ></htwh>
                </template>
                <template v-if="false">
                    <htyl :isComponent="true" :urlStr="htyl[0].lj"></htyl>
                </template>
            </div>
        </div>
        <!-- 业务详情预览状态 -->
        <div v-if="!isEdit" :class="{'page-content-two':ywdy.hddy.hdwzh!='首活动'}" class='page-content' >
            <v-tabs
                ref="bitTabs"
                v-model="tab"
                class="bit-tabs"
                dark
                center-active
                :centered="false"
                :grow="false"
                :prev-icon="undefined"
                :next-icon="undefined"
                v-if='!isEdit'
            >
                <v-tab href="#tab_user" key="tab_user">
                    <span>单位/个人</span>
                </v-tab>
                <v-tab-item :eager='false' value="tab_user" key="tab_user">
                    <people_info :caneditinfo ='infoCanEdit' :ywdy="ywdy" :ywbh='ywbh' :datainfo="modulesData"></people_info>
                </v-tab-item>

                <v-tab href="#tab_house" key="tab_house">
                    <span>房屋信息</span>
                </v-tab>
                <v-tab-item :eager='false' value="tab_house" key="tab_house">
                    <house_info :datainfo="modulesData"></house_info>
                </v-tab-item>

                <template v-for="(ht, index) in nohtwh">
                    <template v-if="ht.mc!='自愿放弃资管确认书'">
                        <v-tab :href="`#tab_htwh_${index}`" :key="'index_htwh' + index">
                            <span>{{ht.mc}}</span>
                        </v-tab>
                        <v-tab-item :value="`tab_htwh_${index}`" :key="'index_htwh' + index">
                            <template v-if="ht.lj.indexOf('editContractCol') != -1">
                                <htcol :isComponent="true" :urlStr="ht.lj" :ref="`tab_htwh_${index}`"></htcol>
                            </template>
                            <template v-else-if="ht.lj.indexOf('editContract') != -1">
                                <htwh :isComponent="true" :urlStr="ht.lj" :ref="`tab_htwh_${index}`" :wd_mc="ht.mc"></htwh>
                            </template>
                            <template v-else>
                                <htyl :isComponent="true" :urlStr="ht.lj" :wd_mc="ht.mc"></htyl>
                            </template>
                        </v-tab-item>
                    </template>
				</template>

                <template v-for="(ht, index) in nohtyl">
                    <template v-if="ht.mc!='自愿放弃资管确认书'">
                        <v-tab :href="`#tab_htyl_${index}`" :key="'index_htyl' + index">
                            <span>{{ht.mc}}</span>
                        </v-tab>
                        <v-tab-item :eager='false' :value="`tab_htyl_${index}`" :key="'index_htyl' + index">
                            <template v-if="ht.lj.indexOf('editContractCol') != -1">
                                <htcol :isComponent="true" :urlStr="ht.lj" :ref="`tab_htyl_${index}`"></htcol>
                            </template>
                            <template v-else-if="ht.lj.indexOf('editContract') != -1">
                                <htwh :isComponent="true" :urlStr="ht.lj" ></htwh>
                            </template>
                            <template v-else>
                                <htyl :isComponent="true" :urlStr="ht.lj" :wd_mc="ht.mc"></htyl>
                            </template>
                        </v-tab-item>
                    </template>
                </template>
                <!-- 20221130 添加资金监管相关信息 -->
                <v-tab v-if="versionType.indexOf('延安')<0" href="#tab_zjjg" key="tab_zjjg">
                    <span>资金监管</span>
                </v-tab>
                <v-tab-item :eager='zjjgShow' value="tab_zjjg" key="tab_zjjg">
                    <zjjg_clf :sfdlr='sfdlr' :fkhzfs='fkhzfs'  ref='zjjg_clf' :datainfo="modulesData" :caneditinfo ='false' :ywdy="ywdy" :ywbh="ywbh" :htwh="htwh" :htyl="htyl"  @changge_jd='changeJD'></zjjg_clf>
                </v-tab-item>
                
                <v-tab v-if="versionType.indexOf('重庆')<0&&versionType.indexOf('延安')<0" href="#tab_gh" key="tab_gh">
                    <span>水 电 气 有线电视</span>
                </v-tab>
                <v-tab-item :eager='zjjgShow' value="tab_gh" key="tab_gh">
                    <gh2  notitle  :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></gh2>
                </v-tab-item>

                <v-tab href="#tab_fujian" key="tab_fujian">
                    <span>附件</span>
                </v-tab>
                <v-tab-item :eager='false' value="tab_fujian" key="tab_fujian">
					<template v-if="ywdy.hddy.llywmc.indexOf('存量房转移') != -1&&versionType.indexOf('连云港')!=-1">
						<div class="pa-2 paddingbox">
							<span>资料下载：</span>
							<div style='padding-top:10px'><v-btn color="primary" @click='exportWord(52175)'>夫妻约定</v-btn><v-btn style="margin-left: 10px;" color="primary" @click='exportWord(52181)'>婚姻状况声明书</v-btn></div>
						</div>
					</template>
                    <up-load :ywbh="ywbh" :data='modulesData'  :uploadAble="ywdy.hddy.hdmc=='申请'&&isFqr" :xczupload ='!showsubmit' :confirm="confirmData"   :zjlbData="fileList"></up-load>
                </v-tab-item>
            </v-tabs>
        </div>
        <btn ref="btn" v-if="ywdy.hddy.hdwzh=='首活动'" :btnType="btnType"></btn>
    </div>
</template>

<script>
import clf_jd_xx from './components/clf_jd_xx.vue'

import people_info from './components/people_info.vue'
import house_info from './components/house_info.vue'
import zjjg_clf from './components/zjjg_clf.vue'
import title_new from './components/title_new.vue'
import btn from '@/components/modules/btn';
import htwh from '@/pages/ctt/ht/edit-contract';
import htyl from '@/pages/pdfView/pdfView.vue';
import htcol from '@/pages/ctt/ht/edit-contractcol';
import upLoad from '@/components/uploads/zjdata';
import gh2 from '@/components/modules/gh2.vue';
import cq_qianzimixin from './cq_qianzimixin.js'
import { analyzeIDCard } from './commonFn.js';
import { updateWdTb } from '@/pages/ctt/ht/edit-contract/update-contract-behind';
import {checkCard} from '@/common/idcardcheck';
export default {
    name:'fwmm_xq',
    components:{
        btn,clf_jd_xx,zjjg_clf,htwh,htyl,htcol,upLoad,people_info,house_info,gh2,title_new
    },
    mixins: [cq_qianzimixin],
    provide() {
        return {
        clfthis: this
        }
    },
    async created(){
        //重庆如果人脸识别不通过 无法自动备案 需要回备库推送备案信息 来让后台提交流程
        this.$loading.show()
        //获取ywdy
		this.ywbh = this.$route.query.ywbh
		this.ywxh = this.$route.query.ywxh
		this.ywdy = await this.getYwdy()
        //获取回显信息
	    await this.initYw()
       
        //业务状态记录
        this.statusObj = await this.$http.post('/workflow/hdsl/smxxxg',{ywbh:this.ywbh,optType:"query"})
        if(!(this.statusObj&&this.statusObj.yjnr)){
            this.$http.post('/workflow/hdsl/smxxxg',{ywbh:this.ywbh,optType:'add',yjnr:1})
            this.status = '1'
        }else{
            this.status = this.statusObj.yjnr
        }
        // if(this.versionType.indexOf('延安')>=0||this.versionType.indexOf('重庆')>=0){
        //     this.stepCount = 4
        // }
        if(this.versionType.indexOf('延安')>=0){
            this.stepCount = 4
        }

        if(this.versionType.indexOf('重庆')>=0){
            this.titleStr = `录入买方信息(当前步骤:1/总步骤:${this.stepCount}) ${this.ywbh}`
		}else{
            this.titleStr = `录入相关信息(当前步骤:1/总步骤:${this.stepCount}) ${this.ywbh}`
		}

        //添加邢台添加校验
        if(this.versionType.indexOf('邢台')>=0){
            let hdjdydm = this.modulesData.yd_f.zhlist[0].hlist[0].hdjdydm
            let fbm = this.modulesData.yd_f.zhlist[0].hlist[0].fbm
            let fyfb =  await this.$http.get(`/validate/validate/is/pub?hoseId=${hdjdydm}&fbm=${fbm}`)
            this.isHouseInfo  = fyfb.isPass
        }
        //不等于首活动
        if(this.ywdy.hddy.hdmc!='申请'){
            this.isEdit = false
        }
        //等于注销
        if(this.ywdy.hddy.sjywmc.indexOf('注销')>=0){
            this.isEdit = false
        }
        //资金监管单独的新建会导致预存数据表不保存数据 需要查询到新的信息
        if(this.status=='5'){
            this.isEdit = false
        }
        this.infoCanEdit = true
        this.isFqr = (this.$bit.isFQRFn(this.modulesData,this.ywdy.hddy)=='是')
     

        //不是发起人
        if(!this.isFqr){
            this.infoCanEdit = false
            this.isEdit = false
        }
        // this.isFqr = (this.$bit.isFQRFn(this.modulesData,this.ywdy.hddy)=='是')
        await this.AcceptStatusFn()
        this.getFileList()
        //根据是否电子签名签章来判断流程
        if(this.needscan){
            this.confirmData = {isJJr:''}
            if(this.modulesData.zjr.length>0){
                this.confirmData.isJJr = '是'
            }
            this.newQianZi(()=>{
                this.$loading.show()
                this.getHtFn(()=>{
                    this.changeZjjg()
                    this.btnTypeFn()
                })
            })
        }else{
            this.getHtFn(()=>{
                this.changeZjjg()
                this.btnTypeFn()
            })
        }
    },
    async mounted(){
        
        if ( window.baseConfig.versionType.indexOf( '重庆' ) != -1|| window.baseConfig.versionType.indexOf( '邢台' ) != -1){
            this.needscan =  true
        }
    },
    watch:{
        QianZiZhuangTai:{
            handler: function (newval, oldVal) {
                if(this.QianZiZhuangTai.status!=0){
                    this.isEdit = false
                }else {
                    try{
                        if(this.$bit.isFQRFn(this.modulesData,this.ywdy.hddy)=='是'&&this.ywdy.hddy.hdwzh=='首活动'&&this.ywdy.hddy.sjywmc.indexOf('注销')<0&&this.status!='5'){
                           this.isEdit = true
                           this.infoCanEdit = true
                        }}catch(e){}
                }
            },
            deep: true
        },
        status:{
            handler: function (newval, oldVal) {
                if(this.isLoad){
                    return false
                }else{
                    this.btnTypeFn()
                    if(oldVal=='5'){
                        if(newval=='4'){
                        try{
                            if(this.$bit.isFQRFn(this.modulesData,this.ywdy.hddy)=='是'&&this.ywdy.hddy.hdwzh=='首活动'&&this.ywdy.hddy.sjywmc.indexOf('注销')<0){
                                this.isEdit = true
                                this.infoCanEdit = true
                    
                            }
                        }catch(e){}
                        }
                    }
                    if(this.status=='5'){
                        this.isEdit = false
                    }
                }
                
            },
            
        },


    },
    data(){
        return {
            versionType: window.baseConfig.versionType,
            modulesData:{},
           
            ywbh:'',
            ywxh:'',
            ywdy:{},
            btnType:{},
            isLoad:true,
            updateWdTb,
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            status:1,
            infoCanEdit:false,

            htwh:[],
            htyl:[],
            zcfhtwh:{},
            zrfhtwh:{},

            nohtwh:[],
            nohtyl:[],
            //电子签章签名的判断
            needscan:false,
            
            qianziobj:{},
            statusObj:{},
            fileList:[],

            zjjgIsCreate:{},
            tab:null,
            isEdit:true,

            //资金监管组件渲染方式
            zjjgShow:false,
            //不需要电子签名签章
            rightConfirmData:{},
            showsubmit:true,
            loginUser:false,
            grlb:'',
            sfyd:"",
            confirmData:{},

            titleStr:'',


            showButtonFamily:false,
            //代理人模式
            sfdlr:false,
            //人脸识别失败的模式
            faceStatus:true,
            isFqr:false,

            stepCount:5,
            //监听首付款金额
            sfkje:0,
            //查询付款划转方式
            fkhzfs:'',

            //监管银行
            jgyh:[],
        }
    },
    methods:{
        //获取业务定义数组
		getYwdy(){
			return this.$api.getYwdy({ ywmcxh: this.ywxh })
		},
        //获取业务信息
		initYw(){
			return new Promise((reslove,reject)=>{
                this.$api.queryDetailData({ ywbh: this.ywbh }).then(res=>{
                    
                    this.modulesData = res
                    this.modulesData.jd_gr = this.modulesData.jd_gr.filter(gr=>{
                        return gr.qllb == '所有权'
                    })
                    if(!this.modulesData.hd.agentInfo){
                        this.modulesData.hd.agentInfo = {}
                    }
                    //初始化抵押信息
                    if(this.modulesData.hd.mortgageInfo==null||this.modulesData.hd.mortgageInfo==undefined||this.modulesData.hd.mortgageInfo==''){
                        this.modulesData.hd.mortgageInfo = {}
                    }
                    this.modulesData.jd_gr.forEach(jd=>{
                        if(jd.qllb=='所有权'){
                            if(jd.grqch==this.grInfo.grqch&&jd.zjhm==this.grInfo.zjhm){
                                this.sfyd = '将登'
                                this.grlb = jd.grlb
                                this.showButtonFamily = true
                            }
                        }
                        this.modulesData.jd_ql.syq.forEach(syq=>{
                            if(syq.grqch==jd.grqch&&syq.zjhm==jd.zjhm){
                                jd.ql_gyqk = syq.gyqk 
                                jd.ql_gyfe = syq.gyfe 
                            }
                        })
                    })
                    this.modulesData.yd_gr.forEach(yd=>{
                        if(yd.qllb=='所有权'){
                            if(yd.grqch==this.grInfo.grqch&&yd.zjhm==this.grInfo.zjhm){
                                
                                this.sfyd = '已登'
                                this.grlb = yd.grlb
                                this.showButtonFamily = true
                            }
                        }
                    })
                    //买方兼容
                    if(this.modulesData.jd_gr.length<=0){
                        this.addGrFn()
                    }
                    //资金监管格式兼容
                    if(!(this.modulesData.zjjg&&this.modulesData.zjjg.jgxx)){
                        this.modulesData.zjjg.jgxx = {}
                    }
                    if(!(this.modulesData.zjjg&&this.modulesData.zjjg.ydzhxx)){
                        this.modulesData.zjjg.ydzhxx = {}
                    }
                     if(!(this.modulesData.zjjg&&this.modulesData.zjjg.jdzhxx)){
                        this.modulesData.zjjg.jdzhxx = {}
                    }
                    this.sfdlr = false
                    this.modulesData.zjr.forEach(item=>{
                        if(item.grqch==this.grInfo.grqch&&item.zjhm==this.grInfo.zjhm){
                            if(item.zjrlb=='将登代理人'){
                                this.sfyd = '将登'
                                this.grlb = '受让方'
                            }
                            if(item.zjrlb=='已登代理人'){
                                this.sfyd = '已登'
                                this.grlb = '出让方'
                            }
                            this.showButtonFamily = true
                        }
                        if(item.grlb=='法定代理人'){
                            this.sfdlr = true
                            if(this.modulesData.hd&&this.modulesData.hd.agentInfo){
                                for(let key in this.modulesData.hd.agentInfo){
                                    if(this.modulesData.hd.agentInfo[key].indexOf(item.zjhm)>=0){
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
                    //是否存在未成年
                    this.modulesData.jd_gr.forEach(gr=>{
                        if(gr.zjhm&&!analyzeIDCard(gr.zjhm)){
                            this.sfdlr = true
                            if(!(this.modulesData.hd&&this.modulesData.hd.agentInfo&&this.modulesData.hd.agentInfo[gr.zjhm])){
                                 gr.clf_fddlr = [{grlb:'法定代理人',grqch: '',zjlb:  '',zjhm: '',js:'法定代理人'}]
                            }else{
                                this.modulesData.zjr.forEach(dlr=>{
                                    if(this.modulesData.hd.agentInfo[gr.zjhm]&&this.modulesData.hd.agentInfo[gr.zjhm].indexOf(dlr.zjhm)>=0){
                                        if(gr.clf_fddlr&&gr.clf_fddlr.length){
                                            gr.clf_fddlr.push(dlr)
                                        }else{
                                            gr.clf_fddlr = [{...dlr}]
                                        }
                                        
                                    }
                                })
                            }
                        }
                    })
                    //判断人脸识别是否失败
                    if(this.modulesData.hd&&this.modulesData.hd.faceStatus){
                        for(let key in this.modulesData.hd.faceStatus){
                            if(!this.modulesData.hd.faceStatus[key]){
                                this.faceStatus = false
                            }
                        }
                    }

                    //查询首付款金额
                    if(this.versionType.indexOf('重庆')>=0){
                        this.$http.get('/query/sfkje?ywbh='+this.ywbh).then(sfk=>{
                            this.sfkje = sfk.sfkje
                            this.fkhzfs = sfk.fkhzfs
                        })
                    }
                  
                    reslove()
                })
            })
		},
        //获取附件
        getFileList(){
            this.$api.getZjList({ ywbh: this.$route.query.ywbh }).then(res=>{
                if(this.showsubmit){
                    this.fileList = res.total
                }else{
                    this.fileList = res.total.filter(file=>{
                        return file.wjmc!='现场签约照' && file.wjmc!='签字页' && file.wjmc!='身份证'
                    })
                }
                let jjht = false
                this.modulesData.zjr.forEach(item=>{
                    if(item.grlb=='代理人'){
                        jjht = true
                    }
                })
                if(!jjht){
                    this.fileList = this.fileList.filter(file=>{
                        return file.wjmc!='经纪合同' 
                    })
                }
                this.fileSort()
                if(!this.sfdlr&&this.faceStatus&&this.versionType.indexOf('重庆')>=0){
                    this.fileList = []
                }
            })
        },
        //生产按钮，以及页面样式大小生成
		btnTypeFn(){
            console.log(this.showButtonFamily)
            this.isFqr = (this.$bit.isFQRFn(this.modulesData,this.ywdy.hddy)=='是')
			this.btnType = {backFn:'否',btns:[]}
            //添加容错 如果没有开始电子签章 且不是代理人或者 线下签模式
            if(this.QianZiZhuangTai.status==0&&this.status=='5'&&this.versionType.indexOf('重庆')>=0&&!this.sfdlr&&this.faceStatus){
                this.status = 1
            }
            if(this.ywdy.hddy.hdwzh=='首活动'&&this.modulesData.hd.hdwzh=='首活动'){
                //业务发起人的按钮
                if(this.$bit.isFQRFn(this.modulesData,this.ywdy.hddy)=='是'){
                    if(this.ywdy.hddy.sjywmc.indexOf('注销')>=0&&this.QianZiZhuangTai.status==0&&this.status == 1){
                        this.infoCanEdit = true
                        this.btnType.btns.push({str: `保存`,color: '#1976d2',
                            fn:()=>{
                                this.$loading.show()
                                this.$api.saveData(this.modulesData).then(res=>{
                                    this.$loading.hide()
                                })
                            }
                        })
                        this.btnType.btns.push({str: this.sfdlr?`线下签`:'开始电子签名',color: '#1976d2',
                            fn:async ()=>{
                                if(this.modulesData.hd.zxyy==''||this.modulesData.hd.zxyy==undefined||this.modulesData.hd.zxyy==null){
                                    this.$message.error('请先填写注销原因')
                                    return false
                                }
                                let fujianBoolean = await this.validatefile()
                                if(!fujianBoolean&&this.versionType.indexOf('重庆')<0){
                                    this.$message.error('附件资料未上传完成')
                                    return false
                                }
                                //添加校验 解除-发起时->房源核验卖方名下或回备库数据校验非买方名下可发起
                                // let obj = {ywbh:this.ywbh,
                                //         validateSeller:{grqch:this.modulesData.yd_gr[0].grqch,zjhm:this.modulesData.yd_gr[0].zjhm,hdjdydm:this.modulesData.yd_f.zhlist[0].hlist[0].hdjdydm},
                                //         validateBuyer:{grqch:this.modulesData.jd_gr[0].grqch,zjhm:this.modulesData.jd_gr[0].zjhm,hdjdydm:this.modulesData.yd_f.zhlist[0].hlist[0].hdjdydm}}
                                // let mfhbmx = await this.$http.post('/validate/validate/house/change',obj)
                                // if(!mfhbmx.isPass){
                                //     this.$message.error(mfhbmx.mesg)
                                //     return false
                                // }
                                this.$loading.show()
                                await this.$http.post('/workflow/hdsl/smxxxg',{ywbh:this.ywbh,optType:'modify',yjnr:5})
                                this.status = 5
                                this.$api.saveData(this.modulesData).then(async res=>{
                                    this.$loading.show()
                                    //代理人模式不开启电子签名签章
                                    if(!this.sfdlr){
                                        this.BeginnewQianZi(()=>{this.btnTypeFn()})
                                    }else{
                                        this.btnTypeFn()
                                    }
                                })
                            }
                        })
                    }
                    else if(this.QianZiZhuangTai.status==0||!this.needscan){
                        if(this.status=='1'){
                            this.btnType.btns.push({str: `下一步`,color: '#1976d2',
                            fn: async () => {
                                //每一次保存先去除掉买方法定代理人的信息
                                 this.modulesData.zjr = this.modulesData.zjr.filter(zjr=>{
                                    return zjr.zjrlb!='将登代理人'
                                })
                                this.sfdlr = false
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
                                //添加身份证号校验
                                let zjhmarr = []
                                let zjhmjy = true
                                this.modulesData.jd_gr.forEach(item=>{
                                    item.zjhm = item.zjhm.toLocaleUpperCase()
                                    if(item.zjlb=='居民身份证'&&zjhmarr.indexOf(item.zjhm)<0){
                                        zjhmarr.push(item.zjhm)
                                    }
                                })
                                for(let i =0;i<zjhmarr.length;i++){
                                    if(!checkCard(zjhmarr[i])){
                                        zjhmjy = false
                                    }
                                }
                                if(!zjhmjy){
                                    return false
                                }
                                if(this.modulesData.jd_gr.length<=1&&this.modulesData.jd_gr[0].ql_gyqk!='单独所有'){
                                    this.$message.error('非单独所有时，买方至少应有两个人')
                                    return false
                                   
                                }
                                if(this.modulesData.jd_gr[0].ql_gyqk=='按份共有'){
                                    let gyfe = 0
                                    this.modulesData.jd_gr.forEach(item=>{
                                        if(item.qllb=='所有权'){
                                            gyfe = Number(gyfe) + Number(item.ql_gyfe)
                                        }
                                    })
                                    if(Number(gyfe)!=100){
                                        this.$message.error('所有份额之和不等于100')
                                        return false
                                    }
                                }
                                
                                //校验人证是否真实
                                // let peopleInfo = await this.validatePeople()
                                // let isPeopel = true
                                // peopleInfo.forEach(item=>{
                                //     if(item == null||item==undefined||item==''||JSON.stringify(item) == "{}"){

                                //     }else if(item.YWXX==null||item.YWXX==undefined||item.YWXX==''){
                                //         isPeopel = false
                                //     }
                                // })
                                // if(!isPeopel){
                                //     this.$message.error('人证信息有误,请检查您填写买方身份信息是否正确!')
                                //     return false
                                // }
                            
                                //为添加的将登个人添加将登权利 为代理人模式添加法定代理人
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
                                        if(item.clf_fddlr&&item.clf_fddlr.length>0){
                                            this.modulesData.hd.agentInfo[item.zjhm]= null
                                            item.clf_fddlr.forEach(dlr=>{
                                                if(this.modulesData.hd.agentInfo[item.zjhm]==null||this.modulesData.hd.agentInfo[item.zjhm]==undefined){
                                                    this.modulesData.hd.agentInfo[item.zjhm] = [dlr.zjhm]
                                                }else{
                                                    if(this.modulesData.hd.agentInfo[item.zjhm].indexOf(dlr.zjhm)<0){
                                                        this.modulesData.hd.agentInfo[item.zjhm].push(dlr.zjhm)
                                                    }
                                                }
                                                let zjhmList = this.modulesData.zjr.map(zjr=>{
                                                    return zjr.zjhm
                                                })
                                                if(zjhmList.indexOf(dlr.zjhm)<0){
                                                    this.modulesData.zjr.push(dlr)
                                                }
                                            })
                                        }
                                    }
                                })
                                this.modulesData.zjr.forEach(item=>{if(item.grlb=='法定代理人'){this.sfdlr = true}})
                                //将存在将登个人上面的值转到将登ql上面 判断持证人数
                                let sfcz = true
                                this.modulesData.jd_gr.forEach(item=>{
                                    if(item.qllb=='所有权'){
                                        this.modulesData.jd_ql.syq.forEach(syq=>{
                                            if(syq.grqch==item.grqch&&syq.zjhm==item.zjhm){
                                                syq.gyqk = item.ql_gyqk
                                                syq.gyfe = item.ql_gyfe
                                            }
                                        })
                                    }
                                    if(item.sfcz=='是'){
                                        sfcz = false
                                    }
                                })
                                if(sfcz&&this.versionType.indexOf('重庆')<0){
                                    this.$message.error('持证人数需大于等于一')
                                    this.$loading.hide()
                                    return false
                                }

                                //为其他城市添加成交价格
                                if(this.versionType.indexOf('重庆')<0){
                                    this.modulesData.yd_f.zhlist[0].hlist.forEach(item=>{
                                        item.cjjg = this.modulesData.yd_ql.syq[0].cjjg
                                    })
                                }
                                
                                this.$loading.show()
                                this.$api.saveData(this.modulesData).then(async res=>{
                                    this.$loading.show()
                                    await this.initYw()
                                    this.$loading.show()
									await this.getHtFn(()=>{
										this.statusChange('add')
									})
                                })
                            }
                            })
                        }
                        if(this.status=='2.2'||this.status=='2.1'||this.status=='2'||this.status=='3'){
                            if(this.status==3){
                                try{
                                    this.datainfo.hd.clfzjjgYhkhJdZjhm =this.datainfo.zjjg.jdzhxx.zjhm
			                        this.datainfo.hd.clfzjjgYhkhYdZjhm =this.datainfo.zjjg.ydzhxx.zjhm
                                }catch(e){}
                            }
                            this.btnType.btns.push({str: `上一步`,color: '#1976d2',
                                fn:async ()=>{
									if(this.status==3&&this.versionType.indexOf('重庆')>=0){
										this.ylHtReturn();//返回
									}
                                    if(this.status==3&&this.modulesData.zjjg&&this.modulesData.zjjg.jgxx==undefined){
                                        this.$loading.show()
                                        await this.$http.get('/v2/business/delete/fund/'+this.ywbh)
                                    }
                                    this.noValidateSave()
                                }
                            })
                            this.btnType.btns.push({str: `下一步`,color: '#1976d2',
                                fn:async ()=>{
                                    if( this.status==3&&
                                        this.fkhzfs=='双方自行划转'&&
                                        this.modulesData.zjjg&&
                                        this.modulesData.zjjg.jgxx&&
                                        this.modulesData.zjjg.jgxx.cjjg){
                                           this.$message.error('您选择的是否自愿接受资金监管与买卖合同中付款划转方式不一致，请修改')
                                           return false
                                    }
                                    if( this.status==3&&this.modulesData.hd.mortgageInfo&&this.modulesData.hd.mortgageInfo.ydkhtbh){
                                        await this.changeYd_gr()
                                    }
                                    if( this.status==3&&this.modulesData.hd.mortgageInfo&&!this.modulesData.hd.mortgageInfo.ydkhtbh){
                                        await this.changeYd_gr_dy()
                                    }
                                    if(this.fkhzfs=='存量房交易资金监管账户划转'&&this.status==3&&this.modulesData.zjjg&&this.modulesData.zjjg.jgxx==undefined){
                                        this.$message.error('您选择的是否自愿接受资金监管与买卖合同中付款划转方式不一致，请修改')
                                        return false
                                    }
                                    if(this.status==3&&this.modulesData.zjjg&&this.modulesData.zjjg.jgxx==undefined){
                                        this.$loading.show()
                                        await this.$http.get('/v2/business/delete/fund/'+this.ywbh)
                                    }
                                    this.getFileList()
                                    this.saveinfo()
                                }
                            })
                           
                        }
                        if(this.status=='4'){
                            this.btnType.btns.push({str: `上一步`,color: '#1976d2',fn:()=>{this.noValidateSave()}})
                            let str = ''
                            if( this.needscan){if(this.sfdlr||!this.faceStatus){str ='线下签'}else{str ='开始电子签名'}}else{str ='邀请买卖双方扫码确认'}
                            this.btnType.btns.push({str: str,color: '#1976d2',
                                fn:async ()=>{
                                    let fujianBoolean = await this.validatefile()
                                    if(!fujianBoolean&&this.versionType.indexOf('重庆')<0){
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
                                        let houseIsAccept = await this.$http.post('/validate/validate/limit/seal',{...validateObj})
                                        if(!houseIsAccept.validate){
                                            this.$message.error(houseIsAccept.result)
                                            return false
                                        }
                                          //添加校验 是否在卖方名下
                                        let obj = {ywbh:this.ywbh,
                                                   validateSeller:{
                                                        grqch:this.modulesData.yd_gr[0].grqch,
                                                        zjhm:this.modulesData.yd_gr[0].zjhm,
                                                        hdjdydm:this.modulesData.yd_f.zhlist[0].hlist[0].hdjdydm},
                                                    validateBuyer:null}
                                        let mfmx = await this.$http.post('/validate/validate/house/change',obj)
                                        if(!mfmx.isPass){
                                            this.$message.error(mfmx.mesg)
                                            this.$loading.hide()
                                            return false
                                        }
                                    }
                                  
                                    if(this.needscan){
                                        //判断是否为代理人
                                        if(this.sfdlr){
                                            if(this.grInfo.dwinfo.dwlb=='有房家庭'){
                                                await this.$bit.ywConfirm(this.ywbh,{sfyd:this.sfyd,qllb:'所有权',grlb:this.grlb})
                                            }
                                            if(this.modulesData.zjjg&&this.modulesData.zjjg.jgxx&&this.modulesData.zjjg.jgxx.cjjg&&this.needscan){
                                                this.CJZJJG(()=>{this.statusChange('add')})
                                            }else{
                                                this.statusChange('add')
                                            }
                                        }else{
                                            this.StatusFourFn()
                                        }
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
                        //未成年人代理人模式 且是重庆的模式
                        if(this.status=='5'&&this.sfdlr&&this.needscan){
                            this.btnType.btns.push({str: `上一步`,color: '#1976d2',
                                fn:async ()=>{
                                    this.statusChange('reduce')
                                }
                            })
                            this.btnType.btns.push({str: `分享同意二维码`,color: '#1976d2',
                                fn:()=>{
                                   this.showAcceptFn()
                                }
                            })
                            if(this.showsubmit){
                                this.btnType.btns = [{str: `提交业务`,color: '#1976d2',
                                    fn:async ()=>{
                                        let fujianBoolean = await this.validatefile()
                                        if(!fujianBoolean){
                                            this.$message.error('附件资料未上传完成')
                                                return false
                                        }
                                        if(this.ywdy.hddy.sjywmc.indexOf('注销')<0&&this.modulesData.zjjg&&this.modulesData.zjjg.jgxx&&this.modulesData.zjjg.jgxx.cjjg){
                                            let hd  = {
                                                clfzjjgYhkhJdLianHangHao: this.modulesData.hd.clfzjjgYhkhJdLianHangHao ,
                                                clfzjjgYhkhYdLianHangHao: this.modulesData.hd.clfzjjgYhkhYdLianHangHao ,
                                                clfzjjgYhkhJdZjhm: this.modulesData.hd.clfzjjgYhkhJdZjhm ,
                                                clfzjjgYhkhYdZjhm: this.modulesData.hd.clfzjjgYhkhYdZjhm ,

                                                clfzjjgYhkhYdHm:this.modulesData.hd.clfzjjgYhkhYdHm ,
                                                clfzjjgYhkhYdYhmc:this.modulesData.hd.clfzjjgYhkhYdYhmc ,
                                                clfzjjgYhkhYdYhkh:this.modulesData.hd.clfzjjgYhkhYdYhkh ,

                                                clfzjjgYhkhJdHm:this.modulesData.hd.clfzjjgYhkhJdHm ,
                                                clfzjjgYhkhJdYhmc:this.modulesData.hd.clfzjjgYhkhJdYhmc ,
                                                clfzjjgYhkhJdYhkh:this.modulesData.hd.clfzjjgYhkhJdYhkh ,

                                                zjjgydjkrq:this.modulesData.hd.zjjgydjkrq ,

                                                zjjgcqddyjy:this.modulesData.hd.zjjgcqddyjy,
                                                zjjgcqyhkyh:this.modulesData.hd.zjjgcqyhkyh?this.modulesData.hd.zjjgcqyhkyh:'',
                                                zjjgcqyhkyhzh:this.modulesData.hd.zjjgcqyhkyhzh?this.modulesData.hd.zjjgcqyhkyhzh:'',
                                            }
                                            if(this.ywdy.hddy.sjywmc.indexOf('抵')>=0){
                                                hd.clfzjjgSfjgajk = this.modulesData.hd.clfzjjgSfjgajk
                                            }
                                            hd.agentInfo = this.modulesData.hd.agentInfo
                                            try{
                                                this.$loading.show()
                                                await this.$http.post('/clfzjjg/createZjjgByMmywbh',{ywbh:this.ywbh,hd:{...hd}})
                                            }catch(e){
                                                await this.initYw()
                                                this.$loading.hide()
                                                return false
                                            }
                                            
                                        }
                                        this.$loading.show()
                                        this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: "同意" }).then(async (res4) => {
                                            this.$loading.hide();
                                            this.$message.success("提交成功!");
                                            this.$bit.router.replace("/index");
                                        })
                                    }
                                }]
                            }
                        }
                        if(this.status=='5'&&!this.needscan){
                            if(this.showsubmit){
                                let infoStr = '提交管理部门'
                                if(this.ywdy.hddy.sjywmc.indexOf('抵')>=0&&this.versionType.indexOf('延安')<0){
                                    infoStr = '提交,并开始抵押业务'
                                }
                                this.btnType.btns.push({str: infoStr,color: '#1976d2',
                                    fn:async ()=>{
                                        this.$loading.show()
										//更新輸出
										if (this.versionType.indexOf('延安') >=0 || this.versionType.indexOf('连云港') >=0) {
											await updateWdTb(this.ywbh); 
										}
                                        if (this.versionType.indexOf('延安') >=0 ){
                                            await this.$http.post('/jgdzqz/tlbcdzqzflowid',{ywbh: this.ywbh,flowId: 'defaultFlowId'}, {bitload: false} )
                                            await this.$http.post('/jgdzqz/tldzqzxz', {ywbh: this.ywbh,}, {bitload: false})
                                        }
                                        this.$loading.show()
                                        //延安调用一下下载的接口
                                        this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: "同意" }).then(async (res4) => {
                                            await this.$loading.hide();
                                            if(this.ywdy.hddy.sjywmc.indexOf('抵')>=0){
                                                if ( window.baseConfig.versionType.indexOf( '连云港' ) >=0&&(this.ywdy.hddy.sjywmc=='存量房买卖抵(买卖)'||this.ywdy.hddy.sjywmc=='存量房转移（买卖）')){
                                                    await this.$http.post('/jgdzqz/tlbcdzqzflowid',{ywbh:this.ywbh,flowId:'defaultFlowId'})
                                                    await this.$http.post( '/jgdzqz/tldzqzxz', {ywbh: this.ywbh}, {bitload: false} )
                                                }
                                                if(this.versionType.indexOf('延安')>=0){
                                                    await this.$confirm('提交成功，请买方在房屋过户完成后继续办理抵押业务！',[{text:'知道了',onPress:async()=>{this.$bit.router.replace("/index")}}])
                                                }else{
                                                    await this.$confirm('提交成功,请买方继续完成抵押业务!',[{text:'知道了',onPress:async()=>{this.$bit.router.replace("/index")}}])
                                                }
                                                
                                            }else{
                                                await this.$message.success("提交成功!");
                                                this.$bit.router.replace("/index");
                                            }
                                        })
                                    }
                                })
                            }else{
                                // this.btnType.btns.push({str: `上一步`,color: '#1976d2',
                                //     fn:async ()=>{
                                //         this.$loading.show()
                                //         this.statusChange('reduce')
                                //     }
                                // })
                                let str = '请权利人使用APP应用扫描此二维码' 
                                if(this.versionType.indexOf('重庆')>=0){
                                    str = '请权利人使用渝快办扫描此二维码'
                                }
                                this.btnType.btns.push({str: `邀请买卖双方扫码同意`,color: '#1976d2',
                                    fn:()=>{
                                        let shareConfig={
                                            config1: `扫码确认买卖业务信息:`,
                                            config2: '有待确认的信息',
                                            config11: '业务编号:',
                                            config22: this.ywbh,
                                            config3:str
                                        }
                                        this.$bit.shareCodeFn(shareConfig, '/fwmm_xq', `ywbh=${this.ywbh}&ywxh=${this.ywxh}`,false)
                                    }
                                })
                            }
                        }
                    }
                    //开启电子签名签章
                    if(this.QianZiZhuangTai.status==1&&this.needscan){
                        this.btnType.btns.push({str: `上一步`,color: '#1976d2',
                            fn:async ()=>{
                                this.$confirm('返回上一步将删除电子签名数据,是否返回上一步',[
                                    {text:'取消',onPress:()=>{}},
                                    {text:'确定',onPress:async ()=>{
                                        this.$loading.show()
                                        await this.$http.post('/jgdzqz/deleteDzqzInfo',{ywbh:this.ywbh})
                                        if(this.ywdy.hddy.sjywmc.indexOf('注销')<0&&this.modulesData.zjjg&&this.modulesData.zjjg.zjjgywbh){
                                            await this.$http.post('/jgdzqz/deleteDzqzInfo',{ywbh:this.modulesData.zjjg.zjjgywbh})
                                        }
                                        if(this.ywdy.hddy.sjywmc.indexOf('注销')>=0&&this.modulesData.zjjg&&this.modulesData.zjjg.zjjgZxYwbh){
                                            await this.$http.post('/jgdzqz/deleteDzqzInfo',{ywbh:this.modulesData.zjjg.zjjgZxYwbh})
                                        }
                                        this.QianZiZhuangTai  = {
                                            status : 0
                                        }
                                        if(this.ywdy.hddy.sjywmc.indexOf('注销')<0){
                                            this.infoCanEdit = true
                                            this.statusChange('reduce')
                                        }else{
                                            this.btnTypeFn()
                                        }
                                    }},
                                ])
                            }
                        })
                        this.btnType.btns.push({str: `分享签名二维码`,color: '#1976d2',
                            fn:()=>{
                                this.showScanFn()
                            }
                        })
                        if(this.grInfo.dwinfo.dwlb=='有房家庭'){
                            this.btnType.btns.push({str: `前往电子签名`,color: '#1976d2',fn:()=>{
                                if(this.ywdy.hddy.sjywmc.indexOf('注销')>=0){
                                    this.$router.push({path:"/qianziiframe",query:{ywbh:this.ywbh,yjnr:'申请买卖'}})
                                }else{
                                    this.$confirm('甲乙双方同意乙方按揭贷款银行,甲方借款银行可使用上述房屋买卖合同信息',[
                                        {text:'我已知悉',backgroundColor:'#4caf50',onPress:async ()=>{
                                            this.$router.push({path:"/qianziiframe",query:{ywbh:this.ywbh,yjnr:'申请买卖'}})
                                        }},
                                        {text:'返回',backgroundColor:'#ff5252',onPress:async ()=>{}},
                                    ])
                                }
                                
                            }})
                        }
                        
                    }
                    //开启电子签名签章完成
                    if(this.QianZiZhuangTai.status==2&&this.needscan){
                        this.btnType.btns.push({str: `提交管理部门`,color: '#1976d2',
                            fn:async ()=>{
                                this.$loading.show()
                                await this.$http.post('/jgdzqz/tldzqzxz',{ywbh:this.$route.query.ywbh},{bitload:false})
                                this.$loading.show()
								//更新輸出
								if (this.versionType.indexOf('延安') >=0 || this.versionType.indexOf('连云港') >=0) {
									await updateWdTb(this.ywbh); 
								}
                                this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: "同意" }).then(async (res4) => {
                                    await this.$loading.hide();
                                    await this.$message.success("提交成功!");
                                    this.$bit.router.replace("/index");
                                })
                            }
                        })
                    
                    }
                    //人脸识别失败 的按钮判断
                    if(this.QianZiZhuangTai.status==1&&!this.sfdlr&&!this.faceStatus&&this.status=='5'){
                        this.btnType.btns = [
                            
                            {
                                str: `分享签名二维码`,color: '#1976d2',
                                fn:async ()=>{
                                    this.showScanFn()
                                }
                            },
                            {
                                str: `线下签`,color: '#1976d2',
                                fn:async ()=>{
                                    this.$confirm('使用线下签将删除电子签名数据,是否采用线下签署',[
                                        {text:'取消',onPress:()=>{}},
                                        {text:'确定',onPress:async ()=>{
                                            this.$loading.show()
                                            //添加一个发送短信的过程
                                            this.sendMessage()
                                            if(this.grInfo.dwinfo.dwlb=='有房家庭'){
                                                await this.$bit.ywConfirm(this.ywbh,{sfyd:this.sfyd,qllb:'所有权',grlb:this.grlb})
                                            }
                                            await this.$http.post('/jgdzqz/deleteDzqzInfo',{ywbh:this.ywbh})
                                            if(this.ywdy.hddy.sjywmc.indexOf('注销')<0&&this.modulesData.zjjg&&this.modulesData.zjjg.zjjgywbh){
                                                await this.$http.post('/jgdzqz/deleteDzqzInfo',{ywbh:this.modulesData.zjjg.zjjgywbh})
                                            }
                                            if(this.ywdy.hddy.sjywmc.indexOf('注销')>=0&&this.modulesData.zjjg&&this.modulesData.zjjg.zjjgZxYwbh){
                                                await this.$http.post('/jgdzqz/deleteDzqzInfo',{ywbh:this.modulesData.zjjg.zjjgZxYwbh})
                                            }
                                            this.QianZiZhuangTai  = {status : 0}
                                            this.btnTypeFn()
                                        }},
                                    ])
                                }
                            },
                        ]
                        this.btnType.btns.push({str: `上一步`,color: '#1976d2',
                            fn:async ()=>{
                                this.$confirm('返回上一步将删除电子签名数据,是否返回上一步',[
                                    {text:'取消',onPress:()=>{}},
                                    {text:'确定',onPress:async ()=>{
                                        this.$loading.show()
                                        await this.$http.post('/jgdzqz/deleteDzqzInfo',{ywbh:this.ywbh})
                                        if(this.ywdy.hddy.sjywmc.indexOf('注销')<0&&this.modulesData.zjjg&&this.modulesData.zjjg.zjjgywbh){
                                            await this.$http.post('/jgdzqz/deleteDzqzInfo',{ywbh:this.modulesData.zjjg.zjjgywbh})
                                        }
                                        if(this.ywdy.hddy.sjywmc.indexOf('注销')>=0&&this.modulesData.zjjg&&this.modulesData.zjjg.zjjgZxYwbh){
                                            await this.$http.post('/jgdzqz/deleteDzqzInfo',{ywbh:this.modulesData.zjjg.zjjgZxYwbh})
                                        }
                                        this.QianZiZhuangTai  = {
                                            status : 0
                                        }
                                        this.modulesData.hd.faceStatus = {}
                                        this.sfdlr = true
                                        this.$api.saveData(this.modulesData)
                                        if(this.ywdy.hddy.sjywmc.indexOf('注销')<0){
                                            this.infoCanEdit = true
                                            this.statusChange('reduce')
                                        }else{
                                            this.btnTypeFn()
                                        }
                                    }},
                                ])
                            }
                        })
                    }
                    //人脸识别失败 买卖双方都同意完成
                    if(this.QianZiZhuangTai.status==0&&!this.sfdlr&&!this.faceStatus&&this.status=='5'){
                        this.btnType.btns = [{
                            str: `分享同意二维码`,color: '#1976d2',
                            fn:async ()=>{
                                this.showAcceptFn()
                            }
                        }]
                        if(this.showsubmit){
                            this.btnType.btns = [{
                                str: `提交`,color: '#1976d2',
                                fn:async ()=>{
                                    let fileValidate = true
                                    this.fileList.forEach(item=>{
                                        if(item.uploadList.length<1&&item.wjmc!='电子签名'&&item.wjmc!='其它'){
                                            fileValidate = false
                                        }
                                    })
                                    if(!fileValidate){
                                        this.$message.error('请先上传电子证照')
                                        return false
                                    }
                                    this.$loading.show()
                                    this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: "同意" }).then(async (res4) => {
                                        await this.$message.success("提交成功!");
                                        this.$bit.router.replace("/index");
                                    })
                                }
                            }]
                        }
                    }
                }
                //有房家庭同意按钮
                if(this.grInfo.dwinfo.dwlb=='有房家庭' &&this.$bit.isFQRFn(this.modulesData,this.ywdy.hddy)!='是'&&this.showButtonFamily){
                    //这里是不需要电子签名签名的按钮
                    if(!this.needscan){
                        if(this.status!=5){
                            this.btnType.btns.push({ str:this.modulesData.zjr.length>0?'请填写家庭信息,无误后等待经纪填写信息':'请填写家庭信息,无误后等待卖方填写信息',color: '#FF9652',fn:()=>{}})
                        }else{
                            if(!this.loginUser){
                                this.btnType.btns.push({
                                    str: `不同意`,color: '#1976d2',backFn:'否',fn: async () =>{
                                        this.$loading.show()
                                        await this.$api.ywDisagree({ ywbh: this.ywbh, sfty: false, optType: 'clearAll' })
                                        this.statusChange('reduce')
                                    }
                                })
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
                    if(this.QianZiZhuangTai.status==0&&this.needscan){
                        //添加代理人模式
                        if(this.sfdlr&&this.status==5&&!this.loginUser){
                            this.btnType.btns.push({ str:'不同意',color: '#1976d2',fn:()=>{
                                this.$api.ywDisagree({ ywbh: this.ywbh, sfty: '不同意', optType: 'clearAll' })
                                this.statusChange('reduce')
                            }})
                            this.btnType.btns.push({ str:'同意',color: '#1976d2',fn:()=>{
                                this.$bit.ywConfirm(this.ywbh,{sfyd:this.sfyd,qllb:'所有权',grlb:this.grlb}).then( res4=>{
                                    this.$loading.hide();
                                    this.$confirm('确认成功!',[{text:'知道了',onPress:async ()=>{
                                        await this.$bit.router.replace('/list_history');
                                    }}])
                                })
                            }})
                            this.isLoad = false
                            this.$loading.hide()
                            return false
                        }
                        if(!this.sfdlr){
                            this.btnType.btns.push({ str:this.modulesData.zjr.length>0?'请等待经纪企业填写相关信息':'请等待卖方填写相关信息',color: '#808080',fn:()=>{}})
                        }
                        if(this.sfdlr&&this.status==1){
                             this.btnType.btns.push({ str:this.modulesData.zjr.length>0?'请等待经纪企业填写相关信息':'请等待卖方填写相关信息',color: '#808080',fn:()=>{}})
                        }
                    
                    }
                    if(this.QianZiZhuangTai.status==1&&this.needscan){
                        this.btnType.btns.push({str: `不同意`,color: '#1976d2',fn:()=>{
                            this.$confirm('不同意会导致其他业务参与人员的签名数据被清除',[
                                        {text:'取消',onPress:()=>{}},
                                        {text:'确定',onPress:async ()=>{
                                            this.$loading.show()
                                            await this.$http.post('/jgdzqz/deleteDzqzInfo',{ywbh:this.ywbh})
                                            if(this.ywdy.hddy.sjywmc.indexOf('注销')<0&&this.modulesData.zjjg&&this.modulesData.zjjg.zjjgywbh){
                                                await this.$http.post('/jgdzqz/deleteDzqzInfo',{ywbh:this.modulesData.zjjg.zjjgywbh})
                                            }
                                            if(this.ywdy.hddy.sjywmc.indexOf('注销')>=0&&this.modulesData.zjjg&&this.modulesData.zjjg.zjjgZxYwbh){
                                                await this.$http.post('/jgdzqz/deleteDzqzInfo',{ywbh:this.modulesData.zjjg.zjjgZxYwbh})
                                            }
                                            this.QianZiZhuangTai  = {status : 0}
                                            if(this.ywdy.hddy.sjywmc.indexOf('注销')<0){
                                                this.statusChange('reduce')
                                            }else{
                                                this.btnTypeFn()
                                            }
                                            
                                        }},
                            ])
                        }})
                        this.btnType.btns.push({str: `前往电子签名`,color: '#1976d2',fn:()=>{
                            if(this.ywdy.hddy.sjywmc.indexOf('注销')>=0){
                                    this.$router.push({path:"/qianziiframe",query:{ywbh:this.ywbh,yjnr:'申请买卖'}})
                            }else{
                                this.$confirm('甲乙双方同意乙方按揭贷款银行,甲方借款银行可使用上述房屋买卖合同信息',[
                                    {text:'我已知悉',backgroundColor:'#4caf50',onPress:async ()=>{
                                        this.$router.push({path:"/qianziiframe",query:{ywbh:this.ywbh,yjnr:'申请买卖'}})
                                    }},
                                    {text:'返回',backgroundColor:'#ff5252',onPress:async ()=>{}},
                                ])
                            }
                        }})
                    }
                    if(this.QianZiZhuangTai.status==0&&!this.faceStatus&&this.status=='5'){
                        this.btnType.btns = [
                            { str:'不同意',color: '#1976d2',fn:async ()=>{
                                this.$loading.show()
                                await this.$api.ywDisagree({ ywbh: this.ywbh, sfty: '不同意', optType: 'clearAll' })
                                this.modulesData.faceStatus = {} 
                                await this.$api.saveData(this.modulesData)
                                if(this.ywdy.hddy.sjywmc.indexOf('注销')>=0){
                                    await this.$http.post('/workflow/hdsl/smxxxg',{ywbh:this.ywbh,optType:'modify',yjnr:4})
                                }
                                this.BeginnewQianZiMMZJJG(async ()=>{
                                   this.$confirm('回退成功!',[{text:'知道了',onPress:async ()=>{
                                        await this.$bit.router.replace('/list_history');
                                    }}])
                                })
                               
                            }},
                            { str:'同意',color: '#1976d2',fn:()=>{
                                this.$loading.show();
                                this.$bit.ywConfirm(this.ywbh,{sfyd:this.sfyd,qllb:'所有权',grlb:this.grlb}).then(async res4=>{
                                    this.$loading.hide();
                                    this.$confirm('确认成功!',[{text:'知道了',onPress:async ()=>{
                                        await this.$bit.router.replace('/list_history');
                                    }}])
                                })
                            }},
                        ]
                        if(this.loginUser){
                            this.btnType.btns = [{ str:'等待业务其他参与人员同意',color: '#808080'}]
                        }
                    }
                }
            }
            //这里添加邢台存量房 房屋未完成房源发布则不允许保存数据
			if(this.ywdy.hddy.llywmc.indexOf('存量房')!=-1&&
			   !this.isHouseInfo&&
			   this.versionType.indexOf('邢台')>=0&&
			   this.ywdy.hddy.hdwzh=='首活动'&&
			   (this.modulesData.hd.ywxlxh=='18176'||this.modulesData.hd.ywxlxh=='17789')){
                   this.btnType = {tip: `请确认以上信息,如实无误!`,backFn:'否',btns:[{   str: `请先完成房源发布`,color: '#808080',}]}
			}
            this.isLoad = false
            this.$loading.hide()
		},
        //根据ywbh获取合同
		async getHtFn(callback) {
			this.htwh = [];
			this.htyl = [];
			let dqwqlb = this.ywdy.hddy.hdczqllb;
			let ydjd = '';
			if(this.$bit.isYDFn(this.modulesData,this.ywdy.hddy)=='是'){
				ydjd += '已登';
			}
			if(this.$bit.isJDFn(this.modulesData,this.ywdy.hddy)=='是'){
				ydjd += '将登';
			}
            this.$loading.show()
            let resArr = []
            let zjjght = null
            if(this.modulesData.zjjg&&this.modulesData.zjjg.zjjgywbh){
                zjjght = await this.$api.queryhtpage({ywbh: `${this.modulesData.zjjg.zjjgywbh}`,dqwqlb,ydjd,sfkbj:1})
            }
            if(this.versionType.indexOf('重庆')>=0){
                resArr = await Promise.all([
                            this.$api.queryhtpage({ywbh: `${this.ywbh}`,dqwqlb,ydjd,sfkbj:1}),
                            this.$api.queryhtpage({ywbh: `${this.ywbh}`,dqwqlb,ydjd,sfkbj:0})
                ]  )
            }else{
                resArr = await Promise.all([
                            this.$api.queryhtpage({ywbh: `${this.ywbh}`,dqwqlb,ydjd,sfkbj:1}),
                            this.$api.queryhtpage({ywbh: `${this.ywbh}`,dqwqlb,ydjd,sfkbj:0}),
                            this.$api.queryhtpage({ywbh: `${this.ywbh}`,dqwqlb,ydjd:'将登',sfkbj:1}),
                ])
            }
            console.log('queryHtpage返回数据：',resArr);
            if(resArr[0].htwh){
                this.htwh = resArr[0].htwh ? resArr[0].htwh : [];
                this.htwh.forEach(item=>{
                    if(item.mc=='询问笔录(转出方)'){
                        this.zcfhtwh = item
                    }
                })
            }   
			if(this.versionType.indexOf('延安')==-1){
				if(resArr[0].htyl){
				    this.htyl = resArr[0].htyl ? resArr[0].htyl : [];
				}
			}
            if(resArr[1].htwh){
                this.nohtwh = resArr[1].htwh ? resArr[1].htwh : [];
            }   
            if(resArr[1].htyl){
                this.nohtyl = resArr[1].htyl ? resArr[1].htyl : [];
                if(zjjght&&zjjght.htyl&&zjjght.htyl.length>0){
                    this.nohtyl = [...this.nohtyl,...zjjght.htyl]
                }
                
            }             
                         
            if(this.versionType.indexOf('延安')>=0||this.versionType.indexOf('邢台')>=0){
                this.stepCount = 6
                if(resArr[2].htwh){
                    resArr[2].htwh.forEach(item=>{
                        if(item.mc=='询问笔录(转入方)'){
                            this.zrfhtwh = item
                        }
                    })
                }   
            }
            if(this.versionType.indexOf('邢台')>=0){
                this.stepCount = 7
            }

			if (callback) {
                callback();
            }
		},
        //开始一个新的签名任务
		async BeginnewQianZiMMZJJG(callback){
            this.$loading.show()
            if(this.modulesData.zjjg&&this.modulesData.zjjg.jgxx&& this.modulesData.zjjg.jgxx.cjjg){
                let zjjg = await this.$http.post('/clfzjjg/checkZjjgByMmywbh',{ywbh:this.ywbh})
                this.$loading.show()
                await this.$api.queryhtpage({ ywbh:zjjg.zjjgYwbh})
            }
            this.$loading.show()
            await this.$api.queryhtpage({ ywbh:this.$route.query.ywbh,dqwqlb:'所有权',ydjd:'已登',sfkbj:'0'})
            this.$loading.show()
            this.qianziobj = await this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',{ywbh:this.ywbh,signusertype:1})
            await this.$http.post('/jgdzqz/tlbcdzqzflowid',{ywbh:this.ywbh,flowId:this.qianziobj.flowId})
            await this.$http.post('/jgdzqz/saveGrKey',{ywbh:this.$route.query.ywbh})
            this.QianZiZhuangTai = await this.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus',{ywbh:this.ywbh})
            this.infoCanEdit = false
			if(callback){
			    callback()
			}
		},
        changeJD(){
            this.addGrFn()
        },
        //下一步调用方法
        async saveinfo(callback){
            if(this.$refs.htwh&&this.$refs.htwh.validate&&!this.$refs.htwh.validate()&&this.status==2){
                this.formScroll('htwh')
                return false
            }
			
			if(this.versionType.indexOf('重庆')!=-1){
				if(this.$refs.htwh&&!this.$refs.htwh.checkYcxHtallje()&&this.status==2){
				    this.$message.error('请核对您填写的定金、余款付款金额，填写总金额应该等于成交总价'+this.modulesData.yd_ql.syq[0].cjjg+'元')
				    return false
				}
				if(this.$refs.htwh&&!this.$refs.htwh.checkHtallje()&&this.status==2){
				    this.$message.error('请核对您填写的定金、首付款，贷款等金额，填写总金额应该等于成交总价'+this.modulesData.yd_ql.syq[0].cjjg+'元')
				    return false
				}
				if(this.$refs.htwh&&!this.$refs.htwh.checkGJJhtje()&&this.status==2){
				    this.$message.error('请核对您填写的公积金、商业贷款金额，公积金和商业贷款金额不能超过贷款金额')
				    return false
				}
			}
			
            if(!this.$refs.zjjg_clf.validate()&&this.status==3){
                this.formScroll('zjjg_clf')
                return false
            }
            
            this.$loading.show()
            if(this.status==2){
                if(this.versionType.indexOf('延安')!=-1){
					this.save_html_Htcol();//保存html合同字段
				}else{
					this.saveHtcol();//保存合同字段
				}
                this.saveFQJGHtcol();//保存放弃资金监管信息。
            }
			if(this.status==2.1 || this.status==2.2){
			    this.save_htmlxwbl_Htcol();//保存询问笔录合同字段
			}
			if(this.status==2.1){
				this.xwblInit();
			}
            if(this.status=='3'||this.status==3){
                try{
                    this.modulesData.hd.clfzjjgYhkhJdHm  = this.modulesData.zjjg.jdzhxx.grqch
                    this.modulesData.hd.clfzjjgYhkhJdYhmc  = this.modulesData.zjjg.jdzhxx.khyh
                    this.modulesData.hd.clfzjjgYhkhJdYhkh  = this.modulesData.zjjg.jdzhxx.yhzh
                    this.modulesData.hd.clfzjjgYhkhJdZjhm  = this.modulesData.zjjg.jdzhxx.zjhm

                    this.modulesData.hd.clfzjjgYhkhYdHm = this.modulesData.zjjg.ydzhxx.grqch
                    this.modulesData.hd.clfzjjgYhkhYdYhmc = this.modulesData.zjjg.ydzhxx.khyh
                    this.modulesData.hd.clfzjjgYhkhYdYhkh = this.modulesData.zjjg.ydzhxx.yhzh
                    this.modulesData.hd.clfzjjgYhkhYdZjhm  = this.modulesData.zjjg.ydzhxx.zjhm
                }catch(e){}
               
            }
            
            this.$api.saveData(this.modulesData).then(async res=>{
                if(parseInt(this.status)<4){
					if(this.versionType.indexOf('延安')!=-1){
						await this.getHtFn(()=>{
						   this.statusChange('add')
						})
					}else{
						this.statusChange('add')
					}
                }
                if(callback){
                    callback()
                }
            })
        },
        async noValidateSave(callback){
            if(this.status==2){
                if(this.versionType.indexOf('延安')!=-1){
					this.save_html_Htcol();//保存html合同字段
				}else{
					this.saveHtcol();//保存合同字段
				}
                this.saveFQJGHtcol();//保存放弃资金监管信息。
            }
			if(this.status==2.1 || this.status==2.2){
			    this.save_htmlxwbl_Htcol();//保存询问笔录合同字段
			}
            this.statusChange('reduce')
             if(callback){
                callback()
            }
            this.$api.saveData(this.modulesData)
        },
		//保存html合同信息
		async save_html_Htcol(callback){
			try {
				if(this.$refs['htwh']){
					this.$refs['htwh'].saveHtNolog()
				}
				if(callback){
					callback()
				}
			}catch (err){
		
			}
		},
		//询问笔录信息初始化
		async xwblInit(callback){
			if(this.$refs['htwh2']){
				this.$refs['htwh2'].contractInitOnMounted()
			}
			if(callback){
				callback()
			}
		},
		//保存询问笔录信息
		async save_htmlxwbl_Htcol(callback){
			if(this.$refs['htwh1']){
				this.$refs['htwh1'].saveXWBLBtnClick(true)
			}
			if(this.$refs['htwh2']){
				this.$refs['htwh2'].saveXWBLBtnClick(true)
			}
			if(callback){
				callback()
			}
		},
       //保存合同信息
		async saveHtcol(callback){
			try {
				if(this.$refs['htwh']){
					this.$refs['htwh'].saveprintHt()
				}
                if(callback){
                    callback()
                }
			}catch (err){

			}
		},
		//预览返回
		async ylHtReturn(callback){
			try {
				if(this.$refs['htwh']){
					this.$refs['htwh'].fanhuiHt()
				}
				if(callback){
					 callback()
				}
			}catch (err){

			}
		},
		//保存放弃监管合同信息
		async saveFQJGHtcol(callback){
			try {
				if(this.$refs['zjjg_clf']){
					this.$refs['zjjg_clf'].saveFQJGHtcol()
				}
				 if(callback){
					 callback()
				 }
			}catch (err){

			}
		},
        //将登
		addGrFn(){
            let gr = {}
            this.modulesData.jd_gr.forEach(item=>{
                if(item.qllb=='所有权'&&(gr.ql_gyqk==''||gr.ql_gyqk==undefined||gr.ql_gyqk==null)){
                    gr.ql_gyqk = item.ql_gyqk
                }
            })
            this.modulesData.jd_gr.push({
                qllb: gr.qllb?gr.qllb:this.ywdy.hddy.hdczqllb,
                grlb:'受让方',
                grqch: gr.grqch?gr.grqch:'',
                zjlb: gr.zjlb?gr.zjlb:'居民身份证',
                zjhm: gr.zjhm?gr.zjhm:'',
                lxdh: gr.lxdh?gr.lxdh:'',
                hj: gr.hj?gr.hj:'',
                wxno: gr.wxno?gr.wxno:'',
                dz: gr.dz?gr.dz:'',
                mz: gr.mz?gr.mz:'',
                gj: gr.gj?gr.gj:'',
                sshy: gr.sshy?gr.sshy:'',
                fzjg: gr.fzjg?gr.fzjg:'',
                sfyx: '1',
                ql_gyqk:gr.ql_gyqk?gr.ql_gyqk:'',
            })
			
		},
        //状态为4的情况需要单独起方法
        //还需要判断是否需要电子签名签章
        StatusFourFn(){
            //先判断是否已经生成了监管子账号
            if(this.modulesData.zjjg.jgzhmc){
                if(this.needscan&&this.QianZiZhuangTai.status==0){
                    this.BeginnewQianZiMMZJJG(async ()=>{
                        await this.statusChange('add')
                        this.showScanFn()
                    })
                }
            }else{
                //再判断是否使用了资金监管 连云港无法生成监管子账号直接走不生成资金监管业务的方案
                if(this.modulesData.zjjg&&this.modulesData.zjjg.jgxx&&this.modulesData.zjjg.jgxx.cjjg&&this.needscan){
                    let str1 = '开始电子签名将生成监管子账号，生成后将不能随意更改买卖双方银行账号信息，确认继续操作吗？'
                    let str2 = '下一步将生成监管子账号,生成后将不能随意更改买卖双方银行账号信息，确认继续操作吗？'
                    if(this.versionType.indexOf('重庆')>=0){
                        str1 = '开始电子签名将生成监管记账号，生成后将不能随意更改买卖双方银行账号信息，确认继续操作吗？'
                    }
                    this.$confirm(this.needscan?str1:str2,[ 
                        {text:'取消',onPress:()=>{}},
                        {
                            text:'确定',
                            onPress: async ()=>{
                                this.$loading.show()
                                
                                //生成资金监管业务编号
                                //20220523 该接口经确认可重复调用
                                let hd  = {
                                    clfzjjgYhkhJdLianHangHao: this.modulesData.hd.clfzjjgYhkhJdLianHangHao ,
                                    clfzjjgYhkhYdLianHangHao: this.modulesData.hd.clfzjjgYhkhYdLianHangHao ,
                                    clfzjjgYhkhJdZjhm: this.modulesData.hd.clfzjjgYhkhJdZjhm ,
                                    clfzjjgYhkhYdZjhm: this.modulesData.hd.clfzjjgYhkhYdZjhm ,

                                    clfzjjgYhkhYdHm:this.modulesData.hd.clfzjjgYhkhYdHm ,
                                    clfzjjgYhkhYdYhmc:this.modulesData.hd.clfzjjgYhkhYdYhmc ,
                                    clfzjjgYhkhYdYhkh:this.modulesData.hd.clfzjjgYhkhYdYhkh ,

                                    clfzjjgYhkhJdHm:this.modulesData.hd.clfzjjgYhkhJdHm ,
                                    clfzjjgYhkhJdYhmc:this.modulesData.hd.clfzjjgYhkhJdYhmc ,
                                    clfzjjgYhkhJdYhkh:this.modulesData.hd.clfzjjgYhkhJdYhkh ,

                                    zjjgydjkrq:this.modulesData.hd.zjjgydjkrq ,

                                    zjjgcqddyjy:this.modulesData.hd.zjjgcqddyjy,
                                    zjjgcqyhkyh:this.modulesData.hd.zjjgcqyhkyh?this.modulesData.hd.zjjgcqyhkyh:'',
                                    zjjgcqyhkyhzh:this.modulesData.hd.zjjgcqyhkyhzh?this.modulesData.hd.zjjgcqyhkyhzh:'',
                                }
                                if(this.ywdy.hddy.sjywmc.indexOf('抵')>=0){
                                    hd.clfzjjgSfjgajk = this.modulesData.hd.clfzjjgSfjgajk
                                }
                                try{
                                    this.$loading.show()
                                    await this.$http.post('/clfzjjg/createZjjgByMmywbh',{ywbh:this.ywbh,hd:{...hd}})
                                }catch(e){
                                    this.$loading.hide()
                                    return false
                                }
                                
                                //生成监管子账号之后再发起签章签名任务
                                this.$loading.show()
                                await this.initYw()
                                if(!this.modulesData.zjjg.jgzzh||this.modulesData.zjjg.jgzzh==''){
                                    this.$loading.hide()
                                    return false
                                }
                                if(this.needscan){
                                    this.$loading.show()
                                    this.BeginnewQianZiMMZJJG(async ()=>{
                                        this.$loading.show()
                                        await this.statusChange('add')
                                        this.showScanFn()
                                    })
                                }
                            }
                        },
                    ])
                }else{
                    if(this.needscan){
                        this.$loading.show()
                        this.BeginnewQianZiMMZJJG(async ()=>{
                            await this.statusChange('add')
                            this.showScanFn()
                        })
                    }else{
                        this.status = 5
                        this.$loading.show()
                        this.$http.post('/workflow/hdsl/smxxxg',{ywbh:this.ywbh,optType:'modify',yjnr:parseInt(this.status)})
                        if(this.versionType.indexOf('连云港')>=0||this.versionType.indexOf('延安')>=0){
                            let shareConfig={
                                config1: `邀请买卖双方确认信息:`,
                                config2: '有待确认的信息',
                                config11: '业务编号:',
                                config22: this.ywbh,
                                config3: `请买卖双方使用app扫描此二维码`
                            }
                            this.$bit.shareCodeFn(shareConfig, '/fwmm_xq', `ywbh=${this.ywbh}&ywxh=${this.ywxh}`,false)
                        }
                    }
                    
                }
            }
        },
		exportWord(index){
			this.allurl = `${window.baseConfig.baseUrl.replace("ii/#", "ii-ui")}/export/downloadTableFile?parameter=`
			this.allurl = this.allurl + index
			this.systemJudge();
		},
		systemJudge(){
			function checkMobile() {
				var pda_user_agent_list = new Array("2.0 MMP", "240320", "AvantGo", "BlackBerry", "Blazer",
						"Cellphone", "Danger", "DoCoMo", "Elaine/3.0", "EudoraWeb", "hiptop", "IEMobile", "KYOCERA/WX310K", "LG/U990",
						"MIDP-2.0", "MMEF20", "MOT-V", "NetFront", "Newt", "Nintendo Wii", "Nitro", "Nokia",
						"Opera Mini", "Opera Mobi",
						"Palm", "Playstation Portable", "portalmmm", "Proxinet", "ProxiNet",
						"SHARP-TQ-GX10", "Small", "SonyEricsson", "Symbian OS", "SymbianOS", "TS21i-10", "UP.Browser", "UP.Link",
						"Windows CE", "WinWAP", "Android", "iPhone", "iPod", "iPad", "Windows Phone", "HTC"/*, "GTB"*/);
				var pda_app_name_list = new Array("Microsoft Pocket Internet Explorer");
				var user_agent = navigator.userAgent.toString();
				for (let i = 0; i < pda_user_agent_list.length; i++) {
					if (user_agent.indexOf(pda_user_agent_list[i]) >= 0) {
						return true;
					}
				}
				var appName = navigator.appName.toString();
				for (let i = 0; i < pda_app_name_list.length; i++) {
					if (user_agent.indexOf(pda_app_name_list[i]) >= 0) {
						return true;
					}
				}
				return false;
			}
			if (checkMobile()) {
				//移动端------
				let u = navigator.userAgent;
				let isAndroid = u.indexOf('Android') > -1 || u.indexOf('Linux') > -1; //g
				let isIOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
				if(isAndroid){
					//这个是安卓操作系统
					window.location.href = this.allurl;
				}
				if(isIOS){
				  //这个是ios操作系统
				  this.dialog_xiazai = true;//使用复制链接的方法
				}
			}else {
				//pc端------------
				window.open(this.allurl);
			}
		},
        //附件验证
        async validatefile(){
            if(this.versionType.indexOf('重庆')>=0||window.baseConfig.versionType.indexOf('连云港')>=0){
                return new Promise((resolve,reject)=>{
                    if(window.baseConfig.versionType.indexOf('连云港')>=0){
                        let  fujianvalidate = true
                        this.fileList.forEach(item=>{
                            if(item.uploadList.length<1&&(item.wjmc=='不动产权证'||item.wjmc=='户口簿'||item.wjmc=='房产分户图、宗地图')){
                                fujianvalidate = false
                            }
                        })
                        resolve(fujianvalidate)
                    }else{
                        let  fujianvalidate = true
                        this.fileList.forEach(item=>{
                            if(item.uploadList.length<1&&item.wjmc!='电子签名'&&item.wjmc!='其它'&&item.wjmc!='现场照'&&item.wjmc.indexOf('身份证')==-1){
                                fujianvalidate = false
                            }
                        })
                        resolve(fujianvalidate)
                    }
                })
            }else{
                return new Promise((resolve)=>{
                    let fileCheck = {
                        isPass:true,
                        fileName:[]
                    }
                    this.fileList.forEach(item=>{
                        if(item.sfbc&&item.sfbc==1&&item.uploadList.length<=0){
                            fileCheck.isPass = false
                            fileCheck.fileName.push(item.wjmc)
                        }
                    })
                    if(fileCheck.isPass){
                        resolve(true)
                    }else{
                        this.$loading.hide( );
                        this.$confirm( `附件未上传完成，请先上传${fileCheck.fileName.toString()}`, [ {
                            text: '知道了'
                        } ] );
                    }
                })
            }
           
        },
        //买卖业务的上下步控制
        statusChange(str){
            return new Promise((resolove)=>{
                if(str=='add'){
                    let status = parseInt(this.status)+1
                    if((this.status==2||this.status=='2')&&(this.versionType.indexOf('延安')>=0||this.versionType.indexOf('邢台')>=0)){
                        status = 2.1
                    }
                    if((this.status==2.1||this.status=='2.1')&&(this.versionType.indexOf('延安')>=0||this.versionType.indexOf('邢台')>=0)){
                           status = 2.2
                    }
                    if((this.status==2.2||this.status=='2.2')&&this.versionType.indexOf('延安')>=0){
                           status = 4
                    }
                    if((this.status==2.2||this.status=='2.2')&&this.versionType.indexOf('邢台')>=0){
                           status = 3
                    }
                    // if((this.status==2||this.status=='2')&&this.versionType.indexOf('重庆')>=0){
                    //     status = 4
                    // }
                    this.$http.post('/workflow/hdsl/smxxxg',{ywbh:this.ywbh,optType:'modify',yjnr:status}).then(res=>{
                        this.status = res.yjnr
                        resolove()
                    })
                }else{
                    let status = parseInt(this.status) - 1
                    if((this.status==4||this.status=='4')&&this.versionType.indexOf('延安')>=0){
                        status = 2.2
                    }
                     if((this.status==3||this.status=='3')&&this.versionType.indexOf('邢台')>=0){
                        status = 2.2
                    }
                    if((this.status==2.2||this.status=='2.2')&&(this.versionType.indexOf('延安')>=0||this.versionType.indexOf('邢台')>=0)){
                        status = 2.1
                    }
                    if((this.status==2.1||this.status=='2.1')&&this.versionType.indexOf('延安')>=0){
                        status = 2
                    }
                    if((this.status==2.1||this.status=='2.1')&&this.versionType.indexOf('邢台')>=0){
                        status = 2
                    }
                    // if((this.status==4||this.status=='4')&&this.versionType.indexOf('重庆')>=0){
                    //     status = 2
                    // }
                    if(this.ywdy.hddy.sjywmc.indexOf('注销')>=0){
                        status = 1
                    }
                    this.status = status
                    this.$http.post('/workflow/hdsl/smxxxg',{ywbh:this.ywbh,optType:'modify',yjnr:status}).then(res=>{
                        this.status = res.yjnr
                        resolove()
                    })
                }
                
            })
        },
        //判断是否进入页面需要弹窗
        changeZjjg(){
             //如果样式为展示状态  已经开始电子签章签名
            if(!this.isEdit&&this.ywdy.hddy.hdwzh=='首活动'&&(this.QianZiZhuangTai.status!=0||this.status==5)){
                if(this.modulesData.zjjg&&this.modulesData.zjjg.jgxx&& this.modulesData.zjjg.jgxx.cjjg){
                    this.zjjgShow = false
                }else{
                    this.zjjgShow = true
                }
            }
        },
        //签名二维码
        showScanFn(){
            let str = '请权利人使用APP应用扫描此二维码' 
            if(this.versionType.indexOf('重庆')>=0){
                str = '请权利人使用渝快办扫描此二维码'
            }
            let shareConfig={
                config1: `扫码确认买卖业务信息:`,
                config2: '有待签署的文件',
                config11: '业务编号:',
                config22: this.ywbh,
                config3:str
            }
            this.$bit.shareCodeFn(shareConfig, '/fwmm_xq', `ywbh=${this.ywbh}&ywxh=${this.ywxh}`,false)
        },
        //同意二维码
        showAcceptFn(){
            let str = '请权利人使用APP应用扫描此二维码' 
            if(this.versionType.indexOf('重庆')>=0){
                str = '请权利人使用渝快办扫描此二维码'
            }
            let shareConfig={
                config1: `扫码确认买卖业务信息:`,
                config2: '有待确认的信息',
                config11: '业务编号:',
                config22: this.ywbh,
                config3: str
            }
            this.$bit.shareCodeFn(shareConfig, '/fwmm_xq', `ywbh=${this.ywbh}&ywxh=${this.ywxh}`,false)
        },
        //获取权力是否同意状态
        AcceptStatusFn(){
            this.showsubmit = true
            this.loginUser = false
            return new Promise(reslove=>{
                this.$api.getRightHolderConfirmData({ ywbh: `${this.ywbh}` }).then(res=>{
                    this.confirmData = this.$bit.confirmDataFn(res,this.modulesData,this.ywdy.hddy);
                    res.items.forEach(gr=>{
                        if(gr.qllb=='所有权'){
                            if(gr.grqch==this.grInfo.grqch&&gr.zjhm==this.grInfo.zjhm){
                                if(gr.qlrsfty=='同意'){
                                    this.loginUser = true
                                }
                            }
                            if(gr.qlrsfty!='同意'){
                                this.showsubmit = false
                            }
                        }
                    })
                    reslove()
                })
            })
           
        },
        fileSort(){
            let qitafile = {}
            this.fileList.forEach(file=>{
                if(file.wjmc=='其它'){
                    qitafile = JSON.parse(JSON.stringify(file)) 
                }
            })
            this.fileList =this.fileList.filter(file=>{
                return file.wjmc!='其它'
            })
            if(qitafile.wjmc=='其它'){
                this.fileList.push(qitafile)
            }
            

        },
        validatePeople(){
            let requestArray = []
            this.modulesData.jd_gr.forEach(jd=>{
                if(jd.qllb == '所有权'){
                    let a = this.$http.post('/adiAllPost/dsj-ga-gmsfxxcx',{zjhm:jd.zjhm,name:jd.grqch})
                    requestArray.push(a)
                }
            })
            return Promise.all([...requestArray])
        },
        //线下签添加资金监管生成
        async CJZJJG(callback){
            let zjjg = await this.$http.post('/clfzjjg/checkZjjgByMmywbh',{ywbh:this.ywbh},{ bitload: false })
            if(zjjg.zjjgYwbh&&zjjg.zjjgXnzzh){
                callback()
                return false
            }
            if(this.modulesData.zjjg&&this.modulesData.zjjg.jgxx&&this.modulesData.zjjg.jgxx.cjjg&&this.needscan){
                this.$confirm('开始线下签将生成监管记账号，生成后将不能随意更改买卖双方银行账号信息，确认继续操作吗？',[
                    {text:'取消',onPress:()=>{}},
                    {
                            text:'确定',
                            onPress: async ()=>{
                                this.$loading.show()
                                //生成资金监管业务编号
                                //20220523 该接口经确认可重复调用
                                let hd  = {
                                    clfzjjgYhkhJdLianHangHao: this.modulesData.hd.clfzjjgYhkhJdLianHangHao ,
                                    clfzjjgYhkhYdLianHangHao: this.modulesData.hd.clfzjjgYhkhYdLianHangHao ,
                                    clfzjjgYhkhJdZjhm: this.modulesData.hd.clfzjjgYhkhJdZjhm ,
                                    clfzjjgYhkhYdZjhm: this.modulesData.hd.clfzjjgYhkhYdZjhm ,

                                    clfzjjgYhkhYdHm:this.modulesData.hd.clfzjjgYhkhYdHm ,
                                    clfzjjgYhkhYdYhmc:this.modulesData.hd.clfzjjgYhkhYdYhmc ,
                                    clfzjjgYhkhYdYhkh:this.modulesData.hd.clfzjjgYhkhYdYhkh ,

                                    clfzjjgYhkhJdHm:this.modulesData.hd.clfzjjgYhkhJdHm ,
                                    clfzjjgYhkhJdYhmc:this.modulesData.hd.clfzjjgYhkhJdYhmc ,
                                    clfzjjgYhkhJdYhkh:this.modulesData.hd.clfzjjgYhkhJdYhkh ,

                                    zjjgydjkrq:this.modulesData.hd.zjjgydjkrq ,

                                    zjjgcqddyjy:this.modulesData.hd.zjjgcqddyjy,
                                    zjjgcqyhkyh:this.modulesData.hd.zjjgcqyhkyh?this.modulesData.hd.zjjgcqyhkyh:'',
                                    zjjgcqyhkyhzh:this.modulesData.hd.zjjgcqyhkyhzh?this.modulesData.hd.zjjgcqyhkyhzh:'',
                                }
                               
                                if(this.ywdy.hddy.sjywmc.indexOf('抵')>=0){
                                    hd.clfzjjgSfjgajk = this.modulesData.hd.clfzjjgSfjgajk
                                }
                                try{
                                    this.$loading.show()
                                    await this.$http.post('/clfzjjg/createZjjgByMmywbh',{ywbh:this.ywbh,hd:{...hd}})
                                }catch(e){
                                    await this.initYw()
                                    this.$loading.hide()
                                    return false
                                }
                                if(callback){
                                    callback()
                                }
                            }
                        },
                ])
            }
        },
        //添加开启线下签时发送短信
        sendMessage(){
            let phone = []
            this.modulesData.jd_gr.forEach(jd=>{
                if(phone.indexOf(jd.lxdh)<0){
                    phone.push(jd.lxdh)
                }
                
            })
            this.modulesData.yd_gr.forEach(yd=>{
                if(phone.indexOf(yd.lxdh)<0){
                    phone.push(yd.lxdh)
                }
            })
            this.$http.get('/send/mesg/onOffline?phones='+phone.toString())
        },
        change_jgyh(e){
            this.jgyh = e
        },
        changeYd_gr(){
            let obj = {
                YDKHTBH:this.modulesData.hd.mortgageInfo.ydkhtbh,
                DYRXM:this.modulesData.yd_gr[0].grqch,
                DYRZJHM:this.modulesData.yd_gr[0].zjhm,
                YDYQRMC:this.modulesData.hd.mortgageInfo.ydyqrmc
            }
            let jgyhdx = {}
            this.jgyh.forEach(val=>{
                if(this.modulesData.hd.mortgageInfo.ydyqrmc==val.dwqch){
                    console.log(val)
                    jgyhdx.grzjhm=val.zjhm;
                    jgyhdx.zjlb=val.zjlb;
                }
            })
            
            return new Promise(ressolve=>{
                this.$http.post('/clfzjjg/getYdyjkxx',{...obj}).then(res=>{
                    this.modulesData.hd.mortgageInfo.ydkhtbh = res.YDKHTBH
                    this.modulesData.hd.mortgageInfo.jkbj = res.JKBJ
                    this.modulesData.hd.mortgageInfo.jkqx = res.JKQX

                    this.modulesData.hd.mortgageInfo.dyzmbh = res.DYZMBH
                    this.modulesData.hd.mortgageInfo.qssj = res.QSSJ
                    this.modulesData.hd.mortgageInfo.zzsj = res.ZZSJ
                    //抵押权修改
                    for(let i=0;i<this.modulesData.yd_gr.length;i++){
                        if(this.modulesData.yd_gr[i].qllb=='抵押权'){
                            let dyq = {}
                            dyq.grqch = this.modulesData.hd.mortgageInfo.ydyqrmc
                            dyq.zjhm = jgyhdx.grzjhm
                            dyq.qllb = "抵押权"
                            dyq.js = "抵押人"
                            dyq.grlb = "抵押人"
                            dyq.zjlb = jgyhdx.zjlb
                            this.modulesData.yd_gr[i] = dyq
                        }
                    }

                    for(let i=0;i< this.modulesData.yd_ql.dyq.length;i++){
                        let item = {}
                        item.grqch =  this.modulesData.hd.mortgageInfo.ydyqrmc
                        item.zjhm =  jgyhdx.grzjhm
                        item.cjjg =  res.JKBJ
                        item.qlqsrq =  res.QSSJ
                        item.qljsrq =  res.ZZSJ
                        item.zjlb =  jgyhdx.zjlb
                        this.modulesData.yd_ql.dyq[i] = item
                    }
                    ressolve()
                })
            })
        },
        changeYd_gr_dy(){
            let syq = []
            this.modulesData.yd_gr.forEach(item=>{
                if(item.qllb=='所有权'){
                    syq.push(item)
                }
            })
            this.modulesData.yd_gr = this.modulesData.yd_gr.filter(item=>{
                return item.qllb !='抵押权'
            })
            this.modulesData.yd_ql.dyq = []
            syq.forEach(item=>{
                let dyqr = {
                    grqch : item.grqch,
                    zjhm : item.zjhm,
                    qllb : "抵押权",
                    js : "抵押人",
                    grlb : "抵押人",
                    zjlb : item.zjlb,
                }
                this.modulesData.yd_gr.push(dyqr)
                let dyq = {
                    grqch : item.grqch,
                    zjhm : item.zjhm,
                    zjlb : item.zjlb,
                }
                this.modulesData.yd_ql.dyq.push(dyq)
            })
           
          
        },

        formScroll(form){
            let obj =  this.$refs[form].srcollInput()
            let srcollTop = this.$refs.pagescroll.scrollTop
            if((srcollTop + top)>40){
                this.$refs.pagescroll.scrollTop = srcollTop + obj.top -100
            }else{
                this.$refs.pagescroll.scrollTop = srcollTop + obj.top
            }
            this.$message.error(`请将${obj.text.toString()}填写正确`)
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
   
    height: 100%;
}
.page-content{
    box-sizing: border-box;
    padding: 10px;
    height: calc(100% - 120px);
    overflow-y: scroll;
    overflow-x: hidden;
}
.page-content-two{
    box-sizing: border-box;
    padding: 0px;
    height: calc(100% - 100px);
    overflow-y: scroll;
    overflow-x: hidden;
}
::v-deep .v-window-item{
    height: 100%;
}
</style>

