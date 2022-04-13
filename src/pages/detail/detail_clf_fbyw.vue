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
												<bit-input disabled auto-grow label="角色" v-model='jsstring'></bit-input>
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

                            <div v-if='iszjr' class="bit-title">
										<bit-title title="经纪企业信息"></bit-title>
							</div>
							<div v-if='iszjr' class="modules-content">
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

                            <div  v-if='iszjr' class="bit-title">
										<bit-title title="经纪人信息"></bit-title>
							</div>
							<div v-if='iszjr' class="modules-content">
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
					<span>房屋信息</span>
				</v-tab>
                <v-tab-item :eager='showTabItem' value="tab_fang" key="tab_fang">
                    <div class="bit-title">
                        <bit-title title="房屋信息"></bit-title>
                    </div>
                    <div class="modules-content">
                        <v-form ref='form_fb' lazy-validation>
                        <v-card outlined>
                            <v-card-text class="pa-1 pb-3 pt-1">
                                <v-row class="pa-0 ma-0">
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  v-model="data.jd_f.zhlist[0].hlist[0].hxjg"  label="户型结构" disabled></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  v-model="data.jd_f.zhlist[0].hlist[0].chx"  label="房屋朝向" :rules="formRules.NOEmpty" :disabled='!canEdit'></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  v-model="data.jd_f.zhlist[0].hlist[0].zxsp" label="装修情况" :rules="formRules.NOEmpty" :disabled='!canEdit'></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select auto-grow  v-model="data.jd_f.zhlist[0].sfydt" :rules="formRules.NOEmpty"  :items="$selectList.boolean" :noDefault='true'  item-text="dickey"  item-value="dicvalue"  label="配备电梯" :disabled='!canEdit'></bit-select></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow v-model='ycDataInfo.fb_cqnx'  label="产权年限" disabled></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  v-model="data.jd_f.zhlist[0].hlist[0].fh" label="楼栋门牌" disabled></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  v-model="data.jd_f.djzqxh "   label="所在区域" disabled></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  v-model="data.jd_f.zhlist[0].hlist[0].qsc"    label="所在楼层" disabled></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  v-model="data.jd_f.zhlist[0].jqrq"    label="建筑年代" disabled></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  v-model="data.jd_f.zhlist[0].hlist[0].bkslb" :rules="formRules.NOEmpty"    label="房屋状态" :disabled='!canEdit'></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  v-model='ycDataInfo.fb_thbi'    label="梯户比例" :rules="formRules.NOEmpty" :disabled='!canEdit'></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow  v-model='ycDataInfo.fb_scjy'     label="上次交易" disabled></bit-input></v-col>
                                </v-row>
                            </v-card-text>
                        </v-card>
                        </v-form>
                    </div>
                   
                </v-tab-item>
                
                <template>
				<v-tab v-if="data.hd.hdwzh=='尾活动'&&data.hd.zt==1&&data.zjr.length>0" href="#tab_fj_1" key="tab_fj_1" title="附件">
					<span>房源核验码</span>
				</v-tab>
				<v-tab-item value="tab_fj_1" key="tab_fj_1">
						<div class="bit-title">
								<bit-title title="房源核验二维码(微信)"></bit-title>
						</div>
						<div  ref ='qrCodeUrl' class='id-box'>
						    <img :src='shareUrl'>
						</div>
						<div class="bit-title">
								<bit-title title="房源核验码"></bit-title>
						</div>
						<div style='margin-left:20px'>FYHY{{ywbh}}</div>
				  <!-- <up-load notitle :ywbh="this.$route.query.ywbh" :zjlbData="zjlbData" :ywxlxh="18701" ></up-load> -->
				</v-tab-item>
			</template>

                <v-tab href="#tab_fujian"  key="tab_fujian" title="附件">
					<span>附件</span>
				</v-tab>
                <v-tab-item v-if='data.zjr.length>0' :eager='showTabItem' value="tab_fujian" key="tab_fujian">
                   
                <div v-if="zjlbData.length<=0" class="modules-content" >
                    <div style='padding-top:10px'><v-btn @click='fujianshowbox=true'>文件拖曳预览</v-btn></div>
                    <up-load  :ywbh="ywbh" :uploadAble="ywdy.hddy.hdwzh == '首活动'" :zjlbData="zjlbData"></up-load>
                </div>
        
                </v-tab-item>

            </v-tabs>

        </div>
        
        <btn ref="btn" v-if="ywdy.hddy.hdwzh=='首活动'" :btnType="btnType"></btn>

        <xuanfukuang :showbox='fujianshowbox' @cancelShowfujian='fujianshowbox=false'  :imgArr='zjlbData'></xuanfukuang>
       
    </div>
</template>

<script>
import { nameExit } from '@/pages/apply/name';
import btn from '@/components/modules/btn';

import { formRules } from "@/common/validate-rules.js";
import upLoad from '@/components/uploads/zjdata';
import xuanfukuang from '@/components/XuanFuKuang/index.vue';

export default {
    components: { btn,upLoad,xuanfukuang },
    name:'detail_clf_fayw',
    async mounted(){
        this.ywbh = this.$route.query.ywbh
        this.ywxh = this.$route.query.ywxh
      
        this.$loading.show()
        this.getYwdy()
        this.getfujian()
        this.getConfirm()
        this.getYcInfo()
        this.$loading.show()

        this.getdata(async ()=>{
            if(this.data.zjr.length>0){
                let fareninfo = await this.$api.getDwInfo({ dwqch:this.qiye.dwqch, zjhm: this.qiye.zjhm }, { errorHandle: false })
                this.faren = fareninfo.fddbr
            }else{
                this.iszjr = false
            }
           
            this.btnTypeFn()
        })
    },
    watch:{
        tab:function(){
			if(this.tab=='tab_fj_1'){
				setTimeout(()=>{
					if(this.data.hd.hdwzh=='尾活动'&&!this.showcrod&&this.data.hd.zt==1){
						this.initerweima()
						this.showcrod =true
					}
				},100)
              
			}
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

            iszjr:true,

            shareUrl:'',
            showcrod:false,

           jsstring:"卖方",
           ycDataInfo:{
              fb_scjy:"",
              fb_thbi:"",
              fb_cqnx:"",
           },
           ycDataArr:[]
        }
    },
    methods:{
        //初始化业务信息
		getYcInfo(){
			this.$http.get(`v2/business/get/pre/store?ywbh=${this.ywbh}&sm=房源发布`).then(res=>{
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
        getdata(callback){
            this.$api.queryDetailData({ywbh:this.ywbh}).then(res=>{
                this.data = res
               
                try{
                    this.data.jd_f.zhlist[0].sfydt = this.data.jd_f.zhlist[0].sfydt + ''
                    this.qiye = this.data.zjr[0].dwxx
                }catch(e){
                    this.qiye = {}
                }
                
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
            this.$http.post('/v2/business/getRightHolderConfirmData',{ ywbh: this.$route.query.ywbh},{bitload:false}).then(res=>{

            })
        },
        getfujian(){
            this.$api.getZjList({ ywbh: this.$route.query.ywbh }).then(res=>{
                this.zjlbData =  res.total
            })
        },

        
        async getYwdy(callback) {
            await this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(async (res) => {
                this.ywdy = res;
                if (this.ywdy.ywxl.length == 0) {
                    this.ywdy.ywxl.push(this.ywdy.ywdy);
                }
                if (this.ywdy.hddy.hdwzh == "首活动" &&this.ywdy.hddy.xtmc == "一体化") {
                    this.canEdit = true;
                    this.showTabItem = true
                } else {
                    this.canEdit = false;
                }
                
                if (callback) {
                    callback();
                }
            });
        },
       
       
        
         
         btnTypeFn(){
            if(this.ywdy.hddy.hdwzh == "首活动" &&this.ywdy.hddy.xtmc == "一体化"){
                this.btnType = {
                tip: `请确认以上信息,如实无误!`,
                btns:[
                    {str: `保存`,
                    color: '#FF9652',
                    fn: async () =>{
                        this.ycDataArr.forEach(obj=>{
                            for(let key in this.ycDataInfo){
                                if(obj.name==key){
                                    obj.data = this.ycDataInfo[key]
                                }
                            }
                        })
                        this.$loading.show()
                        await this.$http.post('/v2/business/save/pre/store',[...this.ycDataArr])
                        this.$loading.show()
                        this.$api.saveData(this.data).then((res) => {
                            this.$loading.show()
                            this.getYcInfo()
                            this.getdata()
                            this.$message.success('保存成功')
                        });
                    }
                    },
                    {str: `提交信息`,
                    color: '#FF9652',
                    fn: async () =>{
                        if(!this.$refs.form_fb.validate()){
                            this.tab = 'tab_fang'
                            this.$message.error('请将信息填写完整')
                            return false
                        }
                        //验证附件是否上传完毕
                        let fujianBoolean = await this.validatefile()
                        if(!fujianBoolean){
                            this.$message.error('附件未上传完成')
                            this.tab = 'tab_fujian'
                            return false
                        }
                        
                        this.ycDataArr.forEach(obj=>{
                            for(let key in this.ycDataInfo){
                                if(obj.name==key){
                                    obj.data = this.ycDataInfo[key]
                                }
                            }
                        })
                        this.$loading.show()
                        //缓存数据保存
                        await this.$http.post('/v2/business/save/pre/store',[...this.ycDataArr])
                        this.$loading.show()
                        //填写信息保存
                        await this.$api.saveData(this.data)
                        this.$loading.show()
                        this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: "同意" }).then(async (res4) => {
                            await this.$loading.hide();
                            await this.$message.success("成功!");
                            this.$bit.router.replace("/index");
                        })
                    }
                    }
                ]}
            }
            this.$loading.hide()
            this.ifShow = false

        },
        //生成二维码的方法
		initerweima(){
                let wxtext = ''
				if(window.baseConfig.versionType.indexOf('重庆')>=0){
					wxtext = 'http://fwgl.zfcxjw.cq.gov.cn:6002/ii/#/queryCqHouse?ywbh='  + this.ywbh
				}
				else if(window.baseConfig.versionType.indexOf('重庆测试')>=0){
                    wxtext = 'http://172.30.41.105/ii/#/queryCqHouse?ywbh=' +  this.ywbh
                    
				}else if(window.baseConfig.versionType.indexOf('北海')>=0){
                    wxtext = 'http://180.142.131.11:30003/ii/#/queryCqHouse?ywbh=' +  this.ywbh

				}else if(window.baseConfig.versionType.indexOf('北海测试')>=0){
                    wxtext = 'http://180.142.131.11:30003/ii/#/queryCqHouse?ywbh=' +  this.ywbh
				}
				else {
					wxtext =  'bitscan/queryCqHouse?ywbh=' +  this.ywbh
				}
				let codeUrl = encodeURIComponent(wxtext);
			    this.shareUrl = window.baseConfig.baseUrl + `/common/QRCode?content=${codeUrl}`;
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