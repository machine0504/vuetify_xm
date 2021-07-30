<template>
<div class="page-apply-yuShou" v-if="!ifShow" >
    <div class="step">
			<div>
				<v-tabs v-model="Step"  >
				
					<v-tab :value="0">1.业务</v-tab>
					<v-tab :value="1">2.开发企业</v-tab>
					<v-tab :value="2">3.项目</v-tab>
					<v-tab :value="3">4.幢</v-tab>
					<v-tab :value="4">5.进度</v-tab>
					<v-tab :value="5">6.销售方式</v-tab>
					<v-tab :value="6">7.抵押情况</v-tab>
					<v-tab :value="7">8.价格备案情况</v-tab>
					<v-tab :value="8">9.预售资金监管</v-tab>
					<v-tab :value="9">10.物业服务</v-tab>
					<!-- <v-tab :value="10">11.白蚁防治和质量责任承担</v-tab> -->
					<v-tab :value="10">11.预售节能环保</v-tab>
					<v-tab :value="11">12.信息公开</v-tab>
					<v-tab :value="12">13.预售行为承诺</v-tab>
					
				</v-tabs>
			</div>
		</div>
		
			<div class="pa-2" v-show="Step == 0">
						<!-- 活动 -->
					<div class="modules-div">
						<v-card flat>
						<!-- <div class="bit-title"><bit-title title="活动"></bit-title></div> -->
						<div class="modules-content" style="margin-top: 20px;">
							<v-card outlined>
								<v-card-text class="pa-2 pb-3 pt-1">
									<v-row class="pa-0 ma-0">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" v-model="ywbh"></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
											<bit-input disabled auto-grow label="业务名称" :value="nameExit(ywdy.ywdy.hdmc)"></bit-input>
										</v-col>
									</v-row>
								</v-card-text>
							</v-card>
						</div>
						</v-card>
					</div>
			</div>
			
			<!-- 企业 -->
			<div class="pa-2 paddingbox" v-show="Step == 1">
				<kaifaqiye :ywbh="ywbh" :ywdy="ywdy"  :data="kaifaqiye"  :fr='fr' :dlr='dlr' :fzr='fzr'></kaifaqiye>
			</div>
			<!-- 项目 -->
			<div class="pa-2 paddingbox" v-show="Step == 2">
				<xiangmu :ywbh="ywbh" :ywdy="ywdy" :data="ywData"></xiangmu>
			</div>
			<!-- 幢 -->
			<div class="pa-2 paddingbox" v-show="Step == 3">
				<zhuang :ywbh="ywbh" :ywdy="ywdy" :data="ywData" :canEdit='canEdit'></zhuang>
			</div>
			<!-- 进度 -->
			<div class="pa-2 paddingbox" v-show="Step == 4">
				<jingdu :ywbh="ywbh" :ywdy="ywdy" :data="ywData" :canEdit='canEdit'></jingdu>
			</div>
		
			<!-- 6.销售计划 -->
			<div class="pa-4 paddingbox" v-show="Step == 5">
				<xsfa :ywbh="ywbh" :ywdy="ywdy" :data="ywData" :dwinfoData="dwinfoData"></xsfa>
			</div>

			<!-- 7.抵押 -->
			<div class="pa-2 paddingbox" v-show="Step == 6">
				<dyqk  ref="dyqk" :ywbh="ywbh" :ywdy="ywdy" :data="ywData" :dwinfoData="dwinfoData"></dyqk>
			</div>
            <!-- 价格备案情况 -->
			<div class="pa-4 paddingbox" v-show="Step == 7">
                <jiagebeian ref="jiagebeian" v-if='!ifShow' :ywbh="ywbh" :ywdy="ywdy" :data="ywData" :canEdit='canEdit'></jiagebeian>
			</div>
			
			<!-- 8.预售资金监管 -->
			<div class="pa-4 paddingbox" v-show="Step == 8">
				<zijin :ywbh="ywbh" :ywdy="ywdy" :canEdit='canEdit' :data="ywData"></zijin>
			</div>

			<!-- 9.物业服务 -->
			<div class="pa-4 paddingbox" v-show="Step == 9">
				<wuyefuwu :ywbh="ywbh" :ywdy="ywdy" :canEdit='canEdit' :data="ywData" :wyfwqy='wyfwqy' :wybabm='wybabm' :wyxpqy='wyxpqy' ></wuyefuwu>
			</div>

			<!-- 11.预售节能环保 -->
			<div class="pa-4 paddingbox" v-show="Step == 10">
				<jieneng :ywbh="ywbh" :ywdy="ywdy" :canEdit='canEdit' :data="ywData"  ></jieneng>
			</div>


		<div class="classbts">
			<div class="btn-div">
				<v-row justify="center">
					<v-col class="px-0" cols="10" sm="7" md="6" lg="4">
						<bit-tip tip="请仔细核对并确认以上信息真实有效" center nowrap ></bit-tip>
						<div class="mt-2" style="display: flex;justify-content: space-around;align-items: center; width: 100%;">
							<v-btn class="px-3" x-large dark color="#FF9652" @click="submitFn">提交管理部门</v-btn>
							<v-btn class="px-3" x-large dark color="#FF9652" @click="saveFn">保存</v-btn>
						</div>
					</v-col>
				</v-row>
			</div>
		</div>
</div>
</template>

<script>
import { nameExit } from '@/pages/apply/name';
import xsfa from '@/components/yushou/xsfa.vue';
import dyqk from '@/components/yushou/dyqk.vue';
import kaifaqiye from '@/components/yushou/kaifaqiye.vue';
import xiangmu from '@/components/yushou/xiangmu.vue';
//import upLoad from '@/components/uploads/zjdata';
import zhuang from '@/components/yushou/zhuang';
import jingdu from '@/components/yushou/jingdu';
import zijin from '@/components/yushou/zijin';
import wuyefuwu from '@/components/yushou/wuyefuwu';
import jieneng from '@/components/yushou/jieneng';
import jiagebeian from '@/components/yushou/jiagebeian';
import Vue from 'vue'
export default {
	components: { kaifaqiye,xiangmu,zhuang,jingdu,xsfa,zijin,wuyefuwu,jieneng,dyqk,jiagebeian},
    name:'xiaoshoufangan',
	data(){
		return {
			//值不产生改变
			Step:0,
			ywdy: null,
			ywbh:null,
			ywxh:null,
			ifShow:true,
			nameExit,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            hdjdydm:'',
			danyuanIndex:[],
			allChoose:[],
			//三个角色
			fr:{
				grlb: "法定代表人"
			},
			dlr:{
				grlb: "法定代理人"
			},
			fzr:{
				grlb:"项目负责人",
			},
			kaifaqiye:{},

			//销售方案需要的对象
			dwinfoData:{},

			//物业服务需要
			qqwygl:'',
			wybabm:{
				dwlb:"住建/房管",
				grlb:"住建/房管",
				zjlb:"统一社会信用代码",
				js:"住建/房管"
			},
			wyxpqy:{
				dwlb:"业主委员会",
				grlb:"业主委员会",
				zjlb:"统一社会信用代码",
				js:"住建/房管"
			},
			wyfwqy:{
				dwlb:"物管企业",
				grlb:"物管企业",
				zjlb:"统一社会信用代码",
				js:"住建/房管"
			}
		}
	},
	async mounted(){
		this.$loading.show();
        this.ywbh = this.$route.query.ywbh
		await this.getYwdy()
		await this.getDanwei()
		await this.init()
		await this.xzqhByBdcdyh(this.hdjdydm)
		await this.getZjjgxxByZh1Info()

		this.ifShow = false
	},
	methods:{
		init(){
			
			//先获取业务定义
			return new Promise((reslove,reject)=>{
				this.$loading.show()
				 
			
				//再获取详情
				this.$api.queryDetailData({ywbh:this.ywbh}).then(res=>{
					this.ifShow = true
					this.ywxh = res.ywxh;
					this.ywbh = res.ywbh;
					this.ywData  =  res
                    console.log(this.ywData)
					//开发企业页签数据处理
					let showfzr = false
					let showfr = false
					let showdlr = false
					this.ywData.jd_gr.forEach(item=>{
						if(item.qllb=='所有权'&&item.js=='出让方'){
							this.kaifaqiye = item
							item.grxx.forEach(itemt=>{
								
								if(itemt.grlb == '法定代表人'){
									this.fr = itemt
								}
								if(itemt.grlb=='法定代理人'){
									this.dlr = itemt
								}
								if(itemt.grlb == '项目负责人'){
									showfzr = true
									this.fzr = itemt}
							})
						}
						if(item.dwlb == '物管企业'){
							this.wyfwqy = item
						}
						if(item.dwlb == '住建/房管'){
							this.wybabm = item
						} 
						if(item.dwlb == '业主委员会'){
							this.wyxpqy = item
						}
					})
					
					//判断是否存在 项目负责人 法定代理人  法定代表人
					if(!showfzr){
						this.kaifaqiye.grxx.push(this.fzr)
					}
					if(!showfr){
						this.kaifaqiye.grxx.push(this.fr)
					}
					if(!showdlr){
						this.kaifaqiye.grxx.push(this.dlr)
					}
					
					//幢数据处理
					this.hdjdydm = this.ywData.jd_f.zhlist[0].hlist[0].hdjdydm
					
					this.$loading.hide()
					reslove()
				})
			})
			
		},
		//获取ywdy
		getYwdy(){
			return new Promise((reslove,reject)=>{
                this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(async res => {
						this.ywdy = res;
						if (this.ywdy.ywxl.length == 0) {
							this.ywdy.ywxl.push(this.ywdy.ywdy);
						}
						this.selectYwxl = this.ywdy.ywdy.ywdyxh;
						if(this.ywdy.hddy.hdwzh=='首活动' && this.ywdy.hddy.xtmc == '一体化' ){
							this.canEdit = true;
						}else{
							this.canEdit = false;
						}
						reslove()
				})
			})
		},
		//获取单位信息
        getDanwei(){
			return new Promise((reslove,reject)=>{
                this.$api.getDwInfo({ dwqch: this.grInfo.dwinfo.dwqch, zjhm: this.grInfo.dwinfo.zjhm ? this.grInfo.dwinfo.zjhm : '' }, { errorHandle: false }).then(res => {
					this.dwinfoData = res ? res : {};
					reslove()
				})
			})
		},
		//获取省市县
		 xzqhByBdcdyh(bdcdjdydm){
			return new Promise((reslove,reject)=>{
                this.$loading.show()
				this.$api.xzqhByBdcdyh({bdcdyh:bdcdjdydm}).then(res=>{
						if(this.ywData.jd_f.qx&&this.ywData.jd_f.qx.length==6&&typeof +this.ywData.jd_f.qx == 'number'){
							this.ywData.jd_f.sheng = this.ywData.jd_f.qx.substring(0,2)+'0000';
							this.ywData.jd_f.shi = this.ywData.jd_f.qx.substring(0,4)+'00';
							this.ywData.jd_f.qx = this.ywData.jd_f.qx.substring(0,6)+'';
						}else{
							this.ywData.jd_f.sheng = res.sh1dm?res.sh1dm:'';
							this.ywData.jd_f.shi = res.sh2dm?res.sh2dm:'';
							this.ywData.jd_f.qx = res.qxdm?res.qxdm:'';
						}
					
					reslove()
					this.$loading.hide()
				})
			})
			
		},
		
        //获取资金监管协议
		getZjjgxxByZh1Info(){
			return new Promise((reslove,reject)=>{
                let sendPost={
				"dwqch": this.grInfo.dwinfo.dwqch,
				"zxh":this.ywData.jd_f.zhlist[0].zxh,
				"zl":this.ywData.jd_f.zhlist[0].zl,
			}
			this.$loading.show()
			 this.$http.post("getZjjgxxByZh1Info", sendPost).then(async res => {
				console.log("读取资金监管参数=====res",res);
				if(res){
					this.ywData.jd_f.zjjgyhqch = res.zjjgyhqch;
					this.ywData.jd_f.jgzjzh = res.jgzjzh;
					this.ywData.jd_f.jgxybh = res.jgxybh;
				}
				reslove()
				this.$loading.hide();
				})
			})
			
		},
		submitFn(){

		},

		async saveFn(){
			 this.$loading.show()
			 
			 //判断是否存在以下三中企业
			 let dw = ''
			 this.ywData.jd_gr.forEach(item=>{
                dw = dw + item.dwlb
			 })
			 if(dw.indexOf('物管企业')<0){
				 this.ywData.jd_gr.push(this.wyfwqy)
			 }
			 if(dw.indexOf('住建/房管')<0){
				 this.ywData.jd_gr.push(this.wybabm)
			 }
			  if(dw.indexOf('住建/房管')<0){
				 this.ywData.jd_gr.push(this.wyxpqy)
			 }
            if(this.$refs.jiagebeian){
				 this.$refs.jiagebeian.savezhuang()
			}
            if(this.$refs.dyqk&&this.$refs.dyqk.saveYsxkdyxxFn){
				await this.$refs.dyqk.saveYsxkdyxxFn().then(async res=>{
					await this.$api.saveData(this.ywData).then(async res => {
						await this.init()
						this.ifShow = false
					}).catch(async err => {
						await this.$loading.hide();
						this.ifShow = false
					});
				})
			}else{
				await this.$api.saveData(this.ywData).then(async res => {
					await this.init()
					this.ifShow = false
				}).catch(async err => {
					await this.$loading.hide();
					this.ifShow = false
				});
			}
			 
		},
	}
}
</script>

<style lang="scss" scoped>

.page-apply-yuShou{
	.classbts {
		position: fixed;
		margin-left: auto;
		margin-right: auto;
		width: 100%;
		bottom: 0px;
		z-index:1000;
	}
	overflow-y: scroll;
	margin-top: 30px;
	margin-bottom: 100px;
	background-color: white;
	font-size: 14px;
	.modules-content.pt-3{
		margin-bottom: 20px;
	}
	.modules-content {
		width: 100%;
		margin-top: 4px;
		margin-bottom: 8px;
		position: relative;
	}
	.add-btn {
		min-width: initial !important;
		padding: 0 !important;
		margin-right: 4px;
	}
	.del-btn-div {
		width: 100%;
		display: flex;
		justify-content: flex-end;
		align-items: center;
		margin-bottom: -12px;
	}
	.del-btn {
		position: relative;
		right: 9px;
		top: 2px;
		z-index: 1;
		min-width: initial !important;
		padding: 0 !important;
	}
	.step-tools{
		position: fixed;
		right:10px;
		bottom: 150px;
		z-index: 4;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		.tool{
			display: flex;
			justify-content: center;
			align-items: center;
			background-image: linear-gradient(to left, #FFC35E, #FFA15B, #FB8633);
			color: #fff;
			width: 50px;
			height: 50px;
			border-radius: 50px;
			overflow: hidden;
			opacity: .8;
			position: relative;
			cursor: pointer;
			margin-top: 1px;
		}
		.tool_none{
			display: flex;
			justify-content: center;
			align-items: center;
			width: 50px;
			height: 50px;
			border-radius: 50px;
			overflow: hidden;
			opacity: .8;
			position: relative;
			cursor: pointer;
			margin-top: 1px;
		}
		.tool:hover{
			background-image: linear-gradient(to left, #FB8633, #FB8633, #FB8633);
		}
		.tool>i{
			color: #fff;
			font-size: 22px;
		}
	}
	.info-box{
	   
	    width: 100%;
	    .info-box-item{
	        height: 172px;
	        width: 100%;
	        padding-left: 20px;
	        box-sizing: border-box;
	        .info-title{
	            width: 100%;
	            height: 24px;
	            span{
	                  display: inline-block;
	                  width: 6px;
	                  
	                  height: 13px;
	                  background-color: #FFB25A;
	                  margin-right: 8px;
	            }
	        }
	        .info-file{
	            padding: 12px;
	            margin:  0 40px;
	           
	            height: 126px;
	            box-sizing: border-box;
	            position: relative;
	            .input{
	                position: absolute;
	                z-index: 10;
	                left: 12px;
	                top: 12px;
	                width: 102px;
	                height: 102px;
	                background: none;
	                cursor: pointer;
	                input{
	                    display: none;
	                }
	                label{
	                    display: inline-block;
	                    width: 100%;
	                    height: 100%;
	                   cursor: pointer;
	                }
	            }
	            .upload-file {
	                width: 102px ;
	                height: 102px ;
	                border: 1px dashed #8a8a8a;
	                padding-top: 0px ;
	                box-sizing: border-box;
	                margin-top: 0px ;
	                border-radius: 10px;
	                position: relative;
	               img{
	                    width: 100px ;
	                    height: 100px ;
	               }
	               .file-title{
	                   position: absolute;
	                   bottom: -30px;
	                   left: 50%;
	                   height: 30px;
	                   text-align: center;
	                   font-size: 16px;
	                   line-height: 30px;
	                   width: 200px;
	                   overflow:hidden;
	                   text-overflow:ellipsis;
	                    white-space:nowrap;
	                   transform: translate(-50%,0);
	               }
	               .delete-img{
	                    position: absolute;
	                    top:-15px;
	                    right: -15px;
	                    width: 30px;
	                    height: 30px;
	                    cursor: pointer;
	               }
	              
	              }
	        }
	    }
	}
	.a-upload {
		width:150px;
	    padding: 4px 10px;
	    height: 30px;
	    line-height: 20px;
	    position: relative;
	    cursor: pointer;
	    color: #888;
	    background: rgb(241, 242, 243);
	    border: 1px solid #ddd;
	    border-radius: 4px;
	    overflow: hidden;
	    display: inline-block;
		text-align: center;
	    *display: inline;
	    *zoom: 1
	}
	
	.a-upload  input {
	    position: absolute;
	    font-size: 100px;
	    right: 0;
	    top: 0;
	    opacity: 0;
	    filter: alpha(opacity=0);
	    cursor: pointer
	}
	
	.a-upload:hover {
	    color: #444;
	    background: #eee;
	    border-color: #ccc;
	    text-decoration: none
	}

	.step{
		position: fixed;
		right:0px;
		top: 60px;
		z-index: 4;
		width: 100%;
		// height: 60px;
		background-color: #ffffff;
		// padding-top: 9px;
		// padding-left: 8px;
		.title1{
			color: #545454;
			float: left;
			margin-right: 20px;
			margin-top: 5px;
		}
		.step_1{
			float: left;
			width: 80px;
			margin-left: -40px;
		}
		.value{
			margin-left: auto;
			margin-right: auto;
			width: 30px;
			height: 30px;
			border-radius: 30px;
			border: solid 1px #BEBEBE;
			text-align: center;
			padding-top: 3px;
			color: #BEBEBE;
		}
		.valuePre{
			margin-left: auto;
			margin-right: auto;
			width: 30px;
			height: 30px;
			border-radius: 30px;
			text-align: center;
			padding-top: 1px;
			background-color: #FFA95B;
			font-size: 18px;
			color: #ffffff;
		}
		.title_1{
			color: #FFA95B;
			text-align: center;
			margin-top: 4px;
		}
		.v-slide-group__prev{
			display: none!important;
		}
		.v-tab--active{
			background-color: #FFF2E8!important;
			color:#F6844A!important;
		}
	}
}
//楼盘表的-----
		.stepper1{
			.error--text{
				color: rgb(85, 85, 85)!important;
			}
		}
		.stepperA{
			.v-carousel__item{
				height: auto!important;
				min-height:80px;
				// max-height:calc(100% - 100px); 
				max-height: calc(100vh - 100px); 
				// max-height: 400x;
			}
		}
		
		.ps__rail-x {
		  display: block;
		  z-index: 99; /*大于fixed table 的z-index*/
		}
		.aaa{
		  color:#3b8347;
		  border: solid 1px #d1d4d6;
		  text-align: center;
		  background-color: #f56839;
		  overflow-x: hidden;
		}
		.chaoChu{
		  white-space: nowrap;
		  overflow-x: scroll;
		}
		.chaoChu_col{
		  display:inline-block;
		  width: 100px;
		  margin-right: 10px;
		  margin-top: 12px;
		}
		
		.neibu_col{
		  position: relative;
		  top: 0;
		  height:100%;
		  overflow-x: scroll;
		  white-space: nowrap;
		  padding: 0;
		}
		.classCard{
		  /* background-color: #007ae1!important;
		  color: #000; */
		  width: 100px;
		  height: 30px;
		}
		.classCardWu{
		  width: 100px;
		  height: 26px;
		  background-color: #EAE9E8!important;
		  border: dashed 1px #ABF1CA;
		}
		.classCardWu2{
		  width: 100px;
		  height: 26px;
		}
		.spanZi{
		  position: absolute;
		  top:10%;
		  bottom: 0%;
		  left: 0;
		  right: 0%;
		  z-index: 4;
		  font-weight: bold;
		  color: #313131;
		}
		.spanZi_jg{
		  position: absolute;
		  bottom: 10%;
		  left: 5%;
		  right: 0%;
		  z-index: 4;
		  font-weight: bold;
		  color: #313131;
		}
		
		.spanIcon{
		  position: absolute;
		  left: 0%;
		  z-index: 5
		}
		#bbb{
		  padding: 0;
		//   margin-top: 15.9px;
		  margin-left: 10px;
		  /*  */
		  height: 50px;
		}
		.checkBox{
		  display: inline;
		}
.paddingbox{
	padding-bottom: 100px !important;
}
		//楼盘表的-----
</style>