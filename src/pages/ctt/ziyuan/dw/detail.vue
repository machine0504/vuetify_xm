<template>
	<div class="page-detail pa-3">
		<!-- 业务基本信息 -->
		<template v-if="ywbh_yw">
			<div class="bit-title"><bit-title title="业务基本信息"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-card class="pt-2">
						<v-card-text class="py-2 px-0 pb-0" elevation="5">
							<v-row class="pa-0 ma-0">
								<template>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
										<bit-input disabled label="业务编号" :value="ywbh_yw"></bit-input>
									</v-col>
								</template>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- 单位信息 -->
		<template>
			<div class="bit-title"><bit-title title="单位信息"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3">
						<v-form ref="form" v-model="valid">
								<v-expansion-panels :disabled="ifExpan" v-model="panel">
								<v-expansion-panel v-for="(bussinfo,i) in bussinfoItems" :key="i" active-class="">
								<v-expansion-panel-header>序号{{i+1}}</v-expansion-panel-header>
								<v-expansion-panel-content>
									<bit-res-dw :dw="bussinfo" class_in="pa-0 px-2" :ifEdit="!is_success" :isAdd="isAdd" ></bit-res-dw>
								</v-expansion-panel-content>
								</v-expansion-panel>
								</v-expansion-panels>
								<v-card v-if="showBtn" class="pt-2">
								<v-card-text class="py-2 px-0 pb-0" elevation="5">
								<v-container>
								<v-row class="pa-0 ma-0">
									<v-col class="py-0 d-flex justify-space-around" cols="12">
										<v-btn width="40%" color="blue darken-1" v-show="is_show_btn" dark @click="save()">保存</v-btn>
										<v-btn width="40%" color="blue darken-1" v-show="is_btn_zx" dark @click="cancel()">注销</v-btn>
									</v-col>
								</v-row>
								</v-container>
							    </v-card-text>
								</v-card>
						</v-form>
				</div>
			</div>
		</template>
	</div>
</template>

<script>
	import {
		NOEmpty,
		IDRules,
		mobileRules,
		pasRules,
		validateCodeRules,
		fixedPhoneRules,
		intRules,
		emailRules,
        dateIsBefore,
        dateIsAfter,
	} from '@/common/validate-rules';
	import baseUrl from '@/common/baseurl.js';
	import {
		zy_add,
		zyCancel,
		zy_query,
		zy_queryywdetail
	} from '@/apis/ctt-yw/zy.js'

	export default {
		data: () => ({
			isAdd:true,//是否新建
			ifExpan:true,
			panel: 0,
			//form表单校验结果
			valid: true,
			is_success: true,//默认不可编辑,不保存
			showBtn: false,
			is_show_btn: false,
			is_btn_zx: false,
			//校验规则
			validateRules: {
				NOEmpty,
				IDRules,
				mobileRules,
				pasRules,
				validateCodeRules,
				fixedPhoneRules,
				intRules,
				emailRules,
                dateIsAfter,
                dateIsBefore,
			},
			//自动补全
			items: [],
			ywbh_yw:null,//业务编号,即保存五大功能,不是资源上的业务编号
			ywxh: null,//相当于原来的业务大类
			paramObj: null,
			yw_obj:{},
			bussinfoItems: [{
				lx:[{
					lxs:"",
					lxshi:"",
					lxqx:"",
				}]
			}],
		}),
		created() {
			this.paramObj = this.$bit.router.get(this)
			console.log('列表至详细的参数',this.paramObj)
			this.ywxh = this.paramObj.ywxh

			//资源列表过来的  或者业务列表的详细过来
			if(this.paramObj.dwxh || this.paramObj.ywbh){
				this.getZdAndYw()
			}else{
				this.checkIfEdit()
			}
		},
		computed: {},
		watch: {
		},

		methods: {
		    autocompleteQuery(v){
                return this.$http.post("/organization/query", {
                        dwqch: v
                    })
            },

			//查询数据
			getZdAndYw(){
				let postData = {}
				if(this.paramObj.dwxh){
					postData.dwxh = this.paramObj.dwxh
					postData.issfyx = "1"
					zy_query('dw',postData).then(resp => {
						//获取数据并校验数据
						this.yw_obj = resp
						if(resp && resp.rows && resp.rows.length>0){
							let lsList = resp.rows
							this.bussinfoItems=[]
							for (let i=0;i < lsList.length;i++){
								let obj = lsList[i]
								if(obj.fjdwxh){
									this.items = [{
										item_text: obj.fjdwqch,
										item_value: obj.fjdwxh
									}]
								}
								if(!obj.lx || obj.lx.length<1){
									obj.lx=[{}]
								}
								this.bussinfoItems.push(obj)
								if(this.bussinfoItems.length>1){
									this.ifExpan = false
								}
							}
						}
						this.checkIfEdit()
					})
				}else if(this.paramObj.ywbh){
					postData.ywbh = this.paramObj.ywbh
					zy_queryywdetail('dw',postData).then(resp => {
						//获取数据并校验数据
						this.yw_obj = resp
						if(this.paramObj.ywbh){
							this.ywbh_yw = this.paramObj.ywbh
						}
						if(resp && resp.dw && resp.dw.length>0){
							let lsList = resp.dw
							this.bussinfoItems=[]
							for (let i=0;i < lsList.length;i++){
								let obj = lsList[i]
								if(obj.fjdwxh){
									this.items = [{
										item_text: obj.fjdwqch,
										item_value: obj.fjdwxh
									}]
								}
								if(!obj.lx || obj.lx.length<1){
									obj.lx=[{}]
								}
								this.bussinfoItems.push(obj)
								if(this.bussinfoItems.length>1){
									this.ifExpan = false
								}
							}
						}
						this.checkIfEdit()
					})
				}
			},
			//校验是否编辑
			checkIfEdit(){
				if(this.paramObj.type && this.paramObj.type == 'tx' && this.paramObj.ywbh && this.yw_obj && this.yw_obj.ztmc && this.yw_obj.ztmc =='进行中' && this.yw_obj.hdwzh && this.yw_obj.hdwzh =='首活动'){//业务列表至详细
					if(this.ywxh == 7643 || this.ywxh == 7663 || this.ywxh == 7673 || this.ywxh == 7683){
						this.is_success = false
						this.is_show_btn=true
					}else if(this.ywxh == 7653){
						this.isAdd = false
					}
				}else if(this.ywxh == 7653 && this.paramObj.type && this.paramObj.type == 'zyzx'){//注销first
					this.is_btn_zx=true
					this.isAdd = false
				}else if(this.ywxh == 7643 && this.paramObj.type && this.paramObj.type == 'zyxj'){//新建first
					this.is_success = false
					this.is_show_btn = true
				}else{
					this.isAdd = false
					this.is_success = true
					this.is_show_btn = false
					this.is_btn_zx = false
				}
				//有一个true,就展开
				if(this.is_show_btn || this.is_btn_zx){
					this.showBtn=true
				}
			},

			/**
			 * 保存
			 */
			save() {
				console.log(this.$route.query);
				//校验
                this.$refs.form.resetValidation()
                setTimeout(() => {
                    this.$refs.form.validate()
                    if (this.valid) {
                        this.$refs.form.validate()
                        //检验邮政编码长度
                        for (let i=0;i<this.bussinfoItems.length;i++) {
                            let obj = this.bussinfoItems[i]
                            let lxlist = obj.lx
                            console.log('联系lxlist',lxlist);
                            for(let j=0;j<lxlist.length;j++){
                                if(lxlist[j].yzbm.length<6){
                                    this.$message.error('序号'+(i+1)+'的邮政编码必须为6位，请确认!')
                                    return false
                                }
                            }
                        }
                        const postData = {
                            ywxh: this.ywxh,
                            ywbh: this.ywbh_yw,
                            dw: this.bussinfoItems
                        }
                        zy_add('dw', postData).then(resp => {
                            if(resp){
                                this.ywbh_yw = resp.ywbh
                                if(resp.dw && resp.dw.length>0){
                                    this.$message.success("操作成功")

                                }
                            }
                            this.$message.success("操作成功")
                        }).catch((err) => {
                            this.$message.error(err);
                        });
                    } else {
                        this.$message.error("输入校验不合格!");
                    }
                },200)
			},
			//注销
			cancel(){
				let dwList = []
				dwList.push(this.bussinfoItems)
				//this.dw.lx = [this.lx];
				const postData = {
				   ywxh: this.ywxh,
				   ywbh: this.ywbh_yw,
				   dw: this.bussinfoItems
				}
				console.log(postData)
				zyCancel('dw',postData).then(resp => {
					this.ywbh_yw = resp.ywbh
					this.is_btn_zx=false
					this.$message.success("操作成功")
				}).catch((err) => {
					this.$message.error(err)
				})
			},

		}
	}
</script>
<style>
	.fab2 {
		bottom: calc(72px + 16px) !important;
	}
</style>
