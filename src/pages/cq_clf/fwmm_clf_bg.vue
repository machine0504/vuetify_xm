<template>
    <div class="page" v-if='!isLoad'>
        <div  :class="{'page-content-two':ywdy.hddy.hdwzh!='首活动'}" class='page-content' >
            <v-tabs
                ref="bitTabs"
                v-model="tab"
                class="bit-tabs"
                dark
                center-active
                :centered="false"
                :grow="false"
                :prev-icon="undefined"
            >
                <v-tab href="#tab_user" key="tab_user">
                    <span>参与者</span>
                </v-tab>
                <v-tab-item :eager='false' value="tab_user" key="tab_user">
                    <people_info :caneditinfo ='false' :ywdy="ywdy" :ywbh='ywbh' :datainfo="modulesData"></people_info>
                </v-tab-item>

                 <v-tab href="#tab_house" key="tab_house">
                    <span>房屋信息</span>
                </v-tab>
                <v-tab-item :eager='false' value="tab_house" key="tab_house">
                    <house_info :datainfo="modulesData"></house_info>
                </v-tab-item>

          
               <!-- <v-tab v-if="canEditInfo" :href="`#tab_htwh_`" :key="'index_htwh' ">
                    <span>买卖合同</span>
                </v-tab>
                <v-tab-item :value="`tab_htwh`" :key="'index_htwh' ">
                    <template v-if="htwh.length>0&&htwh[0].lj.indexOf('editContractCol') != -1">
                        <htcol :isComponent="true" :urlStr="htwh[0].lj" ref="htwh"></htcol>
                    </template>
                    <template v-else-if="htwh.length>0&&htwh[0].lj.indexOf('editContract') != -1">
                        <htwh :isComponent="true" :urlStr="htwh[0].lj" ></htwh>
                    </template>
                    <template v-if="false">
                        <htyl :isComponent="true" :urlStr="htwh[0].lj"></htyl>
                    </template>
                </v-tab-item> -->
				
				<!-- 合同维护 -->
				<template v-for="(ht, index) in htwh">
					<template v-if="ht.mc!='自愿放弃资管确认书'&&canEditInfo">
						<v-tab :href="`#tab_htwh_${index}`" :key="'index_htwh' + index">
							<span>{{ht.mc}}</span>
						</v-tab>
						<v-tab-item :value="`tab_htwh_${index}`" :key="'index_htwh' + index">
							<template v-if="ht.lj.indexOf('editContractCol') != -1">
								<htcol :isComponent="true" :urlStr="ht.lj" :ref="`tab_htwh_${index}`"></htcol>
							</template>
							<template v-else-if="ht.lj.indexOf('editContract') != -1">
								<htwh :isComponent="true" :urlStr="ht.lj" :ref="`tab_htwh_${index}`"></htwh>
							</template>
							<template v-else>
								<htyl :isComponent="true" :urlStr="ht.lj"></htyl>
							</template>
						</v-tab-item>
					</template>
				</template>
				
				<!-- 合同预览 -->
				<template v-for="(ht, index) in htyl">
					<template v-if="ht.mc!='自愿放弃资管确认书'&&canEditInfo">
						<v-tab :href="`#tab_htyl_${index}`" :key="'index_htyl' + index">
							<span>{{ht.mc}}</span>
						</v-tab>
						<v-tab-item :eager='true' :value="`tab_htyl_${index}`" :key="'index_htyl' + index">
							<template v-if="ht.lj.indexOf('editContractCol') != -1">
								<htcol :isComponent="true" :urlStr="ht.lj" :ref="`tab_htyl_${index}`"></htcol>
							</template>
							<template v-else-if="ht.lj.indexOf('editContract') != -1">
								<htwh :isComponent="true" :urlStr="ht.lj"></htwh>
							</template>
							<template v-else>
								<htyl :isComponent="true" :urlStr="ht.lj"></htyl>
							</template>
						</v-tab-item>
					</template>
				</template>
				
				
                <template v-for="(ht, index) in nohtwh">
                    <template v-if="ht.mc!='自愿放弃资管确认书'&&canEditInfo==false">
                        <v-tab :href="`#tab_htwh_${index}`" :key="'index_htwh' + index">
                            <span>{{ht.mc}}</span>
                        </v-tab>
                        <v-tab-item :eager='false' :value="`tab_htwh_${index}`" :key="'index_htwh' + index">
                            <template v-if="ht.lj.indexOf('editContractCol') != -1">
                                <htcol :isComponent="true" :urlStr="ht.lj" :ref="`tab_htwh_${index}`"></htcol>
                            </template>
                            <template v-else-if="ht.lj.indexOf('editContract') != -1">
                                <htwh :isComponent="true" :urlStr="ht.lj" :ref="`tab_htwh_${index}`"></htwh>
                            </template>
                            <template v-else>
                                <htyl :isComponent="true" :urlStr="ht.lj"></htyl>
                            </template>
                        </v-tab-item>
                    </template>
				</template>

                <template v-for="(ht, index) in nohtyl">
                    <template v-if="ht.mc!='自愿放弃资管确认书'&&canEditInfo==false">
                        <v-tab :href="`#tab_htylno_${index}`" :key="'index_htylno' + index">
                            <span>{{ht.mc}}</span>
                        </v-tab>
                        <v-tab-item :eager='false' :value="`tab_htylno_${index}`" :key="'index_htylno' + index">
                            <template v-if="ht.lj.indexOf('editContractCol') != -1">
                                <htcol :isComponent="true" :urlStr="ht.lj" :ref="`tab_htylno_${index}`"></htcol>
                            </template>
                            <template v-else-if="ht.lj.indexOf('editContract') != -1">
                                <htwh :isComponent="true" :urlStr="ht.lj"></htwh>
                            </template>
                            <template v-else>
                                <htyl :isComponent="true" :urlStr="ht.lj"></htyl>
                            </template>
                        </v-tab-item>
                    </template>
                </template>
                

                <!-- <v-tab href="#tab_zjjg" key="tab_zjjg">
                    <span>资金监管</span>
                </v-tab> -->
                <v-tab-item  :eager='false' value="tab_zjjg" key="tab_zjjg">
                    <zjjg_clf  ref='zjjg_clf' :datainfo="modulesData" :sscjjg='sszjjgjg' :caneditinfo ='canEditInfo' :ywdy="ywdy" :ywbh="ywbh" :htwh="htwh" :htyl="htyl"  ></zjjg_clf>
                </v-tab-item>

                 <v-tab  href="#tab_fujian" key="tab_fujian">
                    <span>附件</span>
                </v-tab>
                <v-tab-item :eager='false' value="tab_fujian" key="tab_fujian">
                    <up-load :ywbh="ywbh"  :uploadAble="ywdy.hddy.hdmc=='申请'&&upload"  :sfzupload='false' :zjlbData="fileList"></up-load>
                </v-tab-item>
            </v-tabs>
        </div>
        <btn ref="btn" v-if="ywdy.hddy.hdwzh=='首活动'" :btnType="btnType"></btn>
    </div>
</template>

<script>

import people_info from './components/people_info.vue'
import house_info from './components/house_info.vue'
import zjjg_clf from './components/zjjg_clf.vue'
import btn from '@/components/modules/btn';
import htwh from '@/pages/ctt/ht/edit-contract';
import htyl from '@/pages/pdfView/pdfView.vue';
import htcol from '@/pages/ctt/ht/edit-contractcol';
import upLoad from '@/components/uploads/zjdata';
import cq_qianzimixin from './cq_qianzimixin.js'
import {http_no_response} from '@/common/http'
export default {
    name:'fwmm_clf_bg',
    mixins: [cq_qianzimixin],
    components:{
        btn,zjjg_clf,htwh,htyl,htcol,upLoad,people_info,house_info
    },
    data(){
        return {
			versionType: window.baseConfig.versionType,
            btnType:{},
            fileList:[],
            modulesData:{},
            ywdy:{},
            ywbh:'',
            ywxh:'',

            canEditInfo:false,
            showButton:false,
            
            sfyd:'',
            grlb:'',
            
            nohtwh:null,
            nohtyl:null,
            htwh:null,
            htyl:null,

            isLoad:true,
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),

            sszjjgjg:'',
            tab:'',
            //判断人脸识别是否失败
            faceStatus:true,
            //判断是否有代理人
            sfdlr:false,
            status:1,
            statusObj:{},
            showsubmit:true,
            loginUser:false,
            upload:false,
         
        }
    },
    async mounted(){
        this.ywbh = this.$route.query.ywbh
        this.ywxh = this.$route.query.ywxh
        this.$loading.show()
        this.ywdy = await this.getYwdy()
      
        await this.AcceptStatusFn()
        await this.initYw()
        this.getFileList()

        if(this.sfdlr){
             //业务状态记录
            this.statusObj = await this.$http.post('/workflow/hdsl/smxxxg',{ywbh:this.ywbh,optType:"query"})
            if(!(this.statusObj&&this.statusObj.yjnr)){
                await this.$http.post('/workflow/hdsl/smxxxg',{ywbh:this.ywbh,optType:'add',yjnr:1})
                this.statusObj = await this.$http.post('/workflow/hdsl/smxxxg',{ywbh:this.ywbh,optType:"query"})
                this.status = this.statusObj.yjnr
            }else{
                this.status = this.statusObj.yjnr
            }
        }
        if(this.needscan){
            this.newQianZi(()=>{
                this.$loading.show()
                this.getHtFn(()=>{
                    this.btnTypeFn()
                })
               
            })
        }
    },
    provide() {
        return {
        clfthis: this
        }
    },
    methods:{
        //获取业务定义数组
		getYwdy(){
			return this.$api.getYwdy({ ywmcxh: this.ywxh })
		},
         getFileList(){
            this.$api.getZjList({ ywbh: this.$route.query.ywbh }).then(res=>{
                if(this.showsubmit){
                    this.fileList = res.total
                    this.upload = true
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
            })
        },
        //获取业务信息
		initYw(){
			return new Promise((reslove,reject)=>{
                this.$api.queryDetailData({ ywbh: this.ywbh }).then(res=>{
                    this.$api.queryDetailData({ ywbh: res.ssywbh }).then(maimai=>{
                        if(maimai.zjjg&&maimai.zjjg.jgxx&&maimai.zjjg.jgxx.cjjg){
                            this.sszjjgjg = maimai.zjjg.jgxx.cjjg
                        }
                    })
                    this.modulesData = res
                    this.modulesData.jd_gr.forEach(jd=>{
                        if(jd.qllb=='所有权'){
                            if(jd.grqch==this.grInfo.grqch&&jd.zjhm==this.grInfo.zjhm){
                                this.sfyd = '将登'
                                this.grlb = jd.grlb
                                this.showButton = true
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
                                this.showButton = true
                            }
                        }
                    })
                    if(!(this.modulesData.zjjg&&this.modulesData.zjjg.jgxx)){
                        this.modulesData.zjjg.jgxx = {}
                    }
                    if(!(this.modulesData.zjjg&&this.modulesData.zjjg.ydzhxx)){
                        this.modulesData.zjjg.ydzhxx = {}
                    }
                     if(!(this.modulesData.zjjg&&this.modulesData.zjjg.jdzhxx)){
                        this.modulesData.zjjg.jdzhxx = {}
                    }

                    //判断人脸识别是否失败
                    if(this.modulesData.hd&&this.modulesData.hd.faceStatus){
                        for(let key in this.modulesData.hd.faceStatus){
                            if(!this.modulesData.hd.faceStatus[key]){
                                this.faceStatus = false
                            }
                        }
                    }
                    //判断是否有代理人
                    this.modulesData.zjr.forEach(item=>{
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
                        if(item.grqch==this.grInfo.grqch&&item.zjhm==this.grInfo.zjhm){
                            if(item.zjrlb=='将登代理人'){
                                this.sfyd = '将登'
                                this.grlb = '受让方'
                            }
                            if(item.zjrlb=='已登代理人'){
                                this.sfyd = '已登'
                                this.grlb = '出让方'
                            }
                        }
                    })
                    
                    
                    reslove()
                })
            })
		},
        async getHtFn(callback) {
			this.htwh = [];
			this.htyl = [];
            this.nohtwh = []
            this.nohtyl = []
            this.$loading.show()
            let resArr = await Promise.all([this.$api.queryhtpage({ywbh: `${this.ywbh}`,dqwqlb:'所有权',ydjd:this.ydjd,sfkbj:1}),
                               this.$api.queryhtpage({ywbh: `${this.ywbh}`,qwqlb:'所有权',ydjd:this.ydjd,sfkbj:0})])
            if(resArr[0].htwh){
                this.htwh = resArr[0].htwh ? resArr[0].htwh : [];
            }   
            if(resArr[0].htyl){
                this.htyl = resArr[0].htyl ? resArr[0].htyl : [];
            }
            if(resArr[1].htwh){
                this.nohtwh = resArr[1].htwh ? resArr[1].htwh : [];
            }   
            if(resArr[1].htyl){
                this.nohtyl = resArr[1].htyl ? resArr[1].htyl : [];
            }    
			if (callback) {
                callback();
            }
		},
        //获取权力是否同意状态
        AcceptStatusFn(){
            this.showsubmit = true
            this.loginUser = false
            return new Promise(reslove=>{
                this.$api.getRightHolderConfirmData({ ywbh: `${this.ywbh}` }).then(res=>{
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
        btnTypeFn(){
            this.isLoad = true
            this.btnType = {backFn:'否',btns:[]}
            if(this.$bit.isFQRFn(this.modulesData,this.ywdy.hddy)=='是'&&this.QianZiZhuangTai.status==0&&this.ywdy.hddy.hdwzh=='首活动'&&this.modulesData.hd.hdwzh=='首活动'){
                this.canEditInfo = true
            }else{
                this.canEditInfo = false
            }
            if(this.ywdy.hddy.hdwzh=='首活动'&&this.modulesData.hd.hdwzh=='首活动'){
                if(this.needscan){
                    if(this.$bit.isFQRFn(this.modulesData,this.ywdy.hddy)=='是'){
                        if(this.QianZiZhuangTai.status==1){
                            this.btnType.btns.push({str: `上一步`,color: '#1976d2',fn:()=>{
                                    this.$confirm('回到上一步会导致其他业务参与人员的签名数据被清除',[
                                                {text:'取消',onPress:()=>{}},
                                                {text:'确定',onPress:async ()=>{
                                                    this.$loading.show()
                                                    await this.$http.post('/jgdzqz/deleteDzqzInfo',{ywbh:this.ywbh})
                                                    this.QianZiZhuangTai.status==0
                                                    this.qzIsBegin = {}
                                                    this.btnTypeFn()
                                                    this.$loading.hide()
                                                }},
                                    ])
                                }})
                            this.btnType.btns.push({str: `分享签名二维码`,color: '#1976d2',
                                fn:()=>{
                                    let str = '请您确认签名信息是否无误' 
                                    if(this.versionType.indexOf('重庆')>=0){
                                        str = '请权利人使用渝快办扫描此二维码'
                                    }
                                    let shareConfig={
                                        config1: `扫码确认买卖业务信息:`,
                                        config2: '有待签署的文件',
                                        config11: '业务编号:',
                                        config22: this.ywbh,
                                        config3: str
                                    }
                                    this.$bit.shareCodeFn(shareConfig, '/fwmm_clf_bg', `ywbh=${this.ywbh}&ywxh=${this.ywxh}`,false)
                                }
                            })

                            
                            if(this.grInfo.dwinfo.dwlb=='有房家庭'){
                               this.btnType.btns.push({str: `前往电子签名`,color: '#1976d2',fn:()=>{
                                    this.$router.push({path:"/qianziiframe",query:{ywbh:this.ywbh,yjnr:'申请变更'}})
                                }})
                            }
                           
                        }
                        if(this.QianZiZhuangTai.status==0){
                            this.btnType.btns.push({str: `保存`,color: '#1976d2',fn:()=>{
								if(this.$refs['tab_htwh_0'][0]&&this.$refs['tab_htwh_0'][0].validate&&!this.$refs['tab_htwh_0'][0].validate()){
								    this.$message.error('请将合同填写完整')
								    return false
								}
								//增加合同价格检验
								if(this.versionType.indexOf('重庆')!=-1){
									if(this.$refs['tab_htwh_0'][0]&&!this.$refs['tab_htwh_0'][0].checkYcxHtallje()){
									    this.$message.error('请核对您填写的定金、余款付款金额，填写总金额应该等于成交总价'+this.modulesData.yd_ql.syq[0].cjjg+'元')
									    return false
									}
									if(this.$refs['tab_htwh_0'][0]&&!this.$refs['tab_htwh_0'][0].checkHtallje()){
									    this.$message.error('请核对您填写的定金、首付款，贷款等金额，填写总金额不能超过成交总价'+this.modulesData.yd_ql.syq[0].cjjg+'元')
									    return false
									}
									if(this.$refs['tab_htwh_0'][0]&&!this.$refs['tab_htwh_0'][0].checkGJJhtje()){
									    this.$message.error('请核对您填写的公积金、商业贷款金额，公积金和商业贷款金额不能超过贷款金额')
									    return false
									}
								}
                               this.$loading.show()
                               this.saveHtcol();
                               this.$api.saveData(this.modulesData).then(res=>{
                                this.$message.success('保存成功')
                               })
							   this.ywPdfPushTrigger();
                               this.$loading.hide()
                            }})
                            this.btnType.btns.push({str: `开始电子签名`,color: '#1976d2',fn:async ()=>{
                                try{
                                    if(this.$refs['tab_htwh_0']&&this.$refs['tab_htwh_0'][0]&&this.$refs['tab_htwh_0'][0].validate&&!this.$refs['tab_htwh_0'][0].validate()){
                                        this.$message.error('请将合同填写完整')
                                        return false
                                    }
                                }catch(e){
                                    this.$message.error('请将合同填写完整')
                                    return false
                                }
                               
                                //增加合同价格检验
                                if(this.versionType.indexOf('重庆')!=-1){
                                    try{
                                        if(this.$refs['tab_htwh_0'][0]&&!this.$refs['tab_htwh_0'][0].checkYcxHtallje()){
                                            this.$message.error('请核对您填写的定金、余款付款金额，填写总金额应该等于成交总价'+this.modulesData.yd_ql.syq[0].cjjg+'元')
                                            return false
                                        }
                                        if(this.$refs['tab_htwh_0'][0]&&!this.$refs['tab_htwh_0'][0].checkHtallje()){
                                            this.$message.error('请核对您填写的定金、首付款，贷款等金额，填写总金额不能超过成交总价'+this.modulesData.yd_ql.syq[0].cjjg+'元')
                                            return false
                                        }
                                        if(this.$refs['tab_htwh_0'][0]&&!this.$refs['tab_htwh_0'][0].checkGJJhtje()){
                                            this.$message.error('请核对您填写的公积金、商业贷款金额，公积金和商业贷款金额不能超过贷款金额')
                                            return false
                                        }
                                    }catch(e){
                                        this.$message.error('请将合同填写完整')
                                        return false
                                    }
									
                                }
                                //添加校验 是否在卖方名下 2022 07 29
                                let obj = { ywbh:this.ywbh,
                                            validateSeller:{
                                                grqch:this.modulesData.yd_gr[0].grqch,
                                                zjhm:this.modulesData.yd_gr[0].zjhm,
                                                hdjdydm:this.modulesData.yd_f.zhlist[0].hlist[0].hdjdydm},
                                            validateBuyer:null
                                            }
                                let mfmx = await this.$http.post('/validate/validate/house/change',obj)
                                if(!mfmx.isPass){
                                    this.$message.error(mfmx.mesg)
                                    return false
                                }
                                this.$loading.show()
                                await this.saveHtcol()
                                await this.$api.saveData(this.modulesData)
                                await this.ywPdfPushTrigger();
                                this.BeginnewQianZi(()=>{
                                    this.btnTypeFn()
                                })
                            }})
                            //  this.btnType.btns.push({str: `提交`,color: '#1976d2',fn:()=>{
                            //     this.$api.submitData({ywbh: this.$route.query.ywbh,yijian: '同意',ywxh:this.ywxh}).then(res=>{
                            //         this.$message.success('提交成功')
							// 	    this.$loading.show()
                            //         this.$router.push({path:"/index"})
                            //     })
                            // }})
                        }
                        if(this.QianZiZhuangTai.status==1&&!this.faceStatus){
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
                                                this.sendMessage()
                                                this.saveHtcol();
                                                this.$api.saveData(this.modulesData)
                                                if(this.grInfo.dwinfo.dwlb=='有房家庭'){
                                                    await this.$bit.ywConfirm(this.ywbh,{sfyd:this.sfyd,qllb:'所有权',grlb:this.grlb})
                                                }
                                                await this.$http.post('/jgdzqz/deleteDzqzInfo',{ywbh:this.ywbh})
                                                this.QianZiZhuangTai  = {status : 0}
                                                this.btnTypeFn()
                                            }},
                                        ])
                                    }
                                },
                            ]
                        }
                        if(this.QianZiZhuangTai.status==0&&!this.faceStatus){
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
                                                console.log(item)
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
                        if(this.sfdlr){
                            if(this.status==1){
                                this.btnType.btns = [
                                    {str: `保存`,color: '#1976d2',fn:async()=>{
										if(this.$refs['tab_htwh_0'][0]&&this.$refs['tab_htwh_0'][0].validate&&!this.$refs['tab_htwh_0'][0].validate()){
										    this.$message.error('请将合同填写完整')
										    return false
										}
										//增加合同价格检验
										if(this.versionType.indexOf('重庆')!=-1){
											if(this.$refs['tab_htwh_0'][0]&&!this.$refs['tab_htwh_0'][0].checkYcxHtallje()){
											    this.$message.error('请核对您填写的定金、余款付款金额，填写总金额应该等于成交总价'+this.modulesData.yd_ql.syq[0].cjjg+'元')
											    return false
											}
											if(this.$refs['tab_htwh_0'][0]&&!this.$refs['tab_htwh_0'][0].checkHtallje()){
											    this.$message.error('请核对您填写的定金、首付款，贷款等金额，填写总金额不能超过成交总价'+this.modulesData.yd_ql.syq[0].cjjg+'元')
											    return false
											}
											if(this.$refs['tab_htwh_0'][0]&&!this.$refs['tab_htwh_0'][0].checkGJJhtje()){
											    this.$message.error('请核对您填写的公积金、商业贷款金额，公积金和商业贷款金额不能超过贷款金额')
											    return false
											}
										}
                                        this.$loading.show()
                                        this.saveHtcol();
                                        this.$api.saveData(this.modulesData)
                                        this.ywPdfPushTrigger();
                                        this.$loading.hide()
                                    }},
                                    {str: `线下签`,color: '#1976d2',fn:async ()=>{
                                       if(this.$refs['tab_htwh_0'][0]&&this.$refs['tab_htwh_0'][0].validate&&!this.$refs['tab_htwh_0'][0].validate()){
                                           this.$message.error('请将合同填写完整')
                                           return false
                                       }
                                       //增加合同价格检验
                                       if(this.versionType.indexOf('重庆')!=-1){
										    if(this.$refs['tab_htwh_0'][0]&&!this.$refs['tab_htwh_0'][0].checkYcxHtallje()){
										       this.$message.error('请核对您填写的定金、余款付款金额，填写总金额应该等于成交总价'+this.modulesData.yd_ql.syq[0].cjjg+'元')
										       return false
										    }
											if(this.$refs['tab_htwh_0'][0]&&!this.$refs['tab_htwh_0'][0].checkHtallje()){
												this.$message.error('请核对您填写的定金、首付款，贷款等金额，填写总金额不能超过成交总价'+this.modulesData.yd_ql.syq[0].cjjg+'元')
												return false
											}
											if(this.$refs['tab_htwh_0'][0]&&!this.$refs['tab_htwh_0'][0].checkGJJhtje()){
												this.$message.error('请核对您填写的公积金、商业贷款金额，公积金和商业贷款金额不能超过贷款金额')
												return false
											}
                                       }
                                        this.status= 2
                                        this.$loading.show()
                                        await this.saveHtcol()
                                        await this.$api.saveData(this.modulesData)
                                        await this.ywPdfPushTrigger();
                                        await this.$http.post('/workflow/hdsl/smxxxg',{ywbh:this.ywbh,optType:'modify',yjnr:2})
                                        this.btnTypeFn()
                                    }}
                                ]
                            }
                            if(this.status == 2){
                                this.btnType.btns = [
                                    {str: `分享同意二维码`,color: '#1976d2',
                                        fn:()=>{
                                            this.showAcceptFn()
                                        }
                                    }
                                ]
                                if(this.showsubmit){
                                    this.btnType.btns = [{str: `提交业务`,color: '#1976d2',
                                        fn:async ()=>{
                                            this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: "同意" }).then(async (res4) => {
                                                this.$loading.hide();
                                                this.$message.success("提交成功!");
                                                this.$bit.router.replace("/index");
                                            })
                                        }
                                    }]
                                }
                            }
                        }
                    }else{
                        if(this.QianZiZhuangTai.status==1){
                            this.btnType.btns.push({str: `不同意`,color: '#1976d2',fn:()=>{
                                this.$confirm('不同意会导致其他业务参与人员的签名数据被清除',[
                                            {text:'取消',onPress:()=>{}},
                                            {text:'确定',onPress:async ()=>{
                                                this.$loading.show()
                                                await this.$http.post('/jgdzqz/deleteDzqzInfo',{ywbh:this.ywbh})
                                                this.qzIsBegin = {}
                                                this.QianZiZhuangTai.status= 0
                                                this.btnTypeFn()
                                            }},
                                ])
                            }})
                            this.btnType.btns.push({str: `前往电子签名`,color: '#1976d2',fn:()=>{
                                this.$router.push({path:"/qianziiframe",query:{ywbh:this.ywbh,yjnr:'申请变更'}})
                            }})
                        }
                        if(this.QianZiZhuangTai.status==0){
                            this.btnType.btns.push({ str:this.modulesData.zjr.length>0?'请等待经纪企业填写相关信息':'请等待卖方填写相关信息',color: '#808080',fn:()=>{}})
                        }
                        if(this.QianZiZhuangTai.status==0&&!this.faceStatus){
                            this.btnType.btns = [
                                { str:'不同意',color: '#1976d2',fn:async ()=>{
                                    this.$loading.show()
                                    await this.$api.ywDisagree({ ywbh: this.ywbh, sfty: '不同意', optType: 'clearAll' })
                                    this.modulesData.faceStatus = {} 
                                    await this.$api.saveData(this.modulesData)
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
                        if(this.sfdlr){
                            if(this.status==1){
                                this.btnType.btns = { str:this.modulesData.zjr.length>0?'请等待经纪企业填写相关信息':'请等待卖方填写相关信息',color: '#808080',fn:()=>{}}
                            }
                            if(this.status==2){
                                if(!this.loginUser){
                                    this.btnType.btns=[{ str:'不同意',color: '#1976d2',fn:()=>{
                                        this.$api.ywDisagree({ ywbh: this.ywbh, sfty: '不同意', optType: 'clearAll' })
                                        this.$http.post('/workflow/hdsl/smxxxg',{ywbh:this.ywbh,optType:'modify',yjnr:1})
                                        this.status = 1 
                                        this.btnTypeFn()
                                    }},
                                    { str:'同意',color: '#1976d2',fn:()=>{
                                        this.$bit.ywConfirm(this.ywbh,{sfyd:this.sfyd,qllb:'所有权',grlb:this.grlb}).then( res4=>{
                                            this.$loading.hide();
                                            this.$confirm('确认成功!',[{text:'知道了',onPress:async ()=>{
                                                await this.$bit.router.replace('/list_history');
                                            }}])
                                        })
                                    }}]
                                }
                            }
                        }
                    }     
                }
            }
            this.isLoad = false
            this.$loading.hide()
            console.log( this.btnType)
            return false
        },
		ywPdfPushTrigger() {
			let pdfUrl =`${window.baseConfig.baseUrl}/downloadContractByYwxhAndHtlx?ywbh=${this.ywbh}&htlx=HTMB-MMHT-CLFW-ZX&mustupload=true`
			http_no_response.post(pdfUrl)
		},
		//保存合同信息
		async saveHtcol(){
			try {
				if(this.$refs['tab_htwh_0']){
					this.$refs['tab_htwh_0'][0].saveprintHt()
				}
			}catch (err){
		
			}
		} ,
        //同意二维码
        showAcceptFn(){
            let str = '请您确认签名信息是否无误' 
            if(this.versionType.indexOf('重庆')>=0){
                str = '请权利人使用渝快办扫描此二维码'
            }
            let shareConfig={
                config1: `扫码确认买卖业务信息:`,
                config2: '有待确认的信息',
                config11: '业务编号:',
                config22: this.ywbh,
                config3:str
            }
            this.$bit.shareCodeFn(shareConfig, '/fwmm_clf_bg', `ywbh=${this.ywbh}&ywxh=${this.ywxh}`,false)
        },
        //签名二维码
        showScanFn(){
            let str = '请您确认签名信息是否无误' 
            if(this.versionType.indexOf('重庆')>=0){
                str = '请权利人使用渝快办扫描此二维码'
            }
            let shareConfig={
                config1: `扫码确认买卖业务信息:`,
                config2: '有待签署的文件',
                config11: '业务编号:',
                config22: this.ywbh,
                config3: str
            }
            this.$bit.shareCodeFn(shareConfig, '/fwmm_clf_bg', `ywbh=${this.ywbh}&ywxh=${this.ywxh}`,false)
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
    },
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
::v-deep .v-window__container{
   
}
</style>