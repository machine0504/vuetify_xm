<template>
	<div>
		<template>
			<v-row justify="center" v-if="ifEdit">
				<v-dialog v-model="dialog.text" max-width="800px">
					<v-card>
						<v-form ref="form_piliang" v-model="valid_piliang">
							<div class="bit-title">
								<bit-title title="选择行政区划"></bit-title>
							</div>
							<v-card-text class="pb-0">
								<v-row>
									<v-col cols="12" sm="6" class="py-0">
										<bit-select required label="省名称" v-model="obj.lxs" :items="$ctt_xzqh_lxs(obj)" 
										 item-text="dickey" item-value="dickey"  :rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col cols="12" sm="6" class="py-0">
										<bit-select required label="市名称" v-model="obj.lxshi" :items="$ctt_xzqh_lxshi(obj)"
										 item-text="dickey" item-value="dickey"  :rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col cols="12" sm="6" class="py-0">
										<bit-select required label="区县名称" v-model="obj.lxqx" :items="$ctt_xzqh_lxqx(obj)"
										 item-text="dickey" item-value="dickey"  :rules="validateRules.NOEmpty"></bit-select>
									</v-col>
								</v-row>
							</v-card-text>
							<v-card-actions>
								<v-col class="pt-0 d-flex justify-space-around" cols="12">
									<v-btn x-large color="primary" @click="sureSelect()">确认</v-btn>
								</v-col>
							</v-card-actions>
						</v-form>
					</v-card>
				</v-dialog>
			</v-row>
		</template>
	</div>
</template>

<script>
	import validateRules from '@/common/validate-rules'
	import { zy_querybycjrdwmc_all,zy_query } from '@/apis/ctt-yw/zy.js'
	export default {
			props: {
				ifEdit: {
					type: Boolean,
					default: false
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
					valid_piliang: true,
					obj: {
						lxs:"",
						lxshi:"",
						lxqx:"",
					},
				}
			},
			computed:{
			},
			created() {
				this.$ctt_getXzqh()
			},
			methods: {
				/**
				 * 确认选择
				 */
				sureSelect() {
					this.dialog.text = false
					let sh1mc = this.obj.lxs
					let sh2mc = this.obj.lxshi
					let qxmc = this.obj.lxqx
					zy_query("xzqh", {sh1mc : sh1mc, sh2mc : sh2mc ,qxmc : qxmc}).then(resp => {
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
