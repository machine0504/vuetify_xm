<template>
    <div class="page" v-if='!isLoad'>
        <div class='page-content'>
            <!-- //录入转入方 -->
            <div v-show='status==1'>
                <clf_jd_xx ref='jd_xx' :datainfo="modulesData" :caneditinfo ='infoCanEdit' :ywdy="ywdy" :ywbh="ywbh"  @changge_jd='changeJD'></clf_jd_xx>
            </div>
            <!-- //录入买卖合同 -->
            <div class='page-content-box' v-show='status==2'>
                <bit-title :title="'录入买卖合同信息(当前步骤:2/总步骤:5)'">
                </bit-title>
                <template v-if="htwh.length>0&&htwh[0].lj.indexOf('editContractCol') != -1">
                    <htcol :isComponent="true" :urlStr="htwh[0].lj" ref="htwh"></htcol>
                </template>
                <template v-else-if="htwh.length>0&&htwh[0].lj.indexOf('editContract') != -1">
                    <htwh :isComponent="true" :urlStr="htwh[0].lj" ></htwh>
                </template>
                <template v-if="false">
                    <htyl :isComponent="true" :urlStr="htwh[0].lj"></htyl>
                </template>
            </div>
            <!-- //录入资金监管对应信息 -->
            <div v-show='status==3'>
                <bit-title :title="'录入资金监管信息(当前步骤:3/总步骤:5)'">
                </bit-title>
                 <zjjg_clf  ref='zjjg_clf' :data="modulesData" :canEdit ='infoCanEdit' :ywdy="ywdy" :ywbh="ywbh"  @changge_jd='changeJD'></zjjg_clf>
            </div>
            <!-- 上传附件信息 -->
            <div v-show='status==4'>
                <bit-title v-if='this.qzIsBegin&&this.qzIsBegin.isExist'  :title="'买卖双方电子签名(当前步骤:5/总步骤:5)'"></bit-title>
                <bit-title v-else :title="'上传相关资料(当前步骤:4/总步骤:5)'"></bit-title>
                <up-load :ywbh="ywbh"  :uploadAble="infoCanEdit" :zjlbData="fileList"></up-load>
            </div>
        </div>
        <div></div>
        <btn ref="btn" :btnType="btnType"></btn>
    </div>
</template>

<script>
import clf_jd_xx from './components/clf_jd_xx.vue'
import zjjg_clf from './components/zjjg_clf.vue'
import btn from '@/components/modules/btn';
import htwh from '@/pages/ctt/ht/edit-contract';
import htyl from '@/pages/pdfView/pdfView.vue';
import htcol from '@/pages/ctt/ht/edit-contractcol';
import upLoad from '@/components/uploads/zjdata';
export default {
    name:'fwmm_xq',
    components:{
        btn,clf_jd_xx,zjjg_clf,htwh,htyl,htcol,upLoad
    },
    async created(){
        this.$loading.show()
        //获取ywdy
		this.ywbh = this.$route.query.ywbh
		this.ywxh = this.$route.query.ywxh
        this.getFileList()
		this.ywdy = await this.getYwdy()
        //获取回显信息
	    await this.initYw()
        this.infoCanEdit = true
        //根据是否电子签名签章来判断流程
        if(this.needscan){
            this.newQianZi(()=>{
                this.getHtFn(()=>{
                     this.btnTypeFn()
                })
               
            })
        }else{
            this.getHtFn(()=>{
                this.btnTypeFn()
            })
        }
    },
    async mounted(){
      
        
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
           
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            status:1,
            infoCanEdit:false,

            htwh:[],
            //电子签章签字的判断
            needscan:this.$bit.isScanBegin(),
            qzIsBegin:{},
            qianziobj:{},
            fileList:[],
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
                    this.modulesData.jd_gr.forEach(jd=>{
                    if(jd.qllb=='所有权'){
                        if(jd.grqch==this.grInfo.grqch&&jd.zjhm==this.grInfo.zjhm){
                            this.sfyd = '将登'
                            this.grlb = jd.grlb
                        }
                    }
                    this.modulesData.jd_ql.syq.forEach(syq=>{
                        if(syq.grqch==jd.grqch&&syq.zjhm==jd.zjhm){
                                jd.ql_gyqk = syq.gyqk 
                                jd.ql_gyfe = syq.gyfe 
                            }
                        })
                    })
                    
                    
                    reslove()
                })
            })
		},
        //获取附件
        getFileList(){
            this.$api.getZjList({ ywbh: this.$route.query.ywbh }).then(res=>{
                this.fileList = res.total
            })
        },
        //生产按钮，以及页面样式大小生成
		btnTypeFn(){
            //当前页面状态判断
            if( this.modulesData.jd_gr.length<=0){
                this.addGrFn()
            }else{
                this.status = 2
            }
            if(this.$refs.htwh&&this.$refs.htwh.validate&&this.$refs.htwh.validate()){
                this.status = 3
            }
            if(this.$refs.zjjg_clf&&this.$refs.zjjg_clf.validate&&this.$refs.zjjg_clf.validate){
                this.status = 4
            }
            if(this.qzIsBegin.isExist){
                this.status = 4
            }
			this.btnType = {backFn:'否',btns:[]}
            if(this.ywdy.hddy.hdwzh=='首活动'&&this.modulesData.hd.hdwzh=='首活动'){
                //需要电子签名签章的流程
                if(this.grInfo.dwinfo.dwlb=='经纪企业'){
                    if(!this.qzIsBegin.isExist){
                        if(this.status==1){
                            this.btnType.btns.push({str: `下一步`,color: '#FF9652',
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
                                this.$api.saveData(this.modulesData).then(res=>{
                                    this.$message.success('保存信息成功')
                                    this.$loading.show()
                                    this.status = 2
                                    this.btnTypeFn()
                                })
                            }
                            })
                        }
                        if(this.status==2||this.status==3){
                            this.btnType.btns.push({str: `上一步`,color: '#FF9652',
                                fn:()=>{
                                    this.noValidateSave(()=>{
                                        this.status = this.status - 1
                                        this.btnTypeFn()
                                    })
                                }
                            })
                            this.btnType.btns.push({str: `下一步`,color: '#FF9652',
                                fn:()=>{
                                    
                                    this.saveinfo(()=>{
                                        this.status = this.status + 1
                                        this.btnTypeFn()
                                    })
                                }
                            })
                           
                        }
                        if(this.status==4){
                            this.btnType.btns.push({str: `上一步`,color: '#FF9652',
                                fn:()=>{
                                    this.noValidateSave(()=>{
                                        this.status = this.status - 1
                                        this.btnTypeFn()
                                    })
                                }
                            })
                            this.btnType.btns.push({str: this.needscan?'开始电子签名':'分享给买卖双方扫码同意',color: '#FF9652',
                                fn:()=>{
                                    this.saveinfo(()=>{
                                        this.BeginnewQianZi(()=>{
                                            this.newQianZi(()=>{
                                                this.btnTypeFn()
                                            })
                                        })
                                    })
                                }
                            })
                        }
                        
                    }else{
                        if(!this.qianziobj.isFinish ){
                            this.btnType.btns.push({str: `重新填写信息`,color: '#FF9652',
                                fn:()=>{
                                    
                                }
                            })
                            this.btnType.btns.push({str: `分享签字二维码`,color: '#FF9652',
                                fn:()=>{
                                    let shareConfig={
                                        config1: `扫码确认买卖业务信息:`,
                                        config2: '有待签署的文件',
                                        config11: '业务编号:',
                                        config22: this.ywbh,
                                        config3: `请您确认签字信息是否无误`
                                    }
                                    this.$bit.shareCodeFn(shareConfig, '/detail_new_zjr', `ywbh=${this.ywbh}&ywxh=${this.ywxh}`,false)
                                }
                            })
                        }
                    }
                }
            }
            this.isLoad = false;
		    this.$loading.hide()
			
		},
        //根据ywbh获取合同
		async getHtFn(callback) {
			this.htwh = [];
			this.htyl = [];
			let dqwqlb = this.ywdy.hddy.hdczqllb;
			let ydjd = '';
            let sfkbj = 1
			if(this.$bit.isYDFn(this.modulesData,this.ywdy.hddy)=='是'){
				ydjd += '已登';
			}
			if(this.$bit.isJDFn(this.modulesData,this.ywdy.hddy)=='是'){
				ydjd += '将登';
			}
			if(!this.infoCanEdit){
				sfkbj = 0
			}
			await this.$api.queryhtpage({ywbh: `${this.ywbh}`,dqwqlb,ydjd,sfkbj}).then(async res => {
					if (res.htwh) {
						this.htwh = res.htwh ? res.htwh : [];
					}
					if (res.htyl) {
						this.htyl = res.htyl ? res.htyl : [];
					}
					if (callback) {
						callback();
					}
				}).catch(async err => {
					await this.$loading.hide();
				});
		},
        //判断签字是否完成
		async newQianZi(callback){
                this.qzIsBegin =  await this.$http.post('/adiAllPost/dsj-dzyq-getSignTask',{ywbh:this.ywbh})
                if(this.qzIsBegin.isExist){
                    await this.$api.queryhtpage({ ywbh:this.$route.query.ywbh})
				    this.qianziobj = await this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',{ywbh:this.ywbh,signusertype:1})
				    await this.$http.post('/jgdzqz/tlbcdzqzflowid',{ywbh:this.ywbh,flowId:this.qianziobj.flowId})
                }
			if(callback){
			    callback()
			}
		},
        //开始一个新的签字任务
		async BeginnewQianZi(callback){
                await this.$api.queryhtpage({ ywbh:this.$route.query.ywbh})
                this.qianziobj = await this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',{ywbh:this.ywbh,signusertype:1})
                await this.$http.post('/jgdzqz/tlbcdzqzflowid',{ywbh:this.ywbh,flowId:this.qianziobj.flowId})
			if(callback){
			    callback()
			}
		},
        changeJD(){
            this.addGrFn()
        },
        saveinfo(callback){
            
            if(!this.$refs.htwh.validate()&&this.status==2){
                this.$message.error('请将合同填写完整')
                return false
            }
            
           
            if(!this.$refs.zjjg_clf.validate()&&this.status==3){
                this.$message.error('资金监管信息填写完整')
                return false
            }
            
            
            this.$loading.show()
            this.saveHtcol();//保存合同字段
            this.$api.saveData(this.modulesData).then(res=>{
                if(callback){
                    callback()
                }
            })
        },
        noValidateSave(callback){
            this.saveHtcol();//保存合同字段
            this.$api.saveData(this.modulesData).then(res=>{
                if(callback){
                    callback()
                }
            })
        },
       //保存合同信息
		async saveHtcol(callback){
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
        //将登
		addGrFn(){
            let gr = {}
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
                sfyx: '1'
            })
			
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
    height: 100%;
}
.page-content{
    height: calc(100% - 120px);
     overflow-y: scroll;
}

</style>>

