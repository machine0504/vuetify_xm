<template>
    <div class="page" v-if="!isLoad">
        <div class='page-content'>
            <v-form ref="submitform" lazy-validation>
                <v-card outlined >
                <bit-title :title="'企业信息'">
                </bit-title>
                <v-card-text class="pa-1 pb-3 pt-1"  >
                    <v-row class="pa-0 ma-0"  >
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input v-model='saveObj.hd.cjrdwmc'  :rules="formRules.NOEmpty"  disabled auto-grow label="企业全称" ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input v-model='this.grInfo.dwinfo.zjhm'  :rules="formRules.NOEmpty" disabled auto-grow label="企业证件号码" ></bit-input>
                        </v-col>
                        <v-col v-if="ywdy.hddy.sjywmc.indexOf('注销')>=0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input :disabled="!zxcanEdit" v-model='saveObj.hd.zxyy'    auto-grow label="注销原因" ></bit-input>
                        </v-col>
                        
                    </v-row>
                </v-card-text>
            </v-card>
            <v-card outlined >
                <bit-title :title="'录入经纪人信息'">
                    <template slot="btn">
                        <!-- 代理人模式 所有权-->
                        <template >
                            <v-btn v-if="canEdit" title="添加" class="add-btn px-0 ml-3" depressed text color="primary" @click="addGrFn"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
                        </template>
                    </template>
                </bit-title>
                <v-card-text class="pa-1 pb-3 pt-1"  >
                    <div  v-for='(gr,index) in saveObj.cyryxx' :key="index+'jiafang'">
                        <div class="tool-btn-div" v-if=" saveObj.cyryxx.length>1&&canEdit">
                                <v-btn title="移除" class="del-btn" depressed text color="error" @click="delGrFn(gr,index)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
                        </div>
                        <v-row class="pa-0 ma-0"  >
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input v-model='gr.grqch' :disabled='!canEdit' required :rules="formRules.NOEmpty"  auto-grow label="姓名" ></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-select   noDefault auto-grow required :disabled='!canEdit'  label="证件名称"  v-model="gr.zjlb" :items="$selectList.zjzl_ty" itemValue="dickey" itemText="dicvalue" :rules="formRules.NOEmpty"></bit-select>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input v-model='gr.zjhm' required :disabled='!canEdit' :rules="(gr.zjlb=='居民身份证')?formRules.IDRules:formRules.NOEmpty"  auto-grow label="证件号码" ></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input v-model='gr.lxdh' required :disabled='!canEdit' :rules="formRules.mobileRules" auto-grow label="电话号码"></bit-input>
                            </v-col>

                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input v-model='gr.zw' required :disabled='!canEdit' :rules="formRules.NOEmpty" auto-grow label="职务"></bit-input>
                            </v-col>
                            <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input v-model='gr.lxdh' required :rules="formRules.NOEmpty" auto-grow label="任职时间"></bit-input>
                            </v-col> -->
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input v-model='gr.zyzc' required :disabled='!canEdit' :rules="formRules.NOEmpty" auto-grow label="专业职称"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input v-model='gr.zyzs' required :disabled='!canEdit' :rules="formRules.NOEmpty" auto-grow label="职称证书"></bit-input>
                            </v-col>
                            <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-select   noDefault auto-grow required  label="学历"  v-model="gr.xl" :items="xuele" itemValue="dickey" itemText="dicvalue" :rules="formRules.NOEmpty"></bit-select>
                            </v-col> -->
                        </v-row>
                   
                        
                    </div>
                </v-card-text>
            </v-card>
            <v-card outlined >
                <v-card-text class="pa-1 pb-3 pt-1"  >
                    <up-load :ywbh="ywbh" :needGetwszm="false" :jjjg="'是'" :uploadAble="ywdy.hddy.hdmc=='申请'" :xczupload ='false'  :sfzupload='false' :zjlbData="fileList"></up-load>
                </v-card-text>
               
            </v-card>
            </v-form>
        </div>
        <btn ref="btn" :btnType="btnType"></btn>
    </div>
</template>

<script>
import btn from '@/components/modules/btn';
import upLoad from '@/components/uploads/zjdata';
import { formRules } from '@/common/validate-rules.js';
export default {
    name:'detail_sglr',
    components:{
        btn,upLoad
    },
    data(){
        return {
            versionType: window.baseConfig.versionType,
            saveObj:{
                hd:{},
                cyryxx:[]
            },
            xuele:[{text:'小学',value:'小学'},
                    {text:'初中',value:'初中'},
                    {text:'高中',value:'高中'},
                    {text:'大专',value:'大专'},
                    {text:'本科',value:'本科'},
                    {text:'研究生',value:'研究生'},
                    {text:'博士生',value:'博士生'},
                ],
            formRules:formRules,
            
            ywbh:'',
            ywxh:'',
            ywdy:{},
            btnType:{},
            isLoad:true,
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
     
            canEdit:false,
            zxcanEdit:false,
            fileList:[]
        }
    },
    async mounted(){
        this.ywxh = this.$route.query.ywxh
        this.ywbh = this.$route.query.ywbh
        this.getFileList()
        this.ywdy =  await this.getYwdy()
        this.saveObj = await this.getDeatil()
        
        if(this.saveObj.cyryxx&&this.saveObj.cyryxx.length&&this.saveObj.cyryxx.length<1){
            this.addGrFn()
        }
        
        this.btnTypeFn()
       
      
    },
    methods:{
        addGrFn(){
            this.saveObj.cyryxx.push({})
        },
        delGrFn(gr,index){
            this.saveObj.cyryxx.splice(index,1);
        },
        upload(){
            this.$refs.files.click()
        },
        getYwdy(){
			return this.$api.getYwdy({ ywmcxh: this.ywxh })
		},
        getDeatil(){
            return  this.$http.post("/v2/business/queryJjjgbaData", {ywbh:this.ywbh }, { bitload: false })
        },
         //获取附件
         getFileList(){
            this.$api.getZjList({ ywbh: this.$route.query.ywbh }).then(res=>{
                this.fileList = res.total
            })
        },
         //生产按钮，以及页面样式大小生成
		btnTypeFn(){
            if(this.ywdy.hddy.hdwzh=='首活动'){
                this.canEdit = true
                this.btnType = {
                        backFn:'否',
                        btns:[
                            {
                                str: `保存`,
                                color: '#1976d2',
                                fn: async () => {
                                    if(this.$refs.submitform.validate()){
                                        //这里添加业务序号
                                        this.$loading.show()
                                        this.$http.post("/v2/business/saveJjjgbaData", {...this.saveObj }, { bitload: false }).then(res=>{
                                            this.$loading.hide()
                                        })
                                    }else{
                                        this.$message.error('必填信息未填写完整，或格式错误')
                                    }
                                
                                }
                            },
                            {
                                str: `提交`,
                                color: '#1976d2',
                                fn: async () => {
                                    if(this.$refs.submitform.validate()){
                                        //这里添加业务序号
                                        this.$loading.show()
                                        this.$http.post("/v2/business/saveJjjgbaData", {...this.saveObj }, { bitload: false }).then(res=>{
                                            this.$api.submitData({ywbh: this.$route.query.ywbh,yijian: '同意',ywxh: this.$route.query.ywxh}).then(async res=>{
                                                this.$loading.show()
                                                this.$message.success('提交业务成功')
                                                this.$router.push({path:"/index"})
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
            if(this.ywdy.hddy.sjywmc.indexOf('注销')>=0){
                this.canEdit = false
                if(this.ywdy.hddy.hdwzh=='首活动'){
                    this.zxcanEdit = true
                }
            }
            this.isLoad = false;
		    this.$loading.hide()
			
		},
    }
    
}
</script>

<style scoped >
.page{
    padding-bottom: 100px;
}
</style>