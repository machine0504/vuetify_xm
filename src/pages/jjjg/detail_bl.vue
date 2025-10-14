<template>
    <div class="page" v-if='!isLoad'>
        <div class='page-content'>
            <v-form ref="submitform" lazy-validation>
     
            <v-card outlined >
                <bit-title :title="'录入买方信息'">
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
                        <div v-if="gr.qllb == '所有权'">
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
                        </div>
                     
                   
                    </div>
                </v-card-text>
            </v-card>
            <v-card outlined >
                <bit-title :title="'录入卖方信息'">
                    <template slot="btn">
                        <!-- 代理人模式 所有权-->
                        <template >
                            <v-btn title="添加" class="add-btn px-0 ml-3" depressed text color="primary" @click="addydGrFn"><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
                        </template>
                    </template>
                </bit-title>
                <v-card-text class="pa-1 pb-3 pt-1"  >
                    <div  v-for='(gr,index) in saveObj.yd_gr' :key="index+'jiafang'">
                        <div  v-if="gr.qllb == '所有权'">
                            <div class="tool-btn-div" v-if=" saveObj.yd_gr.length>1"> 
                                <v-btn title="移除" class="del-btn" depressed text color="error" @click="delydGrFn(gr,index)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
                            </div>
                            <v-row class="pa-0 ma-0"  >
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='gr.grqch' required :rules="formRules.NOEmpty"  auto-grow label="姓名" ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select @change="filechange(gr,index)"  noDefault auto-grow required  label="证件名称"  v-model="gr.zjlb" :items="$selectList.zjzl_ty" itemValue="dickey" itemText="dicvalue" :rules="formRules.NOEmpty"></bit-select></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input v-model='gr.zjhm' required :rules="(gr.zjlb=='居民身份证')?formRules.IDRules:formRules.NOEmpty"  auto-grow label="证件号码" ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='gr.lxdh' required :rules="formRules.mobileRules" auto-grow label="电话号码"></bit-input></v-col>
                            </v-row>
                        </div>
                       
                   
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
        if( this.saveObj.yd_gr.length<1){
            this.addydGrFn()
        }
        this.saveObj.yd_gr[0].zjlb = this.grInfo.dwinfo.zjlb
       
        this.saveObj.yd_gr[0].grqch = this.grInfo.dwinfo.dwqch
        if(this.grInfo.dwinfo.zjlb == '居民身份证'){
            this.saveObj.yd_gr[0].grqch = this.grInfo.grqch
        }
        this.saveObj.yd_gr[0].zjhm = this.grInfo.dwinfo.zjhm
        this.saveObj.yd_gr[0].lxdh = this.grInfo.lxdh
        //获取ywdy
		this.hxh = this.$route.query.hxh
		this.ywxh = this.$route.query.ywxh
        this.ywxl = this.$route.query.ywxl
		this.ywdy = await this.getYwdy()
        //获取回显信息
	  
        //按钮生成
        this.btnTypeFn()
    },
    data(){
        return {
            versionType: window.baseConfig.versionType,
            saveObj:{
                jd_gr:[],
                yd_gr:[]
            },
            formRules:formRules,
            
            ywbh:'',
            ywxh:'',
            ywdy:{},
            btnType:{},
            isLoad:true,
          
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      
            data:{},

        
            qx:[],
            ywxl:"",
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
                                  
                                    this.saveObj.hd = {}
                                    this.saveObj.ywxh = this.ywxh
                                    this.saveObj.hd.ywxlxh =  this.ywxl

                                    let h_data =  await this.$http.post('/v2/business/queryBlywHouseInfo',{hxh:this.$route.query.hxh})
                                    this.saveObj.yd_f  = h_data.yd_f

                                    this.saveObj.jd_ql = {
                                        syq:[],
                                        dyq:[],
                                        xzq:[],
                                        yyq:[],
                                    }
                                    let jd_length = []
                                    this.saveObj.jd_gr.forEach(item=>{
                                      let syq = {
                                         ...item,js:'受让方',grlb:'受让方',qllb:'所有权'
                                      }
                                      let dyq = {
                                        ...item,js:'受让方',grlb:'抵押权人',qllb:'抵押权'
                                      }
                                      let yyq = {
                                        ...item,js:'受让方',grlb:'承租方',qllb:'用益权'
                                      }
                                      let xzq = {
                                        ...item,js:'受让方',grlb:'限制方',qllb:'限制权'
                                      }
                                      jd_length.push(syq)
                                      jd_length.push(dyq)
                                      jd_length.push(yyq)
                                      jd_length.push(xzq)
                                    })
                                    this.saveObj.jd_gr = jd_length
                                    this.saveObj.jd_gr.forEach(item=>{
                                        let obj = {}
                                        if(item.qllb=='所有权'){
                                            obj = {...item}
                                            obj.hdjdydm = h_data.yd_f.zhlist[0].hlist[0].hdjdydm
                                            delete obj.grlb
                                            this.saveObj.jd_ql.syq.push(obj)
                                        }
                                        if(item.qllb=='抵押权'){
                                            obj = {...item}
                                            obj.hdjdydm = h_data.yd_f.zhlist[0].hlist[0].hdjdydm
                                            delete obj.grlb
                                            this.saveObj.jd_ql.dyq.push(obj)
                                        }
                                        if(item.qllb=='用益权'){
                                            obj = {...item}
                                            obj.hdjdydm = h_data.yd_f.zhlist[0].hlist[0].hdjdydm
                                            delete obj.grlb
                                            this.saveObj.jd_ql.yyq.push(obj)
                                        }
                                        if(item.qllb=='限制权'){
                                            obj = {...item}
                                            obj.hdjdydm = h_data.yd_f.zhlist[0].hlist[0].hdjdydm
                                            delete obj.grlb
                                            this.saveObj.jd_ql.xzq.push(obj)
                                        }
                                    })
                                    
                                    this.saveObj.yd_ql = {
                                        syq:[],
                                        dyq:[],
                                        xzq:[],
                                        yyq:[],
                                    }
                                    let yd_length = []
                                    this.saveObj.yd_gr.forEach(item=>{
                                      let syq = {
                                         ...item,js:'出让方',grlb:'出让方',qllb:'所有权'
                                      }
                                      let dyq = {
                                        ...item,js:'抵押人',grlb:'抵押人',qllb:'抵押权'
                                      }
                                      let yyq = {
                                        ...item,js:'出租方',grlb:'出租方',qllb:'用益权'
                                      }
                                      let xzq = {
                                        ...item,js:'被限制方',grlb:'被限制方',qllb:'限制权'
                                      }
                                      yd_length.push(syq)
                                      yd_length.push(dyq)
                                      yd_length.push(yyq)
                                      yd_length.push(xzq)
                                    })
                                    this.saveObj.yd_gr = yd_length
                                    this.saveObj.yd_gr.forEach(item=>{
                                        let obj = {}
                                        if(item.qllb=='所有权'){
                                            obj = {...item}
                                            obj.hdjdydm = h_data.yd_f.zhlist[0].hlist[0].hdjdydm
                                            delete obj.grlb
                                            this.saveObj.yd_ql.syq.push(obj)
                                        }
                                        if(item.qllb=='抵押权'){
                                            obj = {...item}
                                            obj.hdjdydm = h_data.yd_f.zhlist[0].hlist[0].hdjdydm
                                            delete obj.grlb
                                            this.saveObj.yd_ql.dyq.push(obj)
                                        }
                                        if(item.qllb=='用益权'){
                                            obj = {...item}
                                            obj.hdjdydm = h_data.yd_f.zhlist[0].hlist[0].hdjdydm
                                            delete obj.grlb
                                            this.saveObj.yd_ql.yyq.push(obj)
                                        }
                                        if(item.qllb=='限制权'){
                                            obj = {...item}
                                            obj.hdjdydm = h_data.yd_f.zhlist[0].hlist[0].hdjdydm
                                            delete obj.grlb
                                            this.saveObj.yd_ql.xzq.push(obj)
                                        }
                                    })

                                   this.$loading.show()
                                    this.$api.saveData(this.saveObj).then(res=>{
                                        this.$loading.show()
                                        this.$api.submitData({ hdxh: this.ywxh, ywbh: res, yijian: "同意" }).then(rest=>{
                                            this.$message.success('补录成功')
                                            if(this.grInfo.dqdwlb.indexOf('住建')<0){
                                                this.$bit.router.push("/detail_clf", {
                                                    ywbh: res,
                                                    ywxh: parseInt(this.ywxh)+1,
                                                });
                                            }else{
                                                this.$bit.router.push("/detail_staff", {
                                                    ywbh: res,
                                                    ywxh: parseInt(this.ywxh)+1,
                                                });
                                            }
                                            
                                        })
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
        addGrFn(){
            this.saveObj.jd_gr.push({
                grqch: '',
                zjlb: '居民身份证',
                zjhm: '',
                grlb:'受让方',
                js:'受让方',
                dwlb:'有房单位',
                qllb:'所有权'
					
            })
        },
        delGrFn(gr,index){
            this.saveObj.jd_gr.splice(index,1);
        },
        addydGrFn(){
            this.saveObj.yd_gr.push({
                grqch: '',
                zjlb: '居民身份证',
                zjhm: '',
                grlb:'出让方',
                js:'出让方',
                dwlb:'有房单位',
                qllb:'所有权'
					
            })
        },
        delydGrFn(gr,index){
            this.saveObj.yd_gr.splice(index,1);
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

