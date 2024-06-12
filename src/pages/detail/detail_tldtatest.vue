<template>
    <div class="page-detail" v-if='!isLoad'>
       
        <v-tabs v-model="tab"  class="bit-tabs1" :class="{ vertical: $bit.deviceType == 'PC' }" dark center-active :centered="false" :vertical="$bit.deviceType == 'PC' ? true : false" :grow="$bit.deviceType == 'PC' ? false : true" :prev-icon="undefined" :next-icon="undefined">
                <v-tab href="#tab_user" key="tab_user">
                    <span>业务信息</span>
                </v-tab>
                <v-tab-item :eager='false' value="tab_user" key="tab_user">
                    <v-card outlined>
                        <v-card-text class="pa-2 pb-3 pt-1">
                            <v-row  class="pa-0 ma-0">
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="业务编号"  v-model="datainfo.ywbh" ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="业务名称"  v-model="datainfo.hd.llywmc" ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="业务细类"  v-model="datainfo.hd.sjywmc" ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="创建时间"  v-model="datainfo.hd.cjsj" ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="是否电子签章"  v-model="fou" ></bit-input>
                                </v-col>
                               
                            </v-row>
                        </v-card-text>
                    </v-card>
                </v-tab-item>

                <v-tab href="#tab_house" key="tab_house">
                    <span>不动产信息</span>
                </v-tab>
                <v-tab-item :eager='false' value="tab_house" key="tab_house">
                    <div class="bit-title">
                        <bit-title title="不动产-基本信息"></bit-title>
                    </div>
                     <v-card outlined>
                        <v-card-text class="pa-2 pb-3 pt-1">
                            <v-row v-for='f in datainfo.yd_f' :key="f.hdjdydm" class="pa-0 ma-0">
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="登记单元代码"  v-model="f.hdjdydm" ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="房号"  v-model="f.fh" ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="建筑结构"  v-model="f.jzjg" ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="建筑面积"  v-model="f.jzmj" ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="套内建筑面积"  v-model="f.tnjzmj" ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow  label="坐落"  v-model="f.zl" ></bit-input>
                                </v-col>
                            </v-row>
                        </v-card-text>
                    </v-card>
                </v-tab-item>

                <v-tab href="#seller" key="seller">
                    <span>义务人/权利人信息</span>
                </v-tab>
                <v-tab-item :eager='false' value="seller" key="seller">
                    <div class="modules-div">
                        <div>
                            <div class="bit-title"><bit-title title="义务人"></bit-title></div>
                            <div  v-for="(gr, index) in datainfo.yd_gr"  :key="'index1_'+index" class="modules-content">
                                <v-card outlined>
                                 <v-card-text class="pa-1 pb-3 pt-1">
                                        <v-row class="pa-0 ma-0">
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="姓名" v-model="gr.grqch" disabled></bit-input></v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="电话号码" v-model="gr.lxdh" disabled></bit-input></v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="证件类别" v-model="gr.zjlb" disabled></bit-input></v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="卖方证件号码" v-model="gr.zjhm" disabled></bit-input></v-col>
                                        </v-row>
                                    </v-card-text>
                           
                                    
                                </v-card>
                            </div>
                           
                                
                           
                        </div>
					</div>
                    <div  class="modules-div" v-for="(gr, index) in datainfo.jd_gr"  :key="'index1_'+index">
                        <div class="bit-title"><bit-title title="权利人"></bit-title></div>
                            <div class="modules-content">
                                <v-card outlined>
                                    <v-card-text class="pa-1 pb-3 pt-1">
                                        <v-row class="pa-0 ma-0">
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="姓名" v-model="gr.grqch" disabled></bit-input></v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="电话号码" v-model="gr.lxdh" disabled></bit-input></v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="证件类别" v-model="gr.zjlb" disabled></bit-input></v-col>
                                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input auto-grow label="证件号码" v-model="gr.zjhm" disabled></bit-input></v-col>
                                        </v-row>
                                    </v-card-text>
                                </v-card>
                            </div>
                        </div>
                </v-tab-item>
                
             

		
				
                <v-tab  href="#tab_fujian" key="tab_fujian">
                    <span>附件</span>
                </v-tab>
                <v-tab-item :eager='false' value="tab_fujian" key="tab_fujian">
                    <!-- <up-load :ywbh="ywbh"    :sfzupload='false' :zjlbData="fileList"></up-load> -->
                </v-tab-item>
            </v-tabs>
        

        
    </div>
</template>

<script>






import { formRules } from '@/common/validate-rules.js';




export default {
    name:'detail_tldtatest',
  
    components:{
    
    },
    data(){
        return {
            btnType:{},
            fileList:[],
            datainfo:{},
            formRules,
            ywdy:{},
            ywbh:'',
            ywxh:'',

            canEditInfo:false,
            showButton:false,
            
            sfyd:'',
            grlb:'',
            
            isLoad:true,
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),

            sszjjgjg:'',
            tab:'',
 
            isFQR:false,
            showTabItem:false,

           
            jd_gr:[],
            yd_gr:[],
            skfmc:[],

            fou:'否'
         
        }
    },
    async mounted(){
        this.$loading.show()
        this.ywbh = this.$route.query.ywbh
        await this.initYw()
        this.btnTypeFn()

  
       
     
    },
  
    methods:{
   
        getFileList(){
            this.$api.getZjList({ ywbh: this.$route.query.ywbh }).then(res=>{
                 this.fileList = res.total
            })
        },
        //获取业务信息
		initYw(){
			return new Promise((reslove,reject)=>{
                this.$http.post('/query/business/bmsdrDataDetail',{ywbh:this.ywbh}).then(res=>{
                    this.datainfo = res
                    reslove()
                })
            })
		},
       

        btnTypeFn(){
            this.canEditInfo = false
            this.isLoad = false
            this.$loading.hide()
            return false
        },
   
     
	
    },
}
</script>

<style lang="scss" scoped>
.page-detail {
  box-sizing: border-box;
  width: 100%;
  height: calc(100% - 60px);
  position: fixed;
  z-index: 4;
  top: 60px;
  left: 0;
}
</style>