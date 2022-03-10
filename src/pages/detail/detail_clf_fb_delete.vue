<template>
    <div>
        
        <div class="page-zjjg" :class="{'page-zjjg-two':ywdy.hddy.hdwzh!='首活动'}" ref="pageZjjg" v-if="!ifShow">
             <v-tabs
                v-model="tab"
                class="bit-tabs"
                :class="{ vertical: $bit.deviceType == 'PC' }"
                dark
                center-active
                :centered="false"
                :vertical="$bit.deviceType == 'PC' ? true : false"
                :grow="$bit.deviceType == 'PC' ? false : true"
                :prev-icon="undefined"
                :next-icon="undefined"
		    >
                <v-tab href="#tab_yewu"  key="tab_yewu" title="业务">
					<span>业务</span>
				</v-tab>
                <v-tab-item :eager='showTabItem' value="tab_yewu" key="tab_yewu">
                    <div class="modules-content" style="margin-top: 20px;">
                        <v-card outlined>
                            <v-card-text class="pa-2 pb-3 pt-1">
                                <v-row class="pa-0 ma-0">
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" v-model="ywbh"></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input disabled auto-grow label="业务名称" :value="nameExit(ywdy.ywdy.hdmc)"></bit-input>
                                    </v-col>
                                </v-row>
                            </v-card-text>
                        </v-card>
                    </div>
                </v-tab-item>

                <v-tab href="#tab_danwei"  key="tab_danwei" title="单位-个人">
					<span>单位-个人</span>
				</v-tab>
                <v-tab-item :eager='showTabItem' value="tab_danwei" key="tab_danwei">
                   <div class="bit-title">
										<bit-title title="权利人信息"></bit-title>
							</div>
							<div class="modules-content" >
								<v-card outlined >
									<v-card-text class="pa-1 pb-3 pt-1"  >
										<template v-for='item in userInfo' >
										<v-row class="pa-0 ma-0" :key='item.zjhm' >
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="角色" v-model='item.grlb'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="姓名" v-model='item.grqch'></bit-input>
											</v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="身份证号码" v-model='item.zjhm'></bit-input>
											</v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="地址" v-model='item.dz'></bit-input>
											</v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="电话号码" v-model='item.lxdh'></bit-input>
											</v-col>
										</v-row>
										</template>
									</v-card-text>
								</v-card>
							</div>
                             <div class="bit-title">
										<bit-title title="经纪企业信息"></bit-title>
							</div>
							<div class="modules-content">
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="企业名称" v-model='qiye.dwqch'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
												<bit-input disabled auto-grow label="企业信用代码" v-model='qiye.zjhm'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="备案证书编号" ></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="企业地址" v-model='qiye.dz'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="企业电话号码" v-model='qiye.lxdh'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="法人代表全称"  v-model='faren.grqch'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="法人代表身份证号码" v-model='faren.zjhm'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="法人代表地址" v-model='faren.dz'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="法人代表电话号码" v-model='faren.lxdh'></bit-input>
											</v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>

                            <div class="bit-title">
										<bit-title title="经纪人信息"></bit-title>
							</div>
							<div class="modules-content">
								<v-card outlined>
									<v-card-text class="pa-1 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="经纪人全称" v-model='jingjiren.grqch'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input   disabled auto-grow label="经纪人身份证号码" v-model='jingjiren.zjhm'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="经纪人资格证书编号" ></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input  disabled auto-grow label="经纪人地址" v-model='jingjiren.dz'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input  disabled auto-grow label="经纪人电话号码" v-model='jingjiren.lxdh'></bit-input>
											</v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</div>
                </v-tab-item>

                <v-tab href="#tab_fang"  key="tab_fang" title="房屋信息">
					<span>不动产信息</span>
				</v-tab>
                <v-tab-item :eager='showTabItem' value="tab_fang" key="tab_fang">
                    <div class="bit-title">
                        <bit-title title="房屋信息"></bit-title>
                    </div>
                    <div class="modules-content">
                        <v-card outlined>
                            <v-card-text class="pa-1 pb-3 pt-1">
                                <v-row class="pa-0 ma-0">
                                   <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="不动产单元号" v-model='budongchan.hdjdydm'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow v-model='data.jd_ql.syq[0].djywzmzshm' label="不动产权证号" ></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="坐落" v-model='budongchan.zl'></bit-input>
											</v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="建筑结构" v-model='budongchan.jzjg'></bit-input>
											</v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="规划用途" v-model='budongchan.ghyt'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="房屋类型"  v-model='budongchan.fwlx'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="户型结构"  v-model='budongchan.hxjg'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="建筑面积" v-model='budongchan.jzmj'></bit-input>
											</v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="套内建筑面积" v-model='budongchan.tnjzmj'></bit-input>
											</v-col>
                                </v-row>
                            </v-card-text>
                        </v-card>
                    </div>
                   
                </v-tab-item>

               
            </v-tabs>

        </div>
        
        <btn ref="btn" v-if="ywdy.hddy.hdwzh=='首活动'" :btnType="btnType"></btn>

        
    </div>
</template>

<script>
import { nameExit } from '@/pages/apply/name';
import btn from '@/components/modules/btn';

import { formRules } from "@/common/validate-rules.js";


export default {
    components: { btn},
    name:'detail_clf_wt_delete',
    async mounted(){
        this.ywbh = this.$route.query.ywbh
        this.ywxh = this.$route.query.ywxh
        this.$loading.show()
        
        await this.getYwdy()
        this.getfujian()
        this.$loading.show()
        if(this.ywdy.hddy.hdwzh == "首活动"){
            this.newQianZi(()=>{
                this.getdata(async ()=>{
                    let yijian = await this.getConfirm()
                    this.userInfo.forEach(item=>{
                        yijian.items.forEach(itemt=>{
                            if(itemt.zjhm==item.zjhm&&item.qllb=='所有权'){
                                //有人同意就代表委托完成
                                if(itemt.qlrsfty=='同意'){
                                    this.showsubmit = true
                                }
                            }
                        })
                    })
                    let fareninfo = await this.$api.getDwInfo({ dwqch:this.qiye.dwqch, zjhm: this.qiye.zjhm }, { errorHandle: false })
                    this.faren = fareninfo.fddbr
                    this.btnTypeFn()
                })
            })
            
        }else{
            this.getdata(async ()=>{
                let yijian = await this.getConfirm()
                this.userInfo.forEach(item=>{
                    yijian.items.forEach(itemt=>{
                        if(itemt.zjhm==item.zjhm&&item.qllb=='所有权'){
                            //有人同意就代表委托完成
                            if(itemt.qlrsfty=='同意'){
                                this.showsubmit = true
                            }
                        }
                    })
                })
                let fareninfo = await this.$api.getDwInfo({ dwqch:this.qiye.dwqch, zjhm: this.qiye.zjhm }, { errorHandle: false })
                this.faren = fareninfo.fddbr
                this.btnTypeFn()
            })
        }
        
    },
    data(){
        return {
            ifShow:true,
            ywdy:{
                hddy:{}
            },

            tab:'',
            nameExit,

            ywbh:'',
            isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,

            showTabItem:false,

            canEdit:false,
            data:{},

            btnType:{},

         
            formRules,
       
            zjlbData:[],
            fujianshowbox:false,
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
           
            userInfo:[],
            qiye:{},
            jingjiren:{},
            budongchan:{},
            faren:{},

            showsubmit:false,

            qianzhangobj:{},

            qianziobj:{},

           
        }
    },
    methods:{
        getdata(callback){
            this.$api.queryDetailData({ywbh:this.ywbh}).then(res=>{
                this.data = res
                this.qiye = this.data.zjr[0].dwxx
                this.jingjiren = this.data.zjr[0]
                this.budongchan =  this.data.jd_f.zhlist[0].hlist[0]
                this.data.jd_gr.forEach(item=>{
                    if(item.qllb =='所有权'){
                        this.userInfo.push(item)
                    }
                })
                this.$loading.hide()

                if(callback){
                    callback()
                }
            })
        },
        
        getConfirm(){
            return this.$http.post('/v2/business/getRightHolderConfirmData',{ ywbh: this.$route.query.ywbh},{bitload:false})
        },

        
        //判断签章状体
		async newQianZi(callback){
            await this.$api.queryhtpage({ ywbh:this.$route.query.ywbh})
			let qianzhang =  await this.$http.post('/adiAllPost/dsj-dzyq-getSignTask',{ywbh:this.ywbh})
			let qianzhangdata = await this.$http.post('/adiAllPost/dsj-dzyq-allSealkeyStatus',{ywbh:this.ywbh})

			if(qianzhang.isExist&&qianzhangdata.type=='fail'){
				if(qianzhang.signData.isFinish){ 
				await this.$http.post('/jgdzqz/tldzqzxz',{ywbh:this.$route.query.ywbh},{bitload:false})
				await this.$http.post('/jgdzqz/update/data',{ywbh:this.$route.query.ywbh})
				}
			}
			this.qianZhangObj = await this.$http.post('/adiAllPost/dsj-dzyq-allSealkeyStatus',{ywbh:this.ywbh})
			if(this.qianZhangObj.status=='2'){
				this.qianziobj = await this.$http.post('/adiAllPost/dsj-dzyq-scqzwj',{ywbh:this.ywbh,signusertype:1})
				await this.$http.post('/jgdzqz/tlbcdzqzflowid',{ywbh:this.ywbh,flowId:this.qianziobj.flowId})
				
			}
			if(callback){
			    callback()
			}
		},

        getfujian(){
            this.$api.getZjList({ ywbh: this.$route.query.ywbh }).then(res=>{
                this.zjlbData =  res.total
            })
        },

        
         getYwdy() {
            return new Promise((reslove)=>{
                this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(async (res) => {
                    this.ywdy = res;
                    if (this.ywdy.ywxl.length == 0) {
                        this.ywdy.ywxl.push(this.ywdy.ywdy);
                    }
                    if (this.ywdy.hddy.hdwzh == "首活动" &&this.ywdy.hddy.xtmc == "一体化") {
                        this.canEdit = true;
                        
                    } else {
                        this.canEdit = false;
                    }
                    reslove()
                });
            })
             
        },
       
       
        
         
        btnTypeFn(){
            if(this.ywdy.hddy.hdwzh == "首活动" &&this.ywdy.hddy.xtmc == "一体化"){
                if(this.grInfo.dwinfo.dwlb=='经纪企业'){
                    if(this.showsubmit){
                        if(this.qianZhangObj.status=='0'){
                            this.btnType = {
                                tip: `请确认以上信息,如实无误!`,
                                btns:[
                                    {str: `提交业务给签章人员`,
                                    color: '#FF9652',
                                    fn: async () =>{
                                        await this.$api.queryhtpage({ ywbh:this.$route.query.ywbh})
										await this.$http.post('/jgdzqz/bcywsfxyqz',{ywbh:this.ywbh,ywsfxyqz:'是'})
                                        let qianzhangdata = await this.$http.post('/adiAllPost/dsj-dzyq-allSealkeyStatus',{ywbh:this.ywbh})
                                        await this.$http.post('/adiAllPost/dsj-dzyq-getSignTask',{ywbh:this.ywbh}).then(async qianzhang=>{
                                            if(qianzhangdata.type=='fail'){
                                                this.$loading.hide()
                                                this.$confirm(qianzhangdata.message, [{ text: '知道了' ,onPress:()=>{this.$router.replace('/index');}},]);
                                            }else{
                                                
                                            }   
                                        })
                                    }
                                    }
                                ]
                            }
                        }else if(this.qianZhangObj.status=='1'){
                            this.btnType = {tip: `请确认以上信息,如实无误!`,btns:[{str: `请等待签章人员签章完毕`,color: '#FF9652',fn: async () =>{}}]}
                        }else if(this.qianZhangObj.status=='2'){
                             if(!this.qianziobj.isJumpOther){
                                this.btnType = {
                                    tip: `请确认以上信息,如实无误!`,
                                    btns:[
                                        {str: `提交管理部门`,
                                        color: '#FF9652',
                                        fn: async () =>{
                                            //下载电子签章文件
                                            this.$loading.show()
                                            await this.$http.post('/jgdzqz/tldzqzxz',{ywbh:this.ywbh},{bitload:false})
                                            this.$loading.show()
                                            this.$api.submitData({
                                            ywbh: this.$route.query.ywbh,
                                            yijian: '同意',
                                            ywxh: this.$route.query.ywxh
                                            }).then(res=>{
                                                this.$message.success('撤销业务成功')
                                                this.$router.push({path:"/index",query:{ywbh:this.ywbh}})
                                            })
                                        }
                                        }
                                    ]
                                }
                            }
                            else if(!this.qianziobj.isFinish){
                                this.btnType = {
                                    tip: `请确认以上信息,如实无误!`,
                                    btns:[
                                        {str: `分享二维码给委托人`,color: '#FF9652',fn: async () =>{
                                            let shareConfig={
                                                config1: `扫码前往电子签字页面:`,
                                                config2: '有待签署的文件',
                                                config11: '业务编号:',
                                                config22: this.ywbh,
                                                config3: `请您确认签字信息是否无误`
                                                }
                                            this.$bit.shareCodeFn(shareConfig, '/qianziiframe', `ywbh=${this.ywbh}`,false)
                                        }},
                                        {str: `前往签字页面`,color: '#FF9652',fn: async () =>{
                                            this.$router.push({path:"/qianziiframe",query:{ywbh:this.ywbh}})
                                        }}
                                    ]
                                }
							}else{
                                this.btnType = {
                                    tip: `请确认以上信息,如实无误!`,
                                    btns:[
                                        {str: `提交管理部门`,
                                        color: '#FF9652',
                                        fn: async () =>{
                                            //下载电子签章文件
                                            this.$loading.show()
                                            await this.$http.post('/jgdzqz/tldzqzxz',{ywbh:this.ywbh},{bitload:false})
                                            this.$loading.show()
                                            this.$api.submitData({
                                            ywbh: this.$route.query.ywbh,
                                            yijian: '同意',
                                            ywxh: this.$route.query.ywxh
                                            }).then(res=>{
                                                this.$message.success('撤销业务成功')
                                                this.$router.push({path:"/index",query:{ywbh:this.ywbh}})
                                            })
                                        }
                                        }
                                    ]
                                }
                            }
                        }
                    }else{
                        this.btnType = {
                            btns:[
                                {
                                    str: `分享二维码给委托人审核同意`,
                                    color: '#FF9652',
                                    fn: async () => {
                                        let shareConfig={
                                                config1: `扫码前往业务注销详情页面:`,
                                                config2: '有待确认的业务',
                                                config11: '业务编号:',
                                                config22: this.ywbh,
                                                config3: `请您确认注销信息是否无误`
                                                }
                                        this.$bit.shareCodeFn(shareConfig, '/detail_clf_fb_delete', `ywbh=${this.ywbh}&ywxh=${this.$route.query.ywxh}`,false)
                                    }
                                },
                               
                            ]
                        }
                    }

                }else{
                    if(!this.showsubmit){
                        this.btnType ={
                            tip: `请确认以上信息,如实无误!`,
                            btns:[
                                {
                                    str: `同意`,
                                    color: '#FF9652',
                                    fn: async () => {
                                        this.$bit.ywConfirm(this.$route.query.ywbh,{sfyd:'将登', qllb:'所有权', grlb:'受让方'}).then(res=>{
                                            this.$message.success('授权房源委托注销成功')
                                            this.$router.push('/index')
                                        })
                                    }
                                }
                            ]
						}
                    }else{
                        if(this.qianZhangObj.status=='2'){
                            if(!this.qianziobj.isFinish){
                                this.btnType = {
                                    tip: `请确认以上信息,如实无误!`,
                                    btns:[
                                        {str: `前往签字页面`,color: '#FF9652',fn: async () =>{
                                            this.$router.push({path:"/qianziiframe",query:{ywbh:this.ywbh}})
                                        }}
                                    ]
                                }
                            }
                        }
                    }
                }
            }
            this.$loading.hide()
            this.ifShow = false

        },

        //附件验证
        async validatefile(){
            return new Promise((resolve,reject)=>{
                let  fujianvalidate = true
                     this.zjlbData.forEach(item=>{
                        if(item.uploadList.length<1&&item.wjmc!='电子签名'&&item.wjmc!='其他资料（非必传资料）'){
                            fujianvalidate = false
                        }
                    })
                resolve(fujianvalidate)
            })
        },
    }
}
</script>

<style lang="scss" scoped>
::v-deep .v-window__container{
	overflow-y: auto;
}
.page-zjjg {
	box-sizing: border-box;
	width: 100%;
	position: fixed;
    height: calc(100% - 140px);
	z-index: 4;
	top: 60px;
	left: 0;
}
.modules-content {
	width: 100%;
	margin-top: 4px;
	margin-bottom: 8px;
	position: relative;
	overflow-y: auto;
    overflow-x: hidden;
}
.add-btn {
	min-width: initial !important;
	padding: 0 !important;
	margin-right: 4px;
}
.del-btn-div {
	width: 100%;
	display: flex;
	justify-content: flex-end;
	align-items: center;
	margin-bottom: -12px;
}
.del-btn {
	position: relative;
	right: 9px;
	top: 2px;
	z-index: 1;
	min-width: initial !important;
	padding: 0 !important;
}
.select-title {
	height: 44px;
	width: 100%;
	padding-left: 13px;
	box-sizing: border-box;
	position: relative;
	.select-text {
		font-size: 17px;
		letter-spacing: 1px;
		line-height: 44px;
		text-align: left;
	}
	.select-icon {
		width: 6px;
		height: 13px;
		background-color: #ffb25a;
		position: absolute;
		top: 50%;
		left: 0px;
		transform: translate(0, -50%);
	}
}
::v-deep .v-list-item__action {
	display: none !important;
}
.add-btn-div {
  width: 100%;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  
  
}
.btn-box{
    height: 60px;
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.02);
}

.bit-required-dtyq{
    color: #ff5252 !important;
    font-weight: 700;
	label{
        padding-bottom: 4px;
    }
  
}
::v-deep.v-text-field .v-label{
    color: #ff5252 !important;
}
.page-zjjg-two{
     height: calc(100% - 60px);
}
</style>