<template>
	<div>
		<template>
			<v-dialog v-model="dialog.flag" max-width="90%">
				<v-card v-if="dialog.flag">
					<v-card-title class="headline">
						填写意见
						<v-btn icon color="red" absolute :right="true" @click="dialog.flag = !dialog.flag">
							<v-icon>mdi-close</v-icon>
						</v-btn>
					</v-card-title>
					<v-card-text>
						<v-form ref="form" v-model="valid">
							<text-area-auto-complete :rules="validateRules.NOEmpty" label="请选择或输入意见内容" v-model="yjnr" :history.sync="yjnrList" />
						</v-form>
					</v-card-text>
					<v-card-actions>
						<v-spacer></v-spacer>
						<v-btn v-if="click_item.zt == 0 && click_item.hdwzh && click_item.hdwzh != '首活动'" color="red lighten-4" rounded
						 @click="huitui(click_item)">
							回退
						</v-btn>
						<v-btn v-if="click_item.zt == 0" color="blue lighten-4" rounded @click="tijiao(click_item)">
							提交
						</v-btn>
					</v-card-actions>
				</v-card>
			</v-dialog>
		</template>
	</div>
</template>

<script>
	import validateRules from '@/common/validate-rules'
	import { zy_query } from '@/apis/ctt-yw/zy.js'
	import TextAreaAutoComplete from '@/components/history/TextAreaAutoComplete'
	export default {
			components: {
				TextAreaAutoComplete
			},
			props: {
				click_item: {
					type: Object,
					default: () => ({})
				},
				dialog: {
				    type: Object
				},
				type: {
					type: String,
					default: "xzqhxh"
				},
			},
			data() {
				return {
					//校验规则
					validateRules: {
						...validateRules
					},
					valid: true,
					yjnr:"",
					yjnrList:[]
				}
			},
			computed:{
			},
			created() {
				this.yjnr = null;
				this.getYjnr(this.click_item.ywbh)
			},
			methods: {
				//动态获取历史意见内容
				getYjnr(ywxh) {
					this.$http.post('/v1/business/getAllYjnr', {
						ywxh
					}).then(res => {
						if (res.length > 0) {
							this.yjnrList = res.map((item) => {return item.yjnr});
							if(this.yjnrList.length > 5){
								this.yjnrList = this.yjnrList.slice(0,5)
							}
						}else{
							this.yjnrList = []
						}
					})
				},
				//提交
				tijiao(item) {
					this.$refs.form.validate();
					if (this.valid) {
						this.$ctt_workflow_submit(item.ywxh, item.ywbh, this.yjnr).then(resp => {
							this.$message.success(this.$CT.OPER_SUCCESS);
							this.dialog.flag = false;
							this.$emit('doFresh', true);
						});
					} else {
						this.$message.error(this.$CT.ERR_NULL_SPYJ);
					}
				},
				//回退
				huitui(item) {
					this.$refs.form.validate();
					if (this.valid) {
						this.$ctt_workflow_back(item.ywxh, item.ywbh, this.yjnr).then(resp => {
							this.$message.success(this.$CT.OPER_SUCCESS);
							this.dialog.flag = false;
							this.$emit('doFresh', true);
						});
					} else {
						this.$message.error(this.$CT.ERR_NULL_SPYJ);
					}
				},
				/**
				 * 确认选择
				 */
				sureSelect() {
					this.dialog.text = false
					zy_query("xzqh", {sh1dm : this.obj.lxs, sh2dm : this.obj.lxshi ,qxdm : this.obj.lxqx}).then(resp => {
						if(resp && resp.rows && resp.rows.length>0){
							this.$emit('getXzqh', resp.rows[0]);
						}
					})
				},
			}
		}
</script>

<style lang="scss" scoped>
</style>
