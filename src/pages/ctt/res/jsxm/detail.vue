<template>
	<div class="page-detail pa-3">
		<!-- 业务基本信息 -->
		<div v-if="!paramObj.xh">
			<bit-hd :data="yw_obj" :ifEdit="!is_success"></bit-hd>
		</div>

		<!-- 建设项目信息 -->
		<template>
			<div class="bit-title"><bit-title title="建设项目信息"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-form ref="form" v-model="valid">
						<!-- <v-card class="mb-5 blue lighten-5" v-for="(jsxmItem,i) in bussinfoItems" :key="i">
							<v-card-text>
								<bit-res-jsxm :jsxm="jsxmItem" class_in="pa-0 px-2" :ywbh="yw_obj.ywbh" :ifEdit="!is_success" :isAdd="isAdd" :zdxhItems="zdxhItems"></bit-res-jsxm>
							</v-card-text>
						</v-card> -->
						
						<v-expansion-panels :value="bussinfoItems.length == 1 ? 0 : panelvalue" focusable>
							<v-expansion-panel v-for="(bussinfo,i) in bussinfoItems" :key="i" active-class="" class="mb-5 blue lighten-5">
								<v-expansion-panel-header>
									<v-row dense float class="float-right">
										<v-col cols="12" class="">
											<div class="d-inline-flex align-center" style="height: 28px;">{{'序号' + (i+1) + '：'}}</div>
											<span>{{bussinfo.xmmc}}</span>
											<!-- 复制项目 -->
											<v-btn v-if="!is_success" float small right max-width="50" class="mr-2 blue lighten-1 float-right"
												   rounded dark @click.stop="copyJsxm(bussinfo)">新增</v-btn>
											<!-- 户新建时，至少保留一个户 -->
											<v-btn v-if="!is_success && bussinfoItems.length > 1" float small right max-width="50" class="mr-2 red lighten-1 float-right"
											 rounded dark @click.stop="delItem(i)">删除</v-btn>
										</v-col>
										<!-- <span>{{bussinfo.xmmc}}</span> -->
										<!-- <span  class="hspan">{{bussinfo.jzmj+"㎡"}}</span>
										<span  class="hspan">{{bussinfo.ghyt}}</span> -->
									</v-row>
								</v-expansion-panel-header>
								<v-expansion-panel-content>
									<bit-res-jsxm :jsxm="bussinfo" class_in="pa-0 px-2" :ywbh="yw_obj.ywbh" :ifEdit="!is_success" :isAdd="isAdd" :zdxhItems="zdxhItems"></bit-res-jsxm>
								</v-expansion-panel-content>
							</v-expansion-panel>
						</v-expansion-panels>
						
						
					</v-form>
					<v-row class="pa-0 ma-0">
						<v-col class="py-0 d-flex justify-space-around" cols="12">
							<v-btn color="primary" v-show="is_show_btn" @click="save()">保存</v-btn>
							<v-btn color="primary" v-show="is_btn_zx" @click="cancel()">注销</v-btn>
							<!-- <v-btn color="primary" @click="$ctt_goBack($router)">返回</v-btn> -->
						</v-col>
					</v-row>
				</div>
			</div>
		</template>
	</div>
</template>
<script>
import Vue from 'vue';
import {
	zy_add,
	zyCancel,
	zy_query,
	zy_queryywdetail,
	zy_querybycjrdwmc_all,
	zy_queryFkxx
} from '@/apis/ctt-yw/zy.js';

export default {
	data() {
		return {
			isAdd:true,//是否新建
			//form表单校验结果
			valid: true,
			is_success: true,//默认不可编辑,不保存
			is_show_btn: false,
			is_btn_zx: false,
			ywxh: null,//步骤序号
			paramObj: {},
			yw_obj:{},
			bussinfoItems: [],
			zdxhItems:[],
			ywdy:'',
			panelvalue: 0
		}
	},
	created() {
		this.$getTop()
		this.paramObj = this.$bit.router.get(this)
		console.log('列表至详细的参数',this.paramObj)
		this.yw_obj.ywdl = this.paramObj.ywdl
		this.ywdl = this.paramObj.ywdl
		this.ywxh = this.paramObj.ywxh
		this.ywdy = this.paramObj.ywdy
		this.setTitle()
		//初始化宗地数据
		// zy_querybycjrdwmc_all('zd').then(res => {
		// 	console.log('初始化',res)
		// 	if(res && res.rows && res.rows.length>0){
		// 		this.zdxhItems = res.rows
		// 	}
		// })
		//资源列表过来的  或者业务列表的详细过来
		if(this.paramObj.xh || this.paramObj.ywbh){
			this.getZdAndYw()
		}else{
			this.checkIfEdit()
		}
		console.log(this.yw_obj)
	},
	watch: {
	},
	methods: {
		setTitle(){
			if ('xj_tx' == this.ywdy||'xj_sh' == this.ywdy) {
				this.$setAppBar("建设项目新建详情")
			} else if('zx_tx' == this.ywdy||'xs_sh' == this.ywdy){
				this.$setAppBar("建设项目注销详情")
			} else {
				this.$setAppBar("建设项目详情")
			}
		},
		//查询数据
		getZdAndYw(){
			let postData = {}
			if(this.paramObj.xh){
				if(this.paramObj.type==='zyfk'){
					postData.zyxh = this.paramObj.xh
					zy_queryFkxx("jsxm",this.ywxh,postData).then(resp => {
						if(resp && resp.rows && resp.rows.length>0){
							// for(let i=0;i<resp.rows.length;i++){
							// 	resp.rows[i].sfydt+=''
       //                          //将幢的宗地不动产单元代码返回的28位截取为19位
       //                          if(resp.rows[i].zddjdydm && resp.rows[i].zddjdydm.length > 19){
       //                              resp.rows[i].zddjdydm = resp.rows[i].zddjdydm.substring(0,19)
       //                          }
							// }
							this.bussinfoItems = resp.rows
						}
						this.checkIfEdit()
					})
				}else{
					zy_query("jsxm", { xh: this.paramObj.xh }).then(resp => {
						if(resp && resp.rows && resp.rows.length>0){
							// for(let i=0;i<resp.rows.length;i++){
							// 	resp.rows[i].sfydt+=''
       //                          //将幢的宗地不动产单元代码返回的28位截取为19位
       //                          if(resp.rows[i].zddjdydm && resp.rows[i].zddjdydm.length > 19){
       //                              resp.rows[i].zddjdydm = resp.rows[i].zddjdydm.substring(0,19)
       //                          }
							// }
							this.bussinfoItems = resp.rows
						}
						this.checkIfEdit()
					})
				}
			}else if(this.paramObj.ywbh){
				postData.ywbh = this.paramObj.ywbh
				zy_queryywdetail('jsxm',postData).then(resp => {
					console.log('页面初始化数据',resp)
					//获取数据并校验数据
					this.yw_obj = resp
					if(resp && resp.jsxm && resp.jsxm.length>0){
						// for(let i=0;i<resp.zh1.length;i++){
      //                       resp.zh1[i].sfydt+=''
      //                       //将幢的宗地不动产单元代码返回的28位截取为19位
      //                       if(resp.zh1[i].zddjdydm && resp.zh1[i].zddjdydm.length > 19){
      //                           resp.zh1[i].zddjdydm = resp.zh1[i].zddjdydm.substring(0,19)
      //                       }
      //                   }
						this.bussinfoItems = resp.jsxm
					}
					this.checkIfEdit()
				})
			}
		},

		//校验是否编辑
		checkIfEdit(){
			Vue.prototype.if_entered_detail = true;
			if( this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
				if('xj_tx' == this.ywdy){
					this.is_success = false
					this.is_show_btn = true
				}else if('zx_tx' == this.ywdy){
					this.isAdd = false
				}
			}else if('zx_tx' == this.ywdy){//注销first
				this.is_btn_zx=true
				this.isAdd = false
			}else if('xj_tx' == this.ywdy && !this.paramObj.type){//新建first
				let obj = {}
				this.bussinfoItems.push(obj)
				this.is_success = false
				this.is_show_btn = true
			}else{
				this.isAdd = false
				this.is_success = true
				this.is_show_btn = false
				this.is_btn_zx = false
			}

		},
		/**
		 * 增加项目
		 */
		copyJsxm(item) {
			let copyItem= {}
			// for(let key in item) {
			// 	copyItem[key]=item[key]
			// }
			// delete copyItem.xmbh
			// delete copyItem.xmmc
			
			this.bussinfoItems.push(copyItem);
			this.panelvalue = this.bussinfoItems.length - 1;
		},
		/**删除
		 * @param {Object} i
		 */
		delItem(i) {
			this.bussinfoItems.splice(i, 1);
			this.panelvalue = i - 1;
		},
		//保存
		save() {
			//校验
			this.$refs.form.validate()
			if (this.valid) {
				// if(this.$ctt_zh1Check(this.bussinfoItems)){
					const postData = {
						ywxh: this.ywxh,
						ywbh: this.yw_obj.ywbh,
						xzqhdm: this.yw_obj.xzqhdm,
						jsxm: this.bussinfoItems
					}
					zy_add('jsxm',postData).then(resp => {
						console.log('保存返回值:',resp)
						if(resp){
							this.yw_obj = resp
							if(resp.jsxm && resp.jsxm.length>0){
								// for(let i=0;i<resp.jsxm.length;i++){
								// 	resp.zh1[i].sfydt+=''
        //                             //将幢的宗地不动产单元代码返回的28位截取为19位
        //                             if(resp.zh1[i].zddjdydm && resp.zh1[i].zddjdydm.length > 19){
        //                                 resp.zh1[i].zddjdydm = resp.zh1[i].zddjdydm.substring(0,19)
        //                             }
								// }
								
								//数据库部分字段未添加，先取消回显赋值
								// this.bussinfoItems=resp.jsxm
                                console.log(this.bussinfoItems)

							}
						}
						// this.$router.back();
						this.$message.success("操作成功")
					})
				// }
			} else {
			    this.$message.error('输入校验不合格!')
			}
		},
		//注销
		cancel(){
			const postData = {
			   ywxh: this.ywxh,
			   ywbh: this.paramObj.ywbh,
			   jsxm: this.bussinfoItems
			}
			console.log(postData)
			zyCancel('jsxm',postData).then(resp => {
				this.yw_obj = resp
				this.is_btn_zx=false
				this.$router.back();
				this.$message.success("操作成功")
			})
		}
	}
};
</script>
<style>

</style>
