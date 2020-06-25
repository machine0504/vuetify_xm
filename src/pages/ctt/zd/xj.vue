<template>
	<v-container>
		<v-card class="light-blue lighten-3">
			<v-form ref="form" v-model="valid">
				<v-container>
					<v-row>
						<!-- 宗地信息 -->
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="宗地序号" v-model="zdxx.zdxh" outlined dense disabled></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="地籍子区名称" :disabled="!is_edit" v-model="zdxx.djzqxh" hint="必填" persistent-hint item-text="djzqmc"
							 item-value="djzqxh" :rules="validateRules.NOEmpty" :items="djzqxhItems" clearable outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-textarea label="宗地登记单元代码" v-model="zdxx.zddjdydm" auto-grow outlined :rows="rows" dense disabled></v-textarea>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="宗地代码" v-model="zdxx.zddm" outlined dense disabled></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="宗地特征码1" :disabled="!is_edit" v-model="zdxx.zdtzm1" hint="必填" persistent-hint item-text="dickey"
							 item-value="dicvalue" :rules="validateRules.NOEmpty" :items="$selectList.zdtzm1" clearable outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="宗地特征码2" :disabled="!is_edit" v-model="zdxx.zdtzm" hint="必填" persistent-hint item-text="dickey"
							 item-value="dicvalue" :rules="validateRules.NOEmpty" :items="$selectList.zdtzm" clearable outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-textarea label="路街巷" v-model="zdxx.ljx" maxlength="100" :counter="100"
							:disabled="!is_edit" clearable auto-grow outlined :rows="rows" dense></v-textarea>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="小区/院号" v-model="zdxx.xqyh" maxlength="20" :counter="20"
							:disabled="!is_edit" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="东至" v-model="zdxx.dz" :rules="validateRules.NOEmpty" 
							maxlength="100" :counter="100" hint="必填" persistent-hint :disabled="!is_edit" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="西至" v-model="zdxx.xz" :rules="validateRules.NOEmpty" 
							maxlength="100" :counter="100" hint="必填" persistent-hint :disabled="!is_edit" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="南至" v-model="zdxx.nz" :rules="validateRules.NOEmpty" 
							maxlength="100" :counter="100" hint="必填" persistent-hint :disabled="!is_edit" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="北至" v-model="zdxx.bz" :rules="validateRules.NOEmpty" 
							maxlength="100" :counter="100" hint="必填" persistent-hint :disabled="!is_edit" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-textarea label="坐落" v-model="zdxx.zl" :rows="rows" :disabled="!is_edit" :rules="validateRules.NOEmpty" hint="必填" persistent-hint
							maxlength="100" :counter="100" auto-grow outlined clearable dense></v-textarea>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="面积单位" :disabled="!is_edit" v-model="zdxx.mjdw" hint="必填" persistent-hint item-text="dickey"
							 item-value="dicvalue" :rules="validateRules.NOEmpty" :items="$selectList.mjdw" clearable outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="宗地面积" v-model="zdxx.zdmj" :rules="validateRules.float2Rules"
							maxlength="15" :counter="15" hint="必填" persistent-hint :disabled="!is_edit" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="宗地用途" :disabled="!is_edit" v-model="zdxx.tdyt" hint="必填" persistent-hint item-text="dickey"
							 item-value="dicvalue" :rules="validateRules.NOEmpty" :items="$selectList.zdyt" clearable outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-select label="土地等级" :disabled="!is_edit" v-model="zdxx.tddj" hint="必填" persistent-hint item-text="dickey"
							 item-value="dicvalue" :rules="validateRules.NOEmpty" :items="$selectList.tddj" clearable outlined dense></v-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="建筑总面积" v-model="zdxx.jzzmj" type="number"
							maxlength="15" :counter="15" :disabled="!is_edit" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="容积率" v-model="zdxx.rjl" type="number"
							maxlength="5" :counter="5" :disabled="!is_edit" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="建筑密度" v-model="zdxx.jzmd" type="number"
							maxlength="5" :counter="5" :disabled="!is_edit" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="建筑限高" v-model="zdxx.jzxg" type="number"
							maxlength="5" :counter="5" :disabled="!is_edit" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="要素代码" v-model="zdxx.ysdm" :disabled="!is_edit"
							maxlength="10" :counter="10" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="图幅号" v-model="zdxx.tfh" :disabled="!is_edit" 
							maxlength="100" :counter="100" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="宗地图元序号" v-model="zdxx.zdtyxh" :disabled="!is_edit" type="number" 
							maxlength="20" :counter="20" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-text-field label="宗地图元编码" v-model="zdxx.zdtybm" :disabled="!is_edit" 
							maxlength="100" :counter="100" clearable outlined dense></v-text-field>
						</v-col>
						<v-col class="py-0" cols="12" sm="6">
							<v-textarea label="说明" v-model="zdxx.shm" :rows="rows" :disabled="!is_edit" 
							maxlength="500" :counter="500" auto-grow outlined clearable dense></v-textarea>
						</v-col>
						<!-- 联系信息 -->
						<!-- 按钮区 -->
						<v-col class="py-0 d-flex justify-space-around" cols="12">
							<v-btn width="40%" color="blue darken-1" :disabled="is_success" dark @click="commit()">保存</v-btn>
						</v-col>
					</v-row>
				</v-container>
			</v-form>
		</v-card>
	</v-container>
</template>
<script>
    // import {isSystem} from "../../../../common/system";
    import {NOEmpty, floatRules, float2Rules,float2NullRules, float3Rules, float6Rules, intRules} from '../../../common/validate-rules'
    import { zdSave } from '../../../apis/zd'

    export default {
        data() {
            return {
				rows: 1,
                //form表单校验结果
                valid: true,
                //form 输入项
				zdxx:{},
				is_edit : true,
				is_success: false,
				djzqxhItems:[],
                //校验规则
                validateRules: {
                    NOEmpty,
                	floatRules,
					float2Rules,
					float2NullRules,
					float3Rules,
                	float6Rules,
                	intRules
                }
            }

        },
        created() {
			this.zdxx.mjdw='平方米'
			
			this.$http.post("/businesszy/djzq/query", {"query":{"issfyx":"1"}})
				.then(res => {
					this.djzqxhItems = res
				});
        },
        methods: {
            returnPage() {
                this.$router.go(-1)
            },
            goPage() {
                
            },
            commit() {
                //校验
               if (this.valid) {
				   if(this.zdxx.zdtzm1 && this.zdxx.zdtzm){
						this.zdxx.zdtzm = this.zdxx.zdtzm1+this.zdxx.zdtzm
				   }
				   let zdList = []
				   zdList.push(this.zdxx)
				   const postData = {
					   ywxh: "1311",
					   ywbh: null,
					   zd: zdList
				   }
				   zdSave(postData).then(resp => {
					let zd = resp.zd[0]
					this.zdxx.zdxh = zd.zdxh
					this.zdxx.zddjdydm = zd.zddjdydm
					this.zdxx.zddm = zd.zddm
					this.is_success = true
					this.$message.success("操作成功");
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
    #content {
        margin-top: 30px;
    }
	
	.fab2 {
		bottom: calc(72px + 16px) !important;
	}
</style>
