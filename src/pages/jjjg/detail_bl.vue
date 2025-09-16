<template>
    <div class="page" v-if='!isLoad'>
        <div class='page-content'>
            <v-form ref="submitform" lazy-validation>
     
            <v-card outlined >
                <bit-title :title="'录入卖方信息'">
                    <template slot="btn">
                        <!-- 代理人模式 所有权-->
                        <template >
                            <v-btn title="添加" class="add-btn px-0 ml-3" depressed text color="primary" @click="addGrFn"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
                        </template>
                    </template>
                </bit-title>
                <span style="color:red">(特别注意:必须把产权证上的权利人全部填写完整！)</span>
                <v-card-text class="pa-1 pb-3 pt-1"  >
                    <div  v-for='(gr,index) in saveObj.jd_gr' :key="index+'jiafang'">
                        <div class="tool-btn-div" v-if=" saveObj.jd_gr.length>1">
                                <v-btn title="移除" class="del-btn" depressed text color="error" @click="delGrFn(gr,index)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
                        </div>
                        <v-row class="pa-0 ma-0"  >
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='gr.grqch' required :rules="formRules.NOEmpty"  auto-grow label="姓名" ></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select @change="filechange(gr,index)"  noDefault auto-grow required  label="证件名称"  v-model="gr.zjlb" :items="$selectList.zjzl_ty" itemValue="dickey" itemText="dicvalue" :rules="formRules.NOEmpty"></bit-select></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input v-model='gr.zjhm' required :rules="(gr.zjlb=='居民身份证')?formRules.IDRules:formRules.NOEmpty"  auto-grow label="证件号码" ></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='gr.lxdh' required :rules="formRules.mobileRules" auto-grow label="电话号码"></bit-input></v-col>
                        </v-row>
                        <v-card-text  v-if=" gr.clf_fddlr&& gr.clf_fddlr.length>0" >
                            <bit-title :title="'录入法定代理人信息'">
                                <template slot="btn">
                                    <!-- 代理人模式 所有权-->
                                    <template >
                                        <v-btn title="添加" class="add-btn px-0 " depressed text color="primary" @click="addfddlr(gr)"><v-icon size="36">mdi-plus-circle</v-icon>添加代理人</v-btn>
                                    </template>
                                </template>
                            </bit-title>
                            <div   v-for='(item,index) in gr.clf_fddlr' :key="index+'jtcy'">
                                <v-btn v-if="gr.clf_fddlr.length>1" title="移除" class="del-btn" depressed text color="error" @click="delfddlr(gr,index)"><v-icon size="36">mdi-minus-circle</v-icon>删除代理人</v-btn>
                                <v-row   >
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input  required auto-grow :label="'法定代理人姓名'"  v-model="item.grqch" :rules="formRules.NOEmpty"></bit-input>
                                    </v-col>
                                    <v-col  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input required auto-grow :label="'法定代理人证件号码'"  v-model="item.zjhm" :rules="formRules.NOEmpty"></bit-input>
                                    </v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <bit-input required auto-grow :label="'法定代理人电话号码'"  v-model="item.lxdh" :rules="formRules.NOEmpty"></bit-input>
                                    </v-col>
                                </v-row>
                            </div>
                            
                        </v-card-text>
                        
                    </div>
                </v-card-text>
            </v-card>
        
            </v-form>
        </div>
        <btn ref="btn" :btnType="btnType"></btn>
    </div>
</template>

<script>
import { formRules } from '@/common/validate-rules.js';
import btn from '@/components/modules/btn';


export default {
    name:'detail_bl',
    components:{
        btn
    },
    async mounted(){

        this.$loading.show()
        if( this.saveObj.jd_gr.length<1){
            this.addGrFn()
        }
        //获取ywdy
		this.hxh = this.$route.query.hxh
		this.ywxh = this.$route.query.ywxh
		this.ywdy = await this.getYwdy()
        //获取回显信息
	  
        //按钮生成
        this.btnTypeFn()
    },
    data(){
        return {
            versionType: window.baseConfig.versionType,
            saveObj:{
                jd_gr:[]
            },
            formRules:formRules,
            
            ywbh:'',
            ywxh:'',
            ywdy:{},
            btnType:{},
            isLoad:true,
          
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      
            data:{},

        
            qx:[]
        }
    },
    methods:{
     
        //获取业务定义数组
		getYwdy(){
			return this.$api.getYwdy({ ywmcxh: this.ywxh })
		},
      
        filechange(e){
         
        },
     

        //生产按钮，以及页面样式大小生成
		btnTypeFn(){
			this.btnType = {
					backFn:'否',
					btns:[
						{
							str: `生成补录业务`,
							color: '#1976d2',
							fn: async () => {
                                if(this.$refs.submitform.validate()){
                                   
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
        addGrFn(){
            this.saveObj.jd_gr.push({
                grqch: '',
                zjlb: '居民身份证',
                zjhm: '',
                grlb:'出让方',
                js:'出让方',
                dwlb:'有房家庭',
                qllb:'所有权'
					
            })
        },
        delGrFn(gr,index){
            this.saveObj.jd_gr.splice(index,1);
        },
        delfddlr(gr,index){
            this.$nextTick(()=>{
                gr.clf_fddlr.splice(index,1);
                this.$forceUpdate()
            })
        },
        addfddlr(gr){
            this.$nextTick(()=>{
                gr.clf_fddlr.push({
                    grlb:'法定代理人',
                    grqch: '',
                    zjlb:  '居民身份证',
                    zjhm: '',
                    js:'法定代理人',
                    zjrlb:'将登代理人'
                })
                this.$forceUpdate()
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
    padding-bottom: 70px;
}
.page-content{
    height: calc(100% - 60px);
    overflow-y: scroll;
}
</style>>

