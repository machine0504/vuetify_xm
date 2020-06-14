<template>
    <v-container id="wrap" fluid>
        <v-container id="head">
        </v-container>
        <v-form
                ref="form"
                v-model="valid"
        >
            <v-container id="content">
                <v-row dense>
					<v-col cols="12" sm="3">
						<v-text-field
							outlined
							dark
							label="业务编号"
							color="#9575cd"
							v-model="zhxj.ywbh"
							:loading="isLoading"
							disabled
							dense
						></v-text-field>
					</v-col>
                    <v-col cols="12" sm="3">
                        <v-text-field
							outlined
							dark
							label="宗地序号"
							color="#9575cd"
                            v-model="zhxj.zdxh"
							:rules="validateRules.intRules"
							dense
						></v-text-field>
                    </v-col>
                    <v-col cols="12" sm="3">
                        <v-text-field
							outlined
							dark
							label="幢序号"
							color="#9575cd"
							v-model="zhxj.zxh"
							disabled
							dense
                        ></v-text-field>
                    </v-col>
                    <!-- <v-col cols="12" sm="3">
                        <v-text-field
							outlined
							dark
							label="建筑物状态"
							color="#9575cd"
							v-model="zhxj.jzhwzht"
							disabled
							dense
                        ></v-text-field>
                    </v-col> -->
                    <v-col cols="12" sm="3">
                        <v-text-field
							outlined
							dark
							label="幢登记单元代码"
							color="#9575cd"
							v-model="zhxj.zhdjdydm"
							:rules="validateRules.intRules"
							dense
                        ></v-text-field>
                    </v-col>
                    <v-col cols="12" sm="3">
						<v-text-field
							outlined
							dark
							label="幢编码"
							color="#9575cd"
							v-model="zhxj.zhbm"
							disabled
							dense
						></v-text-field>
                    </v-col>
                    <!-- <v-col cols="12" sm="3">
                        <v-text-field
                    		outlined
                    		dark
                    		label="楼编码"
                    		color="#9575cd"
                    		v-model="zhxj.lbm"
                    		disabled
                    		dense
                        ></v-text-field>
                    </v-col> -->
                    <v-col cols="12" sm="3">
                        <v-text-field
							outlined
							dark
							label="楼号"
							color="#9575cd"
							v-model="zhxj.lh"
							:rules="validateRules.NOEmpty"
							dense
                        ></v-text-field>
                    </v-col>
					<v-col cols="12" sm="3">
						<v-autocomplete
							outlined
							dark
							label="面积单位"
							color="#9575cd"
							:items="mjdwItems"
							v-model="zhxj.mjdw"
							:rules="validateRules.NOEmpty"
							dense
						></v-autocomplete>
					</v-col>
					<v-col cols="12" sm="3">
					    <v-text-field
							outlined
							dark
							label="建筑面积(㎡)"
							color="#9575cd"
							v-model="zhxj.jzmj"
							:rules="validateRules.floatRules"
							dense
					    ></v-text-field>
					</v-col>
                    <v-col cols="12" sm="3">
                        <v-text-field
							outlined
							dark
							label="总层数"
							color="#9575cd"
							v-model="zhxj.zcs"
							:rules="validateRules.intRules"
							dense
                        ></v-text-field>
                    </v-col>
                    <v-col cols="12" sm="3">
                        <v-text-field
							outlined
							dark
							label="地上层数"
							color="#9575cd"
							v-model="zhxj.dscs"
							:rules="validateRules.intRules"
							dense
                        ></v-text-field>
                    </v-col>
                    <v-col cols="12" sm="3">
                        <v-text-field
							outlined
							dark
							label="地下层数"
							color="#9575cd"
							v-model="zhxj.dxcs"
							:rules="validateRules.intRules"
							dense
                        ></v-text-field>
                    </v-col>
					
					<v-col cols="12" sm="3">
						<v-text-field
							outlined
							dark
							label="地上面积"
							color="#9575cd"
							v-model="zhxj.dsmj"
							:rules="validateRules.floatRules"
							dense
						></v-text-field>
					</v-col>
					<v-col cols="12" sm="3">
						<v-text-field
							outlined
							dark
							label="地下面积"
							color="#9575cd"
							v-model="zhxj.dxmj"
							:rules="validateRules.floatRules"
							dense
						></v-text-field>
					</v-col>
					<v-col cols="12" sm="3">
					  <v-menu
					    v-model="menu2"
					    :close-on-content-click="false"
					    :nudge-right="40"
					    transition="scale-transition"
					    offset-y
					    min-width="290px"
					  >
					    <template v-slot:activator="{ on, attrs }">
					      <v-text-field
						    outlined
						    dark
					        label="竣工日期"
							color="#9575cd"
					        v-model="zhxj.jgrq"
					        readonly
					        v-bind="attrs"
					        v-on="on"
							:rules="validateRules.NOEmpty"
							dense
					      ></v-text-field>
					    </template>
					    <v-date-picker v-model="zhxj.jgrq" @input="menu2 = false"></v-date-picker>
					  </v-menu>
					</v-col>
					<v-col cols="12" sm="3">
						<v-autocomplete
							outlined
							dark
							label="建筑结构"
							color="#9575cd"
							:items="jzjgItems"
							v-model="zhxj.jzjg1"
							:rules="validateRules.NOEmpty"
							dense
						></v-autocomplete>
					</v-col>
					<v-col cols="12" sm="3">
						<v-autocomplete
							outlined
							dark
							label="规划用途"
							color="#9575cd"
							:items="ghytItems"
							v-model="zhxj.ghyt1"
							:rules="validateRules.NOEmpty"
							dense
						></v-autocomplete>
					</v-col>
					<v-col cols="12" sm="3">
					    <v-text-field
							outlined
							dark
							label="分摊系数"
							color="#9575cd"
							v-model="zhxj.ftxs"
							:rules="validateRules.float6Rules"
							dense
					    ></v-text-field>
					</v-col>
					<v-col cols="12" sm="3">
					    <v-text-field
							outlined
							dark
							label="共有土地面积"
							color="#9575cd"
							v-model="zhxj.gytdmj"
							:rules="validateRules.floatRules"
							dense
					    ></v-text-field>
					</v-col>
					<v-col cols="12" sm="3">
					    <v-text-field
							outlined
							dark
							label="分摊土地面积"
							color="#9575cd"
							v-model="zhxj.fttdmj"
							:rules="validateRules.floatRules"
							dense
					    ></v-text-field>
					</v-col>
					<v-col cols="12" sm="3">
					    <v-text-field
							outlined
							dark
							label="独用土地面积"
							color="#9575cd"
							v-model="zhxj.dytdmj"
							:rules="validateRules.floatRules"
							dense
					    ></v-text-field>
					</v-col>
					<v-col cols="12" sm="3">
					    <v-text-field
							outlined
							dark
							label="幢图元序号"
							color="#9575cd"
							v-model="zhxj.ztyxh"
							:rules="validateRules.intRules"
							dense
					    ></v-text-field>
					</v-col>
					<v-col cols="12" sm="3">
					    <v-text-field
							outlined
							dark
							label="幢图元编码"
							color="#9575cd"
							v-model="zhxj.ztybm"
							:rules="validateRules.NOEmpty"
							dense
					    ></v-text-field>
					</v-col>
					<v-col cols="12" sm="6">
					    <v-text-field
							outlined
							dark
							label="路街巷"
							color="#9575cd"
							v-model="zhxj.ljx"
							dense
					    ></v-text-field>
					</v-col>
					<v-col cols="12" sm="6">
					    <v-text-field
							outlined
							dark
							label="坐落"
							color="#9575cd"
							v-model="zhxj.zl"
							:rules="validateRules.NOEmpty"
							dense
					    ></v-text-field>
					</v-col>
					<v-col cols="12" sm="6">
					    <v-text-field
							outlined
							dark
							label="说明"
							color="#9575cd"
							v-model="zhxj.sm"
							dense
					    ></v-text-field>
					</v-col>
                </v-row>
                <v-row justify="center">
                    <v-btn class="ma-2" color="#64b5f6" dark ripple large min-width="150" :disabled="is_success" @click="commit">
                        新增
                    </v-btn>
                </v-row>

            </v-container>
        </v-form>
    </v-container>
</template>
<script>
    // import {isSystem} from "../../../../common/system";
    import {NOEmpty, floatRules, float6Rules, intRules} from '../../../../common/validate-rules'
	import { zh1Save } from '../../../../apis/ctt-zh'

    export default {
        data() {
            return {
				menu2: false,
                //form表单校验结果
                valid: true,
                //form 输入项
				zhxj:{},
				isLoading: false,
				is_success: false,
                //form 选择列表
                mjdwItems: ['平方米','亩','公顷'],
				ghytItems: [
					{
						text:'住宅',
						value:1,
					},
					{
						text:'别墅',
						value:2,
					},
					{
						text:'高档公寓',
						value:3,
					},
					{
						text:'公共设施',
						value:4,
					},
					{
						text:'集体宿舍',
						value:5,
					}
				],
				jzjgItems: [
					{
						text:'钢结构',
						value:1,
					},
					{
						text:'钢和钢筋混凝土结构',
						value:2,
					},
					{
						text:'钢筋混凝土结构',
						value:3,
					},
					{
						text:'砖木结构',
						value:4,
					},
					{
						text:'混合结构',
						value:5,
					},
					{
						text:'其它结构',
						value:6,
					}],

                //显示本页面bar
                // isShowBar: true,

                //校验规则
                validateRules: {
                    NOEmpty,
					floatRules,
					float6Rules,
					intRules
                },
            }

        },
        created() {
            // console.log(isSystem());
            // this.isShowBar = isSystem();
        },
        methods: {
            returnPage() {
                this.$router.go(-1)
            },
            goPage() {
                // this.$router.replace('/login')
            },
            commit() {
                //校验
                this.$refs.form.validate()
				let dsmj = parseFloat(this.zhxj.dsmj)
				let jzmj = parseFloat(this.zhxj.jzmj)
				let dxmj = parseFloat(this.zhxj.dxmj)
				let dscs = parseInt(this.zhxj.dscs)
				let zcs = parseInt(this.zhxj.zcs)
				let dxcs = parseInt(this.zhxj.dxcs)
				if(dsmj > jzmj){
					this.$message.error('地上面积大于建筑面积，不合理，请确认!')
					return false
				}else if(dxmj > jzmj){
					this.$message.error('地下面积大于建筑面积，不合理，请确认!')
					return false
				}else if(jzmj != (dsmj+dxmj)){
					this.$message.error('建筑面积不等于地上面积加地下面积，不合理，请确认!')
					return false
				}
				if(dscs > zcs){
					this.$message.error('地上层数大于总层数，不合理，请确认!')
					return false
				}else if(dxcs > zcs){
					this.$message.error('地下层数大于总层数，不合理，请确认!')
					return false
				}else if(zcs != (dscs+dxcs)){
					this.$message.error('总层数不等于地上层数加地下层数，不合理，请确认!')
					return false
				}
				
                if (this.valid) {
					let zhList = []
					zhList.push(this.zhxj)
					const postData = {
						ywxh: "1321",
						ywbh: null,
						zh1: zhList
					}
					console.log(postData)
					zh1Save(postData).then(resp => {
						if(typeof resp == 'string'){
							this.zhxj.ywbh = resp
							this.isLoading = true;
						}
						this.isLoading = false;
						this.is_success = true;
						this.$message.success("操作成功");
					}).catch((err) => {
						this.$message.error(err);
					});
                } else {
                    this.$message.error('输入校验不合格!')
                }

            }
        }
    }
    ;
</script>
<style scoped>
   #wrap {
		background: linear-gradient(to top, #a4b3f6 10%, #64b5f6 100%);
        height: 100%;
    }

    #head {
        position: fixed;
        left: 0;
        top: 0;
        z-index: 99;
    }

    #content {
        margin-top: 30px;
    }
</style>
