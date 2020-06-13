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
							:rules="validateRules.NUMRules"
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
							:rules="validateRules.NUMRules"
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
							:rules="validateRules.NUMRules"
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
							:rules="validateRules.NUMRules"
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
							:rules="validateRules.NUMRules"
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
							:rules="validateRules.NUMRules"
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
							:rules="validateRules.NUMRules"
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
							:rules="validateRules.NUMRules"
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
							:rules="validateRules.NUMRules"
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
							:rules="validateRules.NUMRules"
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
							:rules="validateRules.NUMRules"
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
							:rules="validateRules.NUMRules"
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
							:rules="validateRules.NUMRules"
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
							:rules="validateRules.NUMRules"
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
                    <v-btn class="ma-2" color="#64b5f6" dark ripple large min-width="150" @click="commit">
                        保存
                    </v-btn>
                </v-row>

            </v-container>
        </v-form>
    </v-container>
</template>
<script>
    // import {isSystem} from "../../../../common/system";
    import {NOEmpty, NUMRules} from '../../../../common/validate-rules'
	import { zh1Save } from '../../../../apis/ctt-zh'

    export default {
        data() {
            return {
				menu2: false,
                //form表单校验结果
                valid: true,
                //form 输入项
				zhxj:{},
                //form 选择列表
                mjdwItems: ['平方米','亩','公顷'],
				ghytItems: [
					{
						text:'住宅',
						value:'住宅',
					},
					{
						text:'别墅',
						value:'别墅',
					},
					{
						text:'高档公寓',
						value:'高档公寓',
					},
					{
						text:'公共设施',
						value:'公共设施',
					},
					{
						text:'集体宿舍',
						value:'集体宿舍',
					}
				],
				jzjgItems: [
					{
						text:'钢结构',
						value:'钢结构',
					},
					{
						text:'钢和钢筋混凝土结构',
						value:'钢和钢筋混凝土结构',
					},
					{
						text:'钢筋混凝土结构',
						value:'钢筋混凝土结构',
					},
					{
						text:'砖木结构',
						value:'砖木结构',
					},
					{
						text:'混合结构',
						value:'混合结构',
					},
					{
						text:'其它结构',
						value:'其它结构',
					}],

                //显示本页面bar
                // isShowBar: true,

                //校验规则
                validateRules: {
                    NOEmpty,
					NUMRules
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
				// alert(this.zhxj.dsmj);
				// alert(this.zhxj.dxmj);
				// alert(this.zhxj.jzmj);
				// if(this.zhxj.dsmj > this.zhxj.jzmj){
				// 	this.$message.error('地上面积大于建筑面积，不合理，请确认!')
				// 	return false
				// }else if(this.zhxj.dxmj > this.zhxj.jzmj){
				// 	this.$message.error('地下面积大于建筑面积，不合理，请确认!')
				// 	return false
				// }else if(this.zhxj.jzmj != (this.zhxj.dsmj+this.zhxj.dxmj)){
				// 	this.$message.error('建筑面积不等于地上面积加地下面积，不合理，请确认!')
				// 	return false
				// }
				// if(this.zhxj.dscs > this.zhxj.zcs){
				// 	this.$message.error('地上层数大于总层数，不合理，请确认!')
				// 	return false
				// }else if(this.zhxj.dxcs > this.zhxj.zcs){
				// 	this.$message.error('地下层数大于总层数，不合理，请确认!')
				// 	return false
				// }else if(this.zhxj.zcs != (this.zhxj.dscs+this.zhxj.dxcs)){
				// 	this.$message.error('总层数不等于地上层数加地下层数，不合理，请确认!')
				// 	return false
				// }
				let zhList = []
				zhList.push(this.zhxj)
                if (this.valid) {
					console.log(this.zhxj);
                    zh1Save({"ywxh": 1321,
					"zh1":zhList,
					// "token":"yFQA8VoYjjymk9RPkyMyY8iaY7ENzA5kdHwqY4pegpF7SGum_gziDFy8C7XQ93g6"
					}).then(resp => {
						console.log("打印下zh1的回参")
						console.log(resp)
                    }).catch((err) => {
                        this.$message.error(err)
                    })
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
