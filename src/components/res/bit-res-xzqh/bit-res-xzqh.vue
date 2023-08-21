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
									<v-col v-if="versionType.indexOf('重庆')<0" cols="12" sm="6" class="py-0">
										<bit-select required label="省名称" v-model="obj.lxs" :items="sheng" 
										 item-text="dickey" @change="shengchange" item-value="dicvalue"  :rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col cols="12" sm="6" class="py-0">
										<bit-select required label="市名称" v-model="obj.lxshi" :items="shi"
										 item-text="dickey" @change="shichangge" item-value="dicvalue"  :rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col cols="12" sm="6" class="py-0">
										<bit-select required label="区县名称" v-model="obj.lxqx" :items="qx"
										 item-text="dickey" item-value="dicvalue"  :rules="validateRules.NOEmpty"></bit-select>
									</v-col>
								</v-row>
							</v-card-text>
							<v-card-actions>
								<v-col class="pt-0 d-flex justify-space-around" cols="12">
									<v-btn x-large color="primary" @click="dialog.text = false">关闭</v-btn>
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
	import { zy_query } from '@/apis/ctt-yw/zy.js'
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
					sheng:[],
					shi:[],
					qx:[],
					versionType: window.baseConfig.versionType,
				}
			},
			computed:{
			},
			created() {
				this.sheng = JSON.parse(localStorage.getItem('allXZQH'))
				this.$ctt_getXzqh()
				if(this.versionType.indexOf('重庆')>=0){
					this.obj.lxs = '500000'
					this.shengchange(500000)
				}else{
					let reg = new RegExp('测试','g')
                    let chengshi = this.versionType.replace(reg,'')
					this.sheng.forEach(sheng=>{
                        if(sheng.dickey.indexOf(chengshi)>=0){
                            this.obj.lxs = sheng.dicvalue
							this.obj.lxshi = ''
							this.obj.lxqx = ''
							this.shengchange(610000)
						}
						sheng.shiList.forEach(shi=>{
                            if(shi.dickey.indexOf(chengshi)>=0){
								this.obj.lxs = sheng.dicvalue+''
								this.obj.lxshi = shi.dicvalue +''
								this.obj.lxqx = ''
								this.shengchange(sheng.dicvalue+'')
							}
						})
					})
					this.$forceUpdate();
				}
				
			},
			methods: {
				/**
				 * 确认选择
				 */
				sureSelect() {
					this.dialog.text = false
					let s_shi = this.obj.lxshi ;
					if(this.versionType.indexOf('济源')>=0){
						s_shi ='419001'
					}
					zy_query("xzqh", {sh1dm : this.obj.lxs, sh2dm : s_shi ,qxdm : this.obj.lxqx}).then(resp => {
						console.log(resp)
						if(resp && resp.rows && resp.rows.length>0){
							this.$emit('getXzqh', this.obj,{qx:resp.rows[0].qxmc,sheng:resp.rows[0].sh1mc,shi:resp.rows[0].sh2mc,});
						}
					})
					this.$emit('getXzqhdw', this.obj);
				},

				shengchange(e){
					this.sheng.forEach(sheng=>{
						if(sheng.dicvalue==e) {
							this.shi = sheng.shiList
							if(this.qx.length>0){
								let shengcode = sheng.dicvalue + ''
								let qucode = this.qx[0].dicvalue + ''
								let shicode = this.lxshi + ''
								if(shicode.length>2){
									if(shengcode.substring(0,2)!=shicode.substring(0,2)){
										this.obj.lxshi = null
									}
								}
                                if(shengcode.substring(0,2)!=qucode.substring(0,2)){
									this.qx = this.shi[0].qxList
									this.obj.lxqx = ''
								}
							}else{
                                this.qx = this.shi[0].qxList
								this.obj.lxqx = ''
							}
							
						}
					})
				},
				shichangge(e){
					this.shi.forEach(shi=>{
						if(shi.dicvalue==e) {
							this.qx = shi.qxList
						}
					})
				},
			}
		}
</script>

<style lang="scss" scoped>
</style>
