<template>
		<!-- 活动 -->
    <div class="modules-div">
    	<div v-if="!notitle" class="bit-title"><bit-title :title="'活动'"></bit-title></div>
    	<div class="modules-content">
    		<v-card outlined>
    			<v-card-text class="pa-2 pb-3 pt-1">
    				<v-row class="pa-0 ma-0">
    					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
    						<bit-input disabled auto-grow label="业务编号" v-model="hdData.ywbh"></bit-input>
    					</v-col>
    					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
    						<bit-input disabled auto-grow label="智果类型" v-model="hdData.zglx"></bit-input>
    					</v-col>
    					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
    						<bit-input disabled auto-grow label="业务创建人" v-model="hdData.cjrmc"></bit-input>
    					</v-col>
    					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
    						<bit-input disabled auto-grow label="创建时间" v-model="hdData.cjsj"></bit-input>
    					</v-col>
    				</v-row>
    			</v-card-text>
    		</v-card>
    	</div>
        
    	<div v-if="!notitle" class="bit-title"><bit-title :title="'半天报'"></bit-title></div>
    	<div class="modules-content">
    		<v-card outlined>
    			<v-card-text class="pa-2 pb-3 pt-1">
    				<v-row class="pa-0 ma-0">
    					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
    						<bit-input disabled auto-grow label="所在省份" v-model="hdData.szsheng"></bit-input>
    					</v-col>
    					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
    						<bit-input disabled auto-grow label="所在市" v-model="hdData.szshi"></bit-input>
    					</v-col>
    					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
    						<bit-input disabled auto-grow label="所在区/县" v-model="hdData.szqx"></bit-input>
    					</v-col>
    					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
    						<bit-input disabled auto-grow label="工作内容" v-model="hdData.zg"></bit-input>
    					</v-col>
    					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
    						<bit-input disabled auto-grow label="说明" v-model="hdData.shm"></bit-input>
    					</v-col>
    				</v-row>
    			</v-card-text>
    		</v-card>
    	</div>
    	<div v-if="getisfont!='详情'" class="bit-title"><bit-title :title="'审批意见'"></bit-title></div>
    	<div v-if="getisfont!='详情'" class="modules-content">
    		<v-card outlined>
    			<v-card-text class="pa-2 pb-3 pt-1">
    				<v-row class="pa-0 ma-0">
    					<v-col>
    						<bit-input  auto-grow label="意见填写" v-model="yijian"></bit-input>
    					</v-col>
    				</v-row>
    				<v-row class="v-btnclass pa-0 ma-0">
    					<v-col>
    						<v-btn color="primary"   class="mr-2" @click="agree()">同意</v-btn>
    					</v-col>
    					<v-col>
    						<v-btn color="primary" dark  class="mr-2" @click="disagree()">不同意</v-btn>
    					</v-col>
    				</v-row>
    			</v-card-text>
    		</v-card>
    	</div>
		<div v-if="getisfont=='详情'" class="modules-content">
    		<v-card outlined>
    			<v-card-text class="pa-2 pb-3 pt-1">
    				<v-row class="backbtnclass pa-0 ma-0">
    					<v-col>
    						<v-btn class="div mr-2" color="primary" dark @click="goback()" >返回</v-btn>
    					</v-col>
    				</v-row>
    			</v-card-text>
    		</v-card>
    	</div>
    </div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
import {
  getHalfDaysListApi,
  getywxhListApi,
  submitDateApi,
  gobackApi,
} from "../../../apis/halfDayNews";
export default {
	name:'hd',
  props:{
		config:{
			type:Object,
			default:()=>{
				return {}
			}
		},
		data:{
			type:Object,
			default:()=>{
				return {}
			}
		},
		title:{
			type:String,
			default:''
		},
		ywbh:{
			type:[String,Number],
			default:''
		},
		notitle:{
			type:Boolean,
			default:false
		}
	},
	data(){
		return{
			formRules,
            hdData:{},
            yijian:null,
			hdxh: null,
			getisfont:null
		}
	},
	created() {
		this.hdData = this.$route.params;
		this.getisfont=this.$route.params.isfont;
		console.log(this.hdData)
	},
	watch:{
		data(nVal,oVal){
			this.hdData = nVal;
		}
    },
    methods:{
		//返回
		goback(){
			this.$router.replace('btbList')
		},
        //同意
        agree(){
            console.log(this.hdData.hdxh)
            if(this.hdData.hdxh==18309){
                this.auditDateNews();
            }else if(this.hdData.hdxh==18312){
                this.agreeDateNews();
            }
        },
        //不同意
        disagree(){
            if(this.hdData.hdxh==18309){
                this.disauditDateNews();
            }else if(this.hdData.hdxh==18312){
                this.disagreeDateNews();
            }
        },
        //部门经理同意审核数据
        async auditDateNews() {
			this.yijian='同意';
            await submitDateApi({
            hdxh: this.hdData.hdxh, // * 业务序号（对应流程步骤的序号）
            ywbh: this.hdData.ywbh, // * 业务编号
            yijian: this.yijian, // * 意见内容。
                }).then(() => {
			this.$message.success("操作成功");
            this.$router.replace('btblist?hdxh=18309');
            });
            this.yijian = null;
        },
        //部门经理不同意审核数据
        async disauditDateNews() {
        if (this.yijian != null) {
            await gobackApi({
            hdxh: this.hdData.hdxh, // * 业务序号（对应流程步骤的序号）
            ywbh: this.hdData.ywbh, // * 业务编号
            yijian: this.yijian, // * 意见内容。
            })
            .then(() => {
            this.$message.success("操作成功");
            this.$router.replace('btblist?hdxh=18309');
            });
            this.yijian = null;
        } else {
            this.$message.error("意见填写不能为空。015HZJ");
            }
        },
        //总经理同意审核数据
     agreeDateNews() {
		 this.yijian='同意';
         submitDateApi({
          hdxh: this.hdData.hdxh, // * 业务序号（对应流程步骤的序号）
          ywbh: this.hdData.ywbh, // * 业务编号
          yijian: this.yijian, // * 意见内容。
        })
        .then(() => {
            this.hdData.hdxh==18312
            this.$message.success("操作成功");
            this.$router.replace('btblist?hdxh=18312');
        });
        this.yijian = null;
    },
    //总经理不同意审核数据
    async disagreeDateNews() {
      if (this.yijian != null) {
        await gobackApi({
          hdxh: this.hdData.hdxh, // * 业务序号（对应流程步骤的序号）
          ywbh: this.hdData.ywbh, // * 业务编号
          yijian: this.yijian, // * 意见内容。
        })
        .then(() => {
            this.hdData.hdxh==18312
        	this.$message.success("操作成功");
            this.$router.replace('btblist?hdxh=18312');
        });
        this.yijian = null;
      } else {
        this.$message.error("意见填写不能为空。015HZJ");
      }
    },
    }
}

</script>
<style lang="scss" scoped>
    .modules-content {
    	margin: 8px auto;
			position: relative;
    }
    .zj-title {
    	padding: 0 10px;
    	color: #999;
    }
    .v-btnclass{
        display: flex;
        justify-content: center;
        align-content: center;
        div{
            text-align: center;
        }
    }
	
    .backbtnclass{
        display: flex;
        justify-content: center;
        align-content: center;
		.col{
			max-width: 65%;
		}
        .div{
			margin: 0 auto;
            text-align: center;
			width: 80%;
        }
    }
    .add-btn{
    	min-width: initial !important;
    	padding: 0 !important;
    }
    .del-btn{
    	position: absolute;
    	right: 5px;
    	top: 2px;
    	z-index: 1;
    	min-width: initial !important;
    	padding: 0 !important;
    }
</style>
