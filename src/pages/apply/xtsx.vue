<template>
	<div class="page-apply pa-4">
		<v-form ref="form" lazy-validation>
			<v-card outlined>
				<v-card-text class="pa-2 pb-3 pt-1">
					<v-row class="pa-0 ma-0">
						<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
							<bit-input disabled auto-grow label="业务大类" value="系统上线"></bit-input>
						</v-col>
						<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
							<bit-input disabled label="业务细类" value="系统上线">
							</bit-input>
						</v-col>
						
					</v-row>
				</v-card-text>
			</v-card>
			<!-- 上传资料 拉取-->
			<div class="modules-div" v-if="zjlbLoadSt == 'success'">
				<template v-if="zjlbData && zjlbData.length>0">
					<up-load :ywbh="ywbh" :zjlbData="zjlbData"></up-load>
				</template>
			</div>
			<!-- 按钮 -->
			<div class="modules-div">
				<div class="btn-div">
					<v-row justify="center">
						<v-col class="px-0" cols="10" sm="7" md="6" lg="4">

							<div class="mt-2" style="display: flex;justify-content: space-around;align-items: center; width: 100%;">
								<v-btn class="px-3" x-large color="primary" @click="submitFn">确认并提交审核</v-btn>
							</div>
						</v-col>
					</v-row>
				</div>
			</div>
		</v-form>
	</div>
</template>

<script>
	import {
		formRules
	} from '@/common/validate-rules.js';
	import upLoad from '@/components/uploads/zjdata';
	import gr from '@/components/modules/gr.vue';
	import f from '@/components/modules/f.vue';
	import ql from '@/components/modules/ql.vue';
	import api from '@/apis/api-wfq.js'
	export default {

		data() {
			return {
				formRules,
				hdjdydm: null,
				grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
				isLoad: true,
				pageConfig: null,
				ywbh: '',
				ywxh: '',
				hxh: '',
				ywdy: null,
				modulesData: {},
				zjlbData: [],
				zjlbLoadSt: '',
				htwh: null,
				ldgh: {
					shh: '',
					dhh: '',
					qhh: '',
					yxdshh: ''
				}
			}
		},
		async activated() {
			let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
			//let apply = await this.$bit.session.getItem('apply');
			this.init();
			
		},
		methods: {
			//初始化
			async init() {
				this.zjlbLoadSt = '';
				this.htwh = null;
				this.ywbh = '';
				this.zjlbData = [];
				//await this.$loading.show();
				if (this.$route.query.ywbh) {
					this.ywbh = this.$route.query.ywbh;
					console.log(this.ywbh);
				}
				if (this.$route.query.ywxh) {
					this.isLoad = true;
					this.ywxh = this.$route.query.ywxh;
					console.log(this.ywxh);
				} else {
					await this.$loading.hide();
					await this.$confirm('参数错误', [{
						text: '知道了'
					}])
				}


			},
			
			//保存业务
			async saveFn(callback) {
				await document.activeElement.blur();
				if (this.$refs.form.validate()) {
					//组装数据
					this.modulesData.ywxh = this.ywxh;
					this.modulesData.ywbh = this.ywbh;

					//验证数据
					let canSave = true;

					if (canSave) {
						await api.saveDataXtsx(this.modulesData).then(async res => {
							this.ywbh = res;
							if (callback) {
								callback()
							}
						}).catch(async err => {
							await this.$loading.hide();
						})
					} else {
						await this.$loading.hide();
						await this.$confirm(`已登缺少角色!`, [{
							text: '知道了'
						}]);
					}

				} else {
					await this.$loading.hide();
					await this.$bit.scrollToErr();
				}
			},
			async submitFn() {
				await document.activeElement.blur();
				if (this.$refs.form.validate()) {
					await this.$loading.show();
					//保存
					await this.saveFn(async () => {
						await this.$api.submitData({
							hdxh: this.ywxh,
							ywbh: this.ywbh,
							yijian: '同意'
						}).then(async res => {
							await this.$loading.hide();
							await this.$message.success('提交成功!');
							this.$bit.router.replace('/index');
						}).catch(err => {
							this.$loading.hide();
						});
					}).catch(async err => {
						await this.$loading.hide();
					});
				} else {
					await this.$bit.scrollToErr();
				}
			}
		}
	}
</script>

<style>
</style>
