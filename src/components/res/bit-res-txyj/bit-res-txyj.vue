<template>
	<div>
		<template>
			<v-dialog v-model="dialog.flag" :width="width" max-width="600px">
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
						<v-btn color="red lighten-4" @click="dialog.flag = false" rounded>取消</v-btn>
						<v-btn color="blue lighten-4" rounded @click="shenpi(click_item)">
							确认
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
				handle: {
					type: String,
				},
				width: {
					type: String,
					default: "90%"
				}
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
				this.getYjnr(this.click_item.ywxh)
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
				//审批
				shenpi(item){
					if(this.handle == 'submit'){
						this.tijiao(item)
					}else if(item.handle && item.handle == 'submit'){
						this.tijiao(item);
					}else{
						this.huitui(item);
					}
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
			}
		}
</script>

<style lang="scss" scoped>
</style>
