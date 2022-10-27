<template>
    <div class="page">
        <div  class='page-content-two' >
            <v-tabs
                ref="bitTabs"
                v-model="tab"
                class="bit-tabs"
                dark
                center-active
                :centered="false"
                :grow="false"
                :prev-icon="undefined"
            >
                <v-tab href="#tab_user" key="tab_user">
                    <span>单位/个人</span>
                </v-tab>
                <v-tab-item :eager='false' value="tab_user" key="tab_user">
                    <div class="bit-title">
                         <bit-title title="买方信息"></bit-title>
                    </div>
                    <v-card outlined >
                        <v-card-text class="pa-1 pb-3 pt-1"  >
                            <div >
                                <v-row class="pa-0 ma-0"  >
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="姓名" ></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="身份证号码" ></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="电话号码"></bit-input></v-col>
                                </v-row>
                            </div>
                        </v-card-text>
                    </v-card>
                    <div class="bit-title">
                         <bit-title title="卖方信息"></bit-title>
                    </div>
                    <v-card outlined >
                        <v-card-text class="pa-1 pb-3 pt-1"  >
                            <div >
                                <v-row class="pa-0 ma-0"  >
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="姓名" ></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="身份证号码" ></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="电话号码"></bit-input></v-col>
                                </v-row>
                            </div>
                        </v-card-text>
                    </v-card>
                    <div class="bit-title">
                         <bit-title title="经办人信息"></bit-title>
                    </div>
                    <v-card outlined >
                        <v-card-text class="pa-1 pb-3 pt-1"  >
                            <div >
                                <v-row class="pa-0 ma-0"  >
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="企业名称" ></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" ><bit-input disabled auto-grow label="企业信用代码" ></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="经办人姓名"></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="经办人资质证件号码"></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input   disabled auto-grow label="经办人身份证号码" ></bit-input></v-col>
                                </v-row>
                            </div>
                        </v-card-text>
                    </v-card>
                </v-tab-item>

                <v-tab href="#tab_house" key="tab_house">
                    <span>房屋信息</span>
                </v-tab>
                <v-tab-item :eager='false' value="tab_house" key="tab_house">
                     <div class="bit-title">
                         <bit-title title="房屋信息"></bit-title>
                    </div>
                    <v-card outlined >
                        <v-card-text class="pa-1 pb-3 pt-1"  >
                            <div >
                                <v-row class="pa-0 ma-0"  >
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="不动产坐落" ></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="不动产权证号" ></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="房屋用途"></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="建筑面积"></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="套内面积"></bit-input></v-col>
                                </v-row>
                            </div>
                        </v-card-text>
                    </v-card>
                </v-tab-item>

                <v-tab href="#tab_hetong" key="tab_hetong">
                    <span>合同内容</span>
                </v-tab>
                <v-tab-item :eager='false' value="tab_hetong" key="tab_hetong">

                </v-tab-item>

				
				
				
				

               
                

               

               
            </v-tabs>
        </div>
        

        
        <div v-if="active!=2">
            <div class="hxt-box" v-for="(item,index) in hxtList" :key="'hxt'+index" v-show="active == index">
                <div v-show="item.img" class="hxt-img">
                    <viewer v-if="active==0" class="img-type">
                        <img :src="hxtImg" :alt="item.name" title="点击放大" />
                    </viewer>
                    <iframe v-if="active==1" :src="hxtImg" frameborder="0"></iframe>
                </div>
                <div v-show="active==1" class="no-data-img">
                    <img :src="noImg" :alt="item.name">
                    <span>暂无{{item.name}}</span>
                </div>
            </div>
        </div>
        <div class="hxt-box" v-if="active==2">
            <geobim-viewer/>
        </div>
    </div>
  

</template>

<script>


export default {
    name:'clf_jjht',
   
    data(){
        return {
			versionType: window.baseConfig.versionType,
            tab:'',
            jjhtlv:[]
        }
    },
    async mounted(){
      
    },
   
    methods:{
       
    },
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
   
    height: 100%;
}
.page-content{
    box-sizing: border-box;
    padding: 10px;
    height: calc(100% - 120px);
    overflow-y: scroll;
    overflow-x: hidden;
}
.page-content-two{
    box-sizing: border-box;
    padding: 0px;
    height: calc(100% - 100px);
    overflow-y: scroll;
    overflow-x: hidden;
}
::v-deep .v-window-item{
    height: 100%;
}
::v-deep .v-window__container{
   
}
</style>