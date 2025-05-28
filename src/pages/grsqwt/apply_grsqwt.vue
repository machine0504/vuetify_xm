<template>
    <div class="page" v-if="!isLoad">
        <div class='page-content'>
            <v-form ref="submitform" lazy-validation>
                <v-card outlined >
                <bit-title :title="'业务信息'">
                </bit-title>
                <v-card-text class="pa-1 pb-3 pt-1"  >
                    <v-row class="pa-0 ma-0"  >
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input v-model='saveObj.hd.sjywmc'  :rules="formRules.NOEmpty"  disabled auto-grow label="业务名称" ></bit-input>
                        </v-col>
                    </v-row>
                </v-card-text>
            </v-card>
            <v-card outlined >
                <bit-title :title="'录入委托人信息'"></bit-title>
                <!-- <span style="color:red">(特别注意:必须把产权证上的权利人全部填写完整！)</span> -->
                <v-card-text class="pa-1 pb-3 pt-1"  >
                        <v-row class="pa-0 ma-0"  >
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled  :value="$store.getters['desensitize/isShowAll']?saveObj.yd_gr[0].grqch:$desensitize.name(saveObj.yd_gr[0].grqch,true)"   :rules="formRules.NOEmpty"  auto-grow label="姓名" ></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-select disabled  noDefault auto-grow v-model='saveObj.yd_gr[0].zjlb'   label="证件名称"  :items="$selectList.zjzl_ty" itemValue="dickey" itemText="dicvalue" :rules="formRules.NOEmpty"></bit-select>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled  :value="$store.getters['desensitize/isShowAll']?saveObj.yd_gr[0].zjhm:$desensitize.idCard(saveObj.yd_gr[0].zjhm,true)"    auto-grow label="证件号码" ></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled  :value="$store.getters['desensitize/isShowAll']?saveObj.yd_gr[0].lxdh:$desensitize.phone(saveObj.yd_gr[0].lxdh,true)"   auto-grow label="电话号码"></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input  v-model="saveObj.yd_gr[0].dz" required   :rules="formRules.NOEmpty" auto-grow label="联系地址"></bit-input>
                            </v-col>
                        </v-row>
                </v-card-text>
            </v-card>
            <v-card outlined >
                <bit-title :title="'录入受托人信息'">
                   
                </bit-title>
                <!-- <span style="color:red">(特别注意:必须把产权证上的权利人全部填写完整！)</span> -->
                <v-card-text class="pa-1 pb-3 pt-1"  >
                    <div  v-for='(gr,index) in saveObj.jd_gr' :key="index+'jiafang'">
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
                                <bit-input v-model='gr.dz' required :rules="formRules.NOEmpty" auto-grow label="联系地址"></bit-input>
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
    name:'apply_grsqwt',
    components:{
        btn
    },
    data(){
        return {
            versionType: window.baseConfig.versionType,
            saveObj:{
                hd:{},
                jd_gr:[{
                    grlb:'受让方',
                    
                }],
                yd_gr:[],
                yd_f:{}
            },
           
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

        
        this.saveObj.ywxh = this.ywxh
        this.saveObj.hd.sjywmc = this.ywdy.hddy.sjywmc
        this.saveObj.hd.llywmc = this.ywdy.hddy.llywmc
        this.saveObj.yd_gr.push({
            grqch:this.grInfo.grqch,
            zjhm:this.grInfo.zjhm,
            zjlb:this.grInfo.zjlb,
            lxdh:this.grInfo.lxdh,
            wxno:this.grInfo.wxno,
            dz:this.grInfo.dz,
            grlb:'出让方',
        })
        this.$confirm(`受托人在其权限范围内依法作出的一切行为,委托人均予以承认.委托人与受托人保证以上委托关系真实、合法、有效,否则愿意承担一切法律责任`,[
            {text:'取消',onPress:async ()=>{
                this.$router.replace({path:"/index"})
            }},
            {text:'确定',onPress:async ()=>{
                this.btnTypeFn()
            }},
        ])
       
       
      
    },
    methods:{
        getYwdy(){
			return this.$api.getYwdy({ ywmcxh: this.ywxh })
		},
         //生产按钮，以及页面样式大小生成
		btnTypeFn(){
			this.btnType = {
					backFn:'否',
					btns:[
						{
							str: `下一步`,
							color: '#1976d2',
							fn: async () => {
                                if(this.$refs.submitform.validate()){
                                    //这里添加业务序号
                                    this.$loading.show()
                                    this.$api.saveData({...this.saveObj }).then(async res=>{
                                        this.$loading.show()
                                        await this.$http.post('/jgdzqz/deleteDzqzInfo', { ywbh: res })
                                        this.$loading.show()
                                        await this.$http.post('/jgdzqz/bcywsfxyqz', { ywbh: res, ywsfxyqz: '是' })
                                        this.$bit.router.replace("/detail_grsqwt", {
                                            ywbh: res,
                                            ywxh: this.ywxh,
                                        });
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