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
                            <bit-input v-model='saveObj.otherInfo.dwxx.dwqch'  :rules="formRules.NOEmpty"   auto-grow label="企业全称" ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input v-model='saveObj.otherInfo.dwxx.zjhm'  :rules="formRules.NOEmpty"  auto-grow label="企业证件号码" ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-select  label="业务细类名称" :rules="formRules.NOEmpty" v-model="saveObj.hd.ywxlxh" :items="ywdy.ywxl" itemText="hdmc" itemValue="ywdyxh"></bit-select>
                        </v-col>
                    </v-row>
                </v-card-text>
            </v-card>
            <v-card outlined >
                <bit-title :title="'录入经纪从业人员信息'">
                    <template slot="btn">
                        <!-- 代理人模式 所有权-->
                        <template >
                            <v-btn title="添加" class="add-btn px-0 ml-3" depressed text color="primary" @click="addGrFn"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
                        </template>
                    </template>
                </bit-title>
                <v-card-text class="pa-1 pb-3 pt-1"  >
                    <div  v-for='(gr,index) in saveObj.cyryxx' :key="index+'jiafang'">
                        <div class="tool-btn-div" v-if=" saveObj.cyryxx.length>1">
                                <v-btn title="移除" class="del-btn" depressed text color="error" @click="delGrFn(gr,index)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
                        </div>
                        <v-row class="pa-0 ma-0"  >
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input v-model='gr.grqch' required :rules="formRules.NOEmpty"  auto-grow label="姓名" ></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-select   noDefault auto-grow required  label="证件名称"  v-model="gr.zjlb" :items="$selectList.zjzl_ty" itemValue="dickey" itemText="dicvalue" :rules="formRules.NOEmpty"></bit-select>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input v-model='gr.zjhm' required :rules="(gr.zjlb=='居民身份证')?formRules.IDRules:formRules.NOEmpty"  auto-grow label="证件号码" ></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input v-model='gr.lxdh' required :rules="formRules.mobileRules" auto-grow label="电话号码"></bit-input>
                            </v-col>

                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input v-model='gr.zw'  auto-grow label="职务"></bit-input>
                            </v-col>
                            <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input v-model='gr.lxdh' required :rules="formRules.NOEmpty" auto-grow label="任职时间"></bit-input>
                            </v-col> -->
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input v-model='gr.zyzc'  auto-grow label="专业职称"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input v-model='gr.zyzs'  auto-grow label="职称证书"></bit-input>
                            </v-col>
                            <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-select   noDefault auto-grow required  label="学历"  v-model="gr.xl" :items="xuele" itemValue="dickey" itemText="dicvalue" :rules="formRules.NOEmpty"></bit-select>
                            </v-col> -->
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-select noDefault  label="人员类别"  v-model="gr.grlb" :items="rylb" itemText="text"  itemValue="value"></bit-select>
                            </v-col>
                        </v-row>
                   
                        
                    </div>
                </v-card-text>
            </v-card>
   
            </v-form>
        </div>
        <btn ref="btn" :btnType="btnType"></btn>
    </div>
</template>

<script>
import btn from '@/components/modules/btn';
import { formRules } from '@/common/validate-rules.js';
export default {
    name:'detail_sglr',
    components:{
        btn
    },
    data(){
        return {
            versionType: window.baseConfig.versionType,
            saveObj:{
                hd:{},
                cyryxx:[],
                mdxx:[],
                otherInfo:{
                    lxrxx:{},
                    jmjgxx:{},
                    fzjgxx :{},
                    zyfqrxx:[],

                }
            },
            xuele:[{text:'小学',value:'小学'},
                    {text:'初中',value:'初中'},
                    {text:'高中',value:'高中'},
                    {text:'大专',value:'大专'},
                    {text:'本科',value:'本科'},
                    {text:'研究生',value:'研究生'},
                    {text:'博士生',value:'博士生'},
                ],
                rylb: [{ text: '经纪人', value: '经纪人' }, { text: '经纪人协理', value:'经纪人协理' }, { text: '其他经纪人员', value:'其他经纪人员' }],
            formRules:formRules,
            
            ywbh:'',
            ywxh:'',
            ywdy:{},
            btnType:{},
            isLoad:true,
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
     
          
            sfcs:window.baseConfig.lb,
            qx:[],

            ywxlxh:null,
            xuele:[]
        }
    },
    async mounted(){
        this.ywxh = this.$route.query.ywxh
        this.ywdy =  await this.getYwdy()
        let dwry = await this.queryJjjgDwRy()
        if(dwry&&dwry.length&&dwry.length>0){
            this.saveObj.cyryxx = dwry
        }
        let frxx = await this.queryFddbrDwInfo()
        if(this.grInfo.dwinfo.dwlb!='住建/房管'){
            try {
                frxx
                this.saveObj.otherInfo.fddbr = frxx.fddbr
                this.saveObj.otherInfo.dwxx = frxx.dwxx
            } catch (error) {
            
            }
        }else{
            this.saveObj.otherInfo.fddbr = {}
            this.saveObj.otherInfo.dwxx = {}
        }
       
        this.saveObj.hd.ywxh = this.ywxh
        this.saveObj.hd.cjrdwxh = this.grInfo.dwinfo.dwxh
        this.saveObj.hd.cjrdwmc = this.grInfo.dwinfo.dwqch
        this.saveObj.hd.cjrmc = this.grInfo.grqch
        this.saveObj.hd.cjrxh = this.grInfo.grxh
        this.saveObj.hd.llywmc = this.ywdy.hddy.llywmc

        this.addGrFn()
        this.btnTypeFn()
       
      
    },
    methods:{
        queryJjjgDwRy(){
            return  this.$http.post("/v2/business/queryJjjgDwRy", {dwxh:this.grInfo.dwinfo.dwxh})
            
		},
        queryFddbrDwInfo(){
            return  this.$http.post("/v2/business/queryFddbrDwInfo", {dwxh:this.grInfo.dwinfo.dwxh})
        },
        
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
         //生产按钮，以及页面样式大小生成
		btnTypeFn(){
			this.btnType = {
					backFn:'否',
					btns:[
						{
							str: `生成业务`,
							color: '#1976d2',
							fn: async () => {
                                if(this.$refs.submitform.validate()){
                                    //这里添加业务序号
                                    this.$loading.show()
                                    this.$http.post("/v2/business/saveJjjgbaData", {...this.saveObj }, { bitload: false }).then(res=>{
                                        this.$bit.router.replace('/detail_jjjg',{ywbh:res,ywxh:this.ywxh})
                                    })
                                }else{
                                    this.$message.error('必填信息未填写完整，或格式错误')
                                }
                            
							}
						}
					]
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