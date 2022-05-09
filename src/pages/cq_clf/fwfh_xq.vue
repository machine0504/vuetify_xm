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
                                <bit-input :disabled='!canEdit' :rules="formRules.NOEmpty"  auto-grow label="房屋复核情况" v-model='saveObj.jd_ql.syq[0].sm'></bit-input>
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
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow label="电话号码" v-model='item.lxdh'></bit-input>
                                </v-col>
                            </v-row>
                        </template>
                    </v-card-text>
                </v-card>
            </div>
            <up-load :ywbh="ywbh"  :uploadAble="canEdit" :zjlbData="fileList"></up-load>
            
            
            
        </div>
        <btn ref="btn" :btnType="btnType"></btn>
        <house_dialog  :dialog='showHouse'  :data='saveObj.jd_f.zhlist[0].hlist[0]' @cancel='showHouse=false' ></house_dialog>
    </div>
</template>

<script>
import { formRules } from '@/common/validate-rules.js';
import btn from '@/components/modules/btn';
import house_dialog from './components/house_dialog.vue'
import upLoad from '@/components/uploads/zjdata';
 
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
        this.getFileList()
	    await this.initYw()
        //按钮生成
        this.btnTypeFn()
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
        //生产按钮，以及页面样式大小生成
		btnTypeFn(){
            if (this.ywdy.hddy.hdwzh == "首活动" &&this.ywdy.hddy.xtmc == "一体化") {
                this.canEdit = true;
                this.btnType = {
					backFn:'否',
					btns:[
                        {
							str: `保存信息`,
							color: '#FF9652',
							fn: async () => {
                                if(this.$refs.submitform.validate()){
                                    //填写信息保存
                                    this.$loading.show()
                                    await this.$api.saveData(this.saveObj)
                                    this.$loading.hide()
                                    this.$message.success('保存信息成功')
                                }else{
                                    this.$message.error('必填信息未填写完整，或格式错误')
                                }
                            
							}
						},
                        {
							str: `提交管理部门`,
							color: '#FF9652',
							fn: async () => {
                                if(this.$refs.submitform.validate()){
                                    let fujianBoolean = await this.validatefile()
                                    if(!fujianBoolean){
                                        this.$message.error('附件未上传完成')
                                        return false
                                    }
                                    //填写信息保存
                                    this.$loading.show()
                                    await this.$api.saveData(this.saveObj)
                                    this.$message.success('保存信息成功')
                                    this.$api.submitData({ywbh: this.$route.query.ywbh,yijian: '同意',ywxh: this.ywxh}).then(res=>{
                                        this.$message.success('房源复核提交成功')
                                        this.$router.push({path:"/index"})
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
            
            this.isLoad = false;
		    this.$loading.hide()
			
		},
        getFileList(){
            this.$api.getZjList({ ywbh: this.$route.query.ywbh }).then(res=>{
                this.fileList = res.total
            })
        },
        async validatefile(){
            return new Promise((resolve,reject)=>{
                let  fujianvalidate = true
                     this.fileList.forEach(item=>{
                        if(item.uploadList.length<1&&item.wjmc!='电子签名'&&item.wjmc!='其它'){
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

