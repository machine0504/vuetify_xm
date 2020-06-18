<template>
	<v-container>
		<v-card class="light-blue lighten-3">
			<v-form ref="form" v-model="valid">
				<v-container>
					<v-row>
						<!-- 楼栋信息 -->
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="幢序号" v-model="zhxx.zxh" clearable outlined dense disabled></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="期现房" :disabled="!is_edit" v-model="zhxx.qxf" hint="必填" persistent-hint item-text="text"
							 item-value="value" :rules="validateRules.NOEmpty" :items="qxfItems" clearable outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-textarea label="幢登记单元代码" v-model="zhxx.zhdjdydm" auto-grow outlined :rows="rows" dense disabled></v-textarea>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="幢编码" v-model="zhxx.zhbm" clearable outlined dense disabled></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="宗地序号" :disabled="!is_edit" v-model="zhxx.zdxh" hint="必填" persistent-hint item-text="zl"
							 item-value="zdxh" :rules="validateRules.NOEmpty" :items="zdxhItems" clearable outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="项目名称" maxlength="50" :counter="50" v-model="zhxx.xmmc" :disabled="!is_edit" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-textarea label="路街巷" v-model="zhxx.ljx" :rules="validateRules.NOEmpty" maxlength="100" :counter="100"
							hint="必填" persistent-hint :disabled="!is_edit" clearable auto-grow outlined :rows="rows" dense></v-textarea>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="小区/院号" v-model="zhxx.xqyh" :rules="validateRules.NOEmpty" 
							maxlength="20" :counter="20" hint="必填" persistent-hint :disabled="!is_edit" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="楼号" v-model="zhxx.lh" :rules="validateRules.NOEmpty" 
							maxlength="100" :counter="100" hint="必填" persistent-hint :disabled="!is_edit" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-textarea label="坐落" v-model="zhxx.zl" auto-grow outlined :rows="rows" dense disabled></v-textarea>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="总层数" v-model="zhxx.zcs" :rules="validateRules.intRules"
							maxlength="6" :counter="6" hint="必填" persistent-hint :disabled="!is_edit" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="地上层数" v-model="zhxx.dscs" :rules="validateRules.intRules"
							maxlength="4" :counter="4" hint="必填" persistent-hint :disabled="!is_edit" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="地下层数" v-model="zhxx.dxcs" :rules="validateRules.intRules"
							maxlength="4" :counter="4" hint="必填" persistent-hint :disabled="!is_edit" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-menu v-model="menu2" :close-on-content-click="false" :nudge-right="40"
							  transition="scale-transition" offset-y min-width="290px">
							  <template v-slot:activator="{ on, attrs }">
							    <v-text-field outlined label="建成年代" color="#9575cd"
							      v-model="zhxx.jcnd" readonly v-bind="attrs" v-on="on"
								  dense :disabled="!is_edit"
								 clearable
							    ></v-text-field>
							  </template>
							  <v-date-picker v-model="zhxx.jcnd" @input="menu2 = false"></v-date-picker>
							</v-menu>
						</v-col>
						
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="面积单位" :disabled="!is_edit" v-model="zhxx.mjdw" hint="必填" persistent-hint item-text="text"
							 item-value="value" :rules="validateRules.NOEmpty" :items="mjdwItems" clearable outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="建筑面积" v-model="zhxx.jzmj" :rules="validateRules.floatRules"
							maxlength="15" :counter="15" hint="必填" persistent-hint :disabled="!is_edit" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="地上面积" v-model="zhxx.dsmj" :rules="validateRules.floatRules"
							maxlength="15" :counter="15" hint="必填" persistent-hint :disabled="!is_edit" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="地下面积" v-model="zhxx.dxmj" :rules="validateRules.floatRules"
							maxlength="15" :counter="15" hint="必填" persistent-hint :disabled="!is_edit" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="建筑结构" :disabled="!is_edit" v-model="zhxx.jzjg1" hint="必填" persistent-hint item-text="text"
							 item-value="value" :rules="validateRules.NOEmpty" :items="jzjgItems" clearable outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="规划用途" :disabled="!is_edit" v-model="zhxx.ghyt1" hint="必填" persistent-hint item-text="text"
							 item-value="value" :rules="validateRules.NOEmpty" :items="ghytItems" clearable outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="分摊系数" v-model="zhxx.ftxs" :disabled="!is_edit" type="number"
							 maxlength="15" :counter="15" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="共有土地面积" v-model="zhxx.gytdmj" :disabled="!is_edit" type="number"
							 maxlength="15" :counter="15" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="分摊土地面积" v-model="zhxx.fttdmj" :disabled="!is_edit" type="number"
							maxlength="15" :counter="15" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="独用土地面积" v-model="zhxx.dytdmj" :disabled="!is_edit" type="number"
							maxlength="15" :counter="15" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="幢图元序号" v-model="zhxx.ztyxh" :disabled="!is_edit" type="number" 
							maxlength="20" :counter="20" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="幢图元编码" v-model="zhxx.ztybm" :disabled="!is_edit" 
							maxlength="100" :counter="100" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-textarea label="说明" v-model="zhxx.shm" :rows="rows" :disabled="!is_edit" 
							maxlength="500" :counter="500" auto-grow outlined clearable dense></v-textarea>
						</v-col>
						<!-- 联系信息 -->
						<!-- 按钮区 -->
						<v-col v-if="is_edit" class="py-0 d-flex justify-space-around" cols="12">
							<v-btn width="30%" color="red darken-1" :disabled="is_success" dark @click="zhuxiao()">注销</v-btn>
							<v-btn width="30%" color="blue darken-1" :disabled="is_success" dark @click="change()">变更</v-btn>
						</v-col>
					</v-row>
				</v-container>
			</v-form>
		</v-card>
	</v-container>
</template>
<script>
    // import {isSystem} from "../../../../common/system";
    import {NOEmpty, floatRules, float3Rules, float6Rules, intRules} from '../../../common/validate-rules'
	import { zh1Save, zh1Cancel } from '../../../apis/ctt-zh'

    export default {
        data() {
            return {
				rows: 1,
				menu2: false,
                //form表单校验结果
                valid: true,
                //form 输入项
				// zhxx:{},
				is_edit : true,
				is_success: false,
                //form 选择列表
                mjdwItems: [
					{
						text:'平方米',
						value:'平方米'
					},
					{
						text:'亩',
						value:'亩'
					},
					{
						text:'公顷',
						value:'公顷'
					},
				],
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
				qxfItems: [
					{
						text:'期房',
						value:1,
					},
					{
						text:'现房',
						value:3,
					}
				],
				zdxhItems:[],

                //显示本页面bar
                // isShowBar: true,

                //校验规则
                validateRules: {
                    NOEmpty,
					floatRules,
					float3Rules,
					float6Rules,
					intRules
                },
            }

        },
		computed: {
			zhxx(){
				console.log('打印来自列表的这个值')
				console.log(this.$store.state.CTTYw.zh.zh)
				return  this.$store.state.CTTYw.zh.zh
			}
		},
        created() {
            this.$http.post("/businesszy/zd/query", {"query":{"issfyx":"1"}})
			.then(res => {
				console.log('初始化')
				this.zdxhItems = res
				console.log(this.zdxhItems);
			});
        },
        methods: {
            returnPage() {
                this.$router.go(-1)
            },
            goPage() {
                // this.$router.replace('/login')
            },
			/**
			 * 变更
			 */
            change() {
				console.log(this.zhxx)
                //校验
                this.$refs.form.validate()
				let dsmj = parseFloat(this.zhxx.dsmj)
				let jzmj = parseFloat(this.zhxx.jzmj)
				let dxmj = parseFloat(this.zhxx.dxmj)
				let dscs = parseInt(this.zhxx.dscs)
				let zcs = parseInt(this.zhxx.zcs)
				let dxcs = parseInt(this.zhxx.dxcs)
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
					zhList.push(this.zhxx)
					const postData = {
						ywxh: "1322",
						ywbh: null,
						zh1: zhList
					}
					console.log(postData)
					zh1Save(postData).then(resp => {
						if(resp && resp.zh1){
							let zh = resp.zh1[0]
							this.zhxx.zxh = zh.zxh
							this.zhxx.zhdjdydm = zh.zhdjdydm
							this.zhxx.zhbm = zh.zhbm
							this.zhxx.zl = zh.zl
						}
						this.is_success = true
						this.$message.success("操作成功");
					}).catch((err) => {
						this.$message.error(err);
					});
                } else {
                    this.$message.error('输入校验不合格!')
                }

            },
			/**
			 * 注销
			 */
			zhuxiao() {
				console.log("zhuxiao");
				this.$confirm("确认注销?", [{
						text: "取消",
						onPress: () => {
							console.log("取消");
						}
					},
					{
						text: "确认",
						onPress: () => {
							let zhList = []
							zhList.push(this.zhxx)
							const postData = {
								ywxh: "1323",
								ywbh: null,
								zh1: zhList
							}
							console.log(postData)
							zh1Cancel(postData).then(resp => {
								this.is_success = true;
								this.$message.success("注销成功")
							}).catch((err) => {
								this.$message.error(err)
							})
						}
					}
				]);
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
	
	.fab2 {
		bottom: calc(72px + 16px) !important;
	}
</style>
