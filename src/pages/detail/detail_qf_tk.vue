<template>
    <div class="page" v-if='!isLoad'>
        <div  :class="{'page-content-two':ywdy.hddy.hdwzh!='首活动'}" class='page-content' >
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
                    <span>参与者</span>
                </v-tab>
                <v-tab-item :eager='false' value="tab_user" key="tab_user">
                    <people_info :caneditinfo ='false' :ywdy="ywdy" :ywbh='ywbh' :datainfo="modulesData"></people_info>
                </v-tab-item>

                 <v-tab href="#tab_house" key="tab_house">
                    <span>房屋信息</span>
                </v-tab>
                <v-tab-item :eager='false' value="tab_house" key="tab_house">
                    <house_info :datainfo="modulesData"></house_info>
                </v-tab-item>

          
  
				<template v-for="(ht, index) in htwh">
					<template >
						<v-tab :href="`#tab_htwh_${index}`" :key="'index_htwh' + index">
							<span>{{ht.mc}}</span>
						</v-tab>
						<v-tab-item :value="`tab_htwh_${index}`" :key="'index_htwh' + index">
							<template v-if="ht.lj.indexOf('editContractCol') != -1">
								<htcol :isComponent="true" :urlStr="ht.lj" :ref="`tab_htwh_${index}`"></htcol>
							</template>
							<template v-else-if="ht.lj.indexOf('editContract') != -1">
								<htwh :isComponent="true" :urlStr="ht.lj" :ref="`tab_htwh_${index}`"></htwh>
							</template>
							<template v-else>
								<htyl :isComponent="true" :urlStr="ht.lj"></htyl>
							</template>
						</v-tab-item>
					</template>
				</template>
				
				<!-- 合同预览 -->
				<template v-for="(ht, index) in htyl">
					<template >
						<v-tab :href="`#tab_htyl_${index}`" :key="'index_htyl' + index">
							<span>{{ht.mc}}</span>
						</v-tab>
						<v-tab-item :value="`tab_htyl_${index}`" :key="'index_htyl' + index">
							<template v-if="ht.lj.indexOf('editContractCol') != -1">
								<htcol :isComponent="true" :urlStr="ht.lj" :ref="`tab_htyl_${index}`"></htcol>
							</template>
							<template v-else-if="ht.lj.indexOf('editContract') != -1">
								<htwh :isComponent="true" :urlStr="ht.lj"></htwh>
							</template>
							<template v-else>
								<htyl :isComponent="true" :urlStr="ht.lj"></htyl>
							</template>
						</v-tab-item>
					</template>
				</template>
				
				
              
                

              

                 <v-tab  href="#tab_fujian" key="tab_fujian">
                    <span>附件</span>
                </v-tab>
                <v-tab-item :eager='false' value="tab_fujian" key="tab_fujian">
                    <up-load :ywbh="ywbh"  :uploadAble="ywdy.hddy.hdmc=='申请'&&ywdy.hddy.sjywmc.indexOf('注销')>=0"  :sfzupload='false' :zjlbData="fileList"></up-load>
                </v-tab-item>
            </v-tabs>
        </div>
        <btn ref="btn" v-if="ywdy.hddy.hdwzh=='首活动'" :btnType="btnType"></btn>
    </div>
</template>

<script>


import btn from '@/components/modules/btn';
import htwh from '@/pages/ctt/ht/edit-contract';
import htyl from '@/pages/pdfView/pdfView.vue';
import htcol from '@/pages/ctt/ht/edit-contractcol';
import upLoad from '@/components/uploads/zjdata';

export default {
    name:'fwmm_clf_bg',
    mixins: [cq_qianzimixin],
    components:{
        btn,zjjg_clf,htwh,htyl,htcol,upLoad,people_info,house_info
    },
    data(){
        return {

            btnType:{},
            fileList:[],
            modulesData:{},
            ywdy:{},
            ywbh:'',
            ywxh:'',

            canEditInfo:false,
            showButton:false,
            
            sfyd:'',
            grlb:'',
            
            nohtwh:null,
            nohtyl:null,
            htwh:null,
            htyl:null,

            isLoad:true,
            grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),

            sszjjgjg:'',
            tab:'',
         
        }
    },
    async mounted(){
        
    },
    provide() {
        return {
        clfthis: this
        }
    },
    methods:{
        //获取业务定义数组
		getYwdy(){
			return this.$api.getYwdy({ ywmcxh: this.ywxh })
		},
         getFileList(){
            this.$api.getZjList({ ywbh: this.$route.query.ywbh }).then(res=>{
                 this.fileList = res.total
            })
        },
        //获取业务信息
		initYw(){
			return new Promise((reslove,reject)=>{
                this.$api.queryDetailData({ ywbh: this.ywbh }).then(res=>{
                   
                    
                })
            })
		},
        async getHtFn(callback) {
			
		},

        btnTypeFn(){
            this.btnType = {backFn:'否',btns:[]}
          
            this.isLoad = false
            this.$loading.hide()
            return false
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