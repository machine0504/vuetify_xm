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
                    <span>附件修改</span>
                </v-tab>
                <v-tab-item :eager='false' value="tab_user" key="tab_user">
                    <v-card outlined >
                        <v-card-text class="pa-1 pb-3 pt-1"  >
                            <div >
                                <v-row class="pa-0 ma-0"  >
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input v-model='ywbh'  auto-grow label="业务编号" ></bit-input></v-col>
                                  
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                        <v-btn title="签名" class="tool-btn" depressed color="primary" @click="file">查询</v-btn>
                                    </v-col>
                                </v-row>
                            </div>
                        </v-card-text>
                    </v-card>
                    <no_ywbh_fileup  :ywbh="ywbh"  :zjchange="change" :uoloadList="fileList" ></no_ywbh_fileup>
                </v-tab-item>

               
            </v-tabs>
        </div>
    </div>
  
</template>

<script>
import no_ywbh_fileup from '@/components/no_ywbh_fileup/no_ywbh_fileup';

export default {
    name:'clf_jjht',
   components: { no_ywbh_fileup},
    data(){
        return {
			tab:'',
            fileList:[],
            ywbh:'',
            change:'change'
        }
    },
    async mounted(){
       
    },
   
    methods:{
        file(){
            this.$loading.show()
            this.$api.getZjList({ ywbh: this.ywbh }).then(res=>{
                 this.$loading.hide()
                this.fileList =  res.total
            })
        },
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