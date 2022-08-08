<template>
    <div class="page" v-if='!isLoad'>
        <div class='page-content'>
            <div class="bit-title" >
                <div class="bit-title">
                    <bit-title title="复核信息"></bit-title>
                </div>
                <v-form ref="submitform" lazy-validation>
                <v-card outlined >
                    <v-card-text class="pa-1 pb-3 pt-1"  >
                        <v-row class="pa-0 ma-0"  >
                            <v-col class="pa-0 px-2"  cols="12" sm="12" md="6" lg="4">
                                <bit-input :disabled='!canEdit' :rules="formRules.NOEmpty" :required='true'  auto-grow label="房屋复核情况" v-model='saveObj.jd_ql.syq[0].sm'></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2"  cols="12" sm="12" md="6" lg="4">
                                <bit-input :disabled='!canEdit' :rules="formRules.NOEmpty" :required='true'  auto-grow label="产权来源" v-model='ycDataInfo.fh_cqly'></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2"  cols="12" sm="12" md="6" lg="4">
                                <bit-input :disabled='!canEdit' :rules="formRules.NOEmpty" :required='true'   auto-grow label="首次购房性质" v-model='ycDataInfo.fh_scgfxz'></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2"  cols="12" sm="12" md="6" lg="4">
                                <bit-select disabled :rules="formRules.NOEmpty" :required='true' :noDefault='true' :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"  auto-grow label="是否抵押" v-model='ycDataInfo.fh_ywdy'></bit-select>
                            </v-col>
                            <v-col class="pa-0 px-2"  cols="12" sm="12" md="6" lg="4">
                                <bit-select disabled :rules="formRules.NOEmpty" :required='true' :noDefault='true' :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"  auto-grow label="是否查封" v-model='ycDataInfo.fh_ywcf'></bit-select>
                            </v-col>
                            <v-col class="pa-0 px-2"  cols="12" sm="12" md="6" lg="4">
                                <bit-input :disabled='!canEdit' :rules="formRules.NOEmpty" :required='true'   auto-grow label="联系电话" v-model='ycDataInfo.fh_lxdh'></bit-input>
                            </v-col>
                            <v-col v-if='this.ywdy.hddy.hdmc == "办结"' class="pa-0 px-2"  cols="12" sm="12" md="6" lg="4">
                                <bit-select :disabled='!canEdit' :rules="formRules.NOEmpty" :required='true' :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"   auto-grow label="经济适用房是否超标" v-model='ycDataInfo.fh_sfcb'></bit-select>
                            </v-col>
                        </v-row>
                    </v-card-text>
                </v-card>
                </v-form>
            </div>
            <div class="bit-title" >
                <div class="bit-title">
                    <bit-title title="不动产信息"></bit-title>
                </div>
                <v-card outlined >
                    <v-card-text class="pa-1 pb-3 pt-1"  >
                        <v-row class="pa-0 ma-0"  >
                            <v-col class="pa-0 px-2" @click='showHouse=true' cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled auto-grow label="坐落" append-icon="mdi-magnify" v-model='ycDataInfo.fh_zl'></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled auto-grow label="建筑面积" v-model='ycDataInfo.fh_mj'></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled auto-grow label="规划用途" v-model='ycDataInfo.fh_ghyt'></bit-input>
                            </v-col>
                        </v-row>
                    </v-card-text>
                </v-card>
            </div>
            <div class="bit-title" >
                <div class="bit-title">
                    <bit-title title="房主信息"></bit-title>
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
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow label="电话号码" v-model='item.lxdh'></bit-input>
                                </v-col> -->
                            </v-row>
                        </template>
                    </v-card-text>
                </v-card>
            </div>
			<div v-if="saveObj.hd.hdwzh=='尾活动'&&saveObj.hd.zt==1&&versionType.indexOf('邢台')!=-1">
			    <div class="bit-title">
			        <bit-title title="房源核验二维码"></bit-title>
			    </div>
			    <div  ref ='qrCodeUrl' class='id-box'>
			        <!-- <img :src='shareUrl'> -->
                    <div id="qrCode" ref="qrCodeDiv"></div>
			    </div>
			</div>
            <up-load :ywbh="ywbh" :sfzupload='false'  :uploadAble="canEdit" :zjlbData="fileList"></up-load>
            
            
            
        </div>
        <btn ref="btn" :btnType="btnType"></btn>
        <house_dialog  :dialog='showHouse'  :data='saveObj.jd_f.zhlist[0].hlist[0]' @cancel='showHouse=false' ></house_dialog>
    </div>
</template>

<script>
/*eslint-disable*/
import QRCode from "qrcodejs2";
import { formRules } from '@/common/validate-rules.js';
import { saveInfoFn } from './commonFn.js';
import btn from '@/components/modules/btn';
import house_dialog from './components/house_dialog.vue'
import upLoad from '@/components/uploads/zjdata';
import md5 from 'js-md5';
export default {
    name:'fwfh_xq',
    components:{
        btn,house_dialog,upLoad
    },
    async mounted(){
        
        this.$loading.show()
        //获取ywdy
		this.ywbh = this.$route.query.ywbh
		this.ywxh = this.$route.query.ywxh
		this.ywdy = await this.getYwdy()
        this.getYcInfo()
        this.getFileList()
	    await this.initYw()
        //按钮生成
        this.btnTypeFn()
		
    },
    updated(){
        this.bindQRCode();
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

           

            canEdit:false,
            userInfo:[],
            showHouse:false,
            fileList:[],
            ycDataArr:[],
            ycDataInfo:{
                fh_cqly:'',
                fh_scgfxz:'',
                fh_ywdy:'',
                fh_ywcf:'',
                fh_lxdh:'',
                fh_sfcb:'',
                fh_zl:'',
                fh_mj:'',
                fh_ghyt:'',
            },
        }
    },
    methods:{
        //获取业务定义数组
		getYwdy(){
			return this.$api.getYwdy({ ywmcxh: this.ywxh })
		},
		//根据ywbh获取输出信息
		gethtpageFn(){
			return this.$api.queryhtpage({ ywbh:this.ywbh})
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
                    reslove()
                })
            })
		},  
        //初始化业务信息
		getYcInfo(){
            this.$http.get(`v2/business/get/pre/store?ywbh=${this.ywbh}&sm=房源复核`).then(res=>{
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
        //生产按钮，以及页面样式大小生成
		btnTypeFn(){
            if (this.ywdy.hddy.hdwzh == "首活动" &&this.ywdy.hddy.xtmc == "一体化") {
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
										this.gethtpageFn();
                                        this.$loading.hide()
                                        this.$message.success('保存信息成功')
                                    })
                                }else{
                                    this.$message.error('必填信息未填写完整，或格式错误')
                                }
                            
							}
						},
                        {
							str: `提交管理部门`,
							color: '#1976d2',
							fn: async () => {
                                if(this.$refs.submitform.validate()){
                                    let fujianBoolean = await this.validatefile()
                                    if(!fujianBoolean){
                                        this.$message.error('附件未上传完成')
                                        return false
                                    }
                                    this.$loading.show()
                                    saveInfoFn(this.saveObj,this.ycDataInfo,this.ycDataArr,()=>{
										this.gethtpageFn();
                                        this.$loading.show()
                                        this.$api.submitData({ywbh: this.$route.query.ywbh,yijian: '同意',ywxh: this.ywxh}).then(res=>{
                                            this.$message.success('房源复核提交成功')
                                            this.$router.push({path:"/index"})
                                        })
                                    })
                                }else{
                                    this.$message.error('必填信息未填写完整，或格式错误')
                                }
                            
							}
						},
					
					]
			    }
            }else{
                this.canEdit = false
            }
            if(this.saveObj.hd.hdwzh=='尾活动'&&this.saveObj.hd.zt==1&&this.versionType.indexOf('邢台')!=-1){
                // this.initerweima()
            }
            this.isLoad = false;
		    this.$loading.hide()
			
		},
        bindQRCode(){
            //承载页
            let pdfUrl=`${window.baseConfig.baseUrl}/export/file/download?isup=1&wjxh=78&id=800&ywbh=${this.ywbh}`
			let handUrl=pdfUrl.replace("http://","").replace(/\//g, '#');
			let md5jm = md5(this.$route.query.ywbh+"bitservice2018");
			let QRcontent = handUrl+'|'+md5jm+'&'
			let shareContent = window.baseConfig.baseUrl + `/common/QRCode?content=${QRcontent}`;	
            this.$refs.qrCodeDiv.innerHTML = "";
            new QRCode(this.$refs.qrCodeDiv, {
                text: encodeURIComponent(shareContent),
                width: 200,
                height: 200,
                colorDark: "#333333", //二维码颜色
                colorLight: "#ffffff", //二维码背景色
                correctLevel: QRCode.CorrectLevel.L, //容错率，L/M/H
            });
        },
		//生成二维码的方法
		initerweima(){
			let pdfUrl=`${window.baseConfig.baseUrl}/export/file/download?isup=1&wjxh=78&id=800&ywbh=${this.ywbh}`
			let handUrl=pdfUrl.replace("http://","").replace(/\//g, '#');
			let md5jm = md5(this.$route.query.ywbh+"bitservice2018");
			let QRcontent = encodeURIComponent(handUrl+'|'+md5jm+'&');
			this.shareUrl = window.baseConfig.baseUrl + `/common/QRCode?content=${QRcontent}`;			
		},
        getFileList(){
            this.$api.getZjList({ ywbh: this.$route.query.ywbh }).then(res=>{
                this.fileList = res.total
            })
        },
        //保存预存数据且保存业务数据
        async savedataInfo(callback){
			
            this.ycDataArr.forEach(obj=>{
                for(let key in this.ycDataInfo){
                    if(obj.name==key){
                        obj.data = this.ycDataInfo[key]
                    }
                }
            })
            //缓存数据保存
            await this.$http.post('/v2/business/save/pre/store',[...this.ycDataArr])
            this.$loading.show()
            await this.$api.saveData(this.saveObj)
            if(callback){
                callback()
            }
        },
        async validatefile(){
            return new Promise((resolve,reject)=>{
                let  fujianvalidate = true
                     this.fileList.forEach(item=>{
                        if(item.uploadList.length<1&&item.wjmc!='电子签名'&&item.wjmc!='其它'&&item.wjmc!='身份证'){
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
    height: calc(100% - 60px);
    padding-bottom: 60px;
    overflow-y: scroll;
}
</style>>

