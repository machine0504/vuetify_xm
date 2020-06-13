<template>
    <v-container id="wrap" fluid>
        <v-container id="head">
            <!-- <v-row justify="space-between" align="center" v-if="isShowBar">
                <v-icon dark large @click="returnPage">mdi-chevron-left</v-icon>
                <span style="color:#ffffff;margin-right:20px;font-size:18px">注册</span>
            </v-row> -->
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
							v-model="zdxj.ywbh"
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
                            v-model="zdxj.zdxh"
							disabled
							dense
						></v-text-field>
                    </v-col>
                    <v-col cols="12" sm="3">
                        <v-text-field
							outlined
							dark
							label="宗地登记单元代码"
							color="#9575cd"
							v-model="zdxj.zddjdydm"
							disabled
							dense
                        ></v-text-field>
                    </v-col>

                    <v-col cols="12" sm="3">
                        <v-text-field
							outlined
							dark
							label="宗地代码"
							color="#9575cd"
							v-model="zdxj.zddm"
							disabled
							dense
                        ></v-text-field>
                    </v-col>
                    <v-col cols="12" sm="3">
                        <v-text-field
							outlined
							dark
							label="宗地特征码"
							color="#9575cd"
							v-model="zdxj.zdtzm"
							disabled
							dense
                        ></v-text-field>
                    </v-col>
                    <v-col cols="12" sm="3">
                        <v-autocomplete
							outlined
							dark
							label="行政区划"
							color="#9575cd"
							:items="qhxhItems"
							:rules="validateRules.NOEmpty"
							v-model="zdxj.qhxh"
							dense
						></v-autocomplete>
                    </v-col>
                    
                    <v-col cols="12" sm="6">
                        <v-text-field
							outlined
							dark
							label="路街巷"
							color="#9575cd"
							:rules="validateRules.NOEmpty"
							v-model="zdxj.ljx"
							dense
                        ></v-text-field>
                    </v-col>
                    <v-col cols="12" sm="3">
                        <v-text-field
							outlined
							dark
							label="东至"
							color="#9575cd"
							v-model="zdxj.dz"
							:rules="validateRules.NOEmpty"
							dense
                        ></v-text-field>
                    </v-col>
                    <v-col cols="12" sm="3">
                        <v-text-field
							outlined
							dark
							label="西至"
							color="#9575cd"
							v-model="zdxj.xz"
							:rules="validateRules.NOEmpty"
							dense
                        ></v-text-field>
                    </v-col>
                    <v-col cols="12" sm="3">
                        <v-text-field
							outlined
							dark
							label="南至"
							color="#9575cd"
							v-model="zdxj.nz"
							:rules="validateRules.NOEmpty"
							dense
                        ></v-text-field>
                    </v-col>
                    <v-col cols="12" sm="3" style="display:flex">
                        <v-text-field
							outlined
							dark
							label="北至"
							color="#9575cd"
							v-model="zdxj.bz"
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
							v-model="zdxj.mjdw"
							:rules="validateRules.NOEmpty"
							dense
						></v-autocomplete>
					</v-col>
                    <v-col cols="12" sm="3">
                        <v-text-field
							outlined
							dark
							label="宗地面积(㎡)"
							color="#9575cd"
							v-model="zdxj.zdmj"
							:rules="validateRules.NUMRules"
							dense
                        ></v-text-field>
                    </v-col>
					<v-col cols="12" sm="3">
					    <v-autocomplete
							outlined
							dark
							label="宗地用途"
							color="#9575cd"
							:items="tdytItems"
							v-model="zdxj.tdyt"
							:rules="validateRules.NOEmpty"
							dense
						></v-autocomplete>
					</v-col>
					<v-col cols="12" sm="3">
					    <v-autocomplete
							outlined
							dark
							label="土地等级"
							color="#9575cd"
							:items="tddjItems"
							v-model="zdxj.tddj"
							:rules="validateRules.NOEmpty"
							dense
						></v-autocomplete>
					</v-col>
					<v-col cols="12" sm="3">
					    <v-text-field
							outlined
							dark
							label="建筑总面积(㎡)"
							color="#9575cd"
							v-model="zdxj.jzzmj"
							:rules="validateRules.NUMRules"
							dense
					    ></v-text-field>
					</v-col>
					<v-col cols="12" sm="3">
					    <v-text-field
							outlined
							dark
							label="容积率"
							color="#9575cd"
							v-model="zdxj.rjl"
							:rules="validateRules.NUMRules"
							dense
					    ></v-text-field>
					</v-col>
					<v-col cols="12" sm="3">
					    <v-text-field
							outlined
							dark
							label="建筑密度"
							color="#9575cd"
							v-model="zdxj.jzmd"
							:rules="validateRules.NUMRules"
							dense
					    ></v-text-field>
					</v-col>
					<v-col cols="12" sm="3">
					    <v-text-field
							outlined
							dark
							label="建筑限高"
							color="#9575cd"
							v-model="zdxj.jzxg"
							:rules="validateRules.NUMRules"
							dense
					    ></v-text-field>
					</v-col>
					<v-col cols="12" sm="3">
					    <v-text-field
							outlined
							dark
							label="要素代码"
							color="#9575cd"
							v-model="zdxj.ysdm"
							:rules="validateRules.NUMRules"
							dense
					    ></v-text-field>
					</v-col>
					<v-col cols="12" sm="3">
					    <v-text-field
							outlined
							dark
							label="图幅号"
							color="#9575cd"
							v-model="zdxj.tfh"
							:rules="validateRules.NUMRules"
							dense
					    ></v-text-field>
					</v-col>
					<v-col cols="12" sm="3">
					    <v-text-field
							outlined
							dark
							label="宗地图元序号"
							color="#9575cd"
							v-model="zdxj.zdtyxh"
							:rules="validateRules.NUMRules"
							dense
					    ></v-text-field>
					</v-col>
					<v-col cols="12" sm="3">
					    <v-text-field
							outlined
							dark
							label="宗地图元编码"
							color="#9575cd"
							v-model="zdxj.zdtybm"
							:rules="validateRules.NUMRules"
							dense
					    ></v-text-field>
					</v-col>
					<v-col cols="12" sm="6">
					    <v-text-field
							outlined
							dark
							label="坐落"
							color="#9575cd"
							v-model="zdxj.zl"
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
							v-model="zdxj.shm"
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
    // import {NOEmpty, IDRules, nameRules, mobileRules, pasRules, validateCodeRules} from '../../../../common/validate-rules'
	import {NOEmpty, NUMRules, LWXSRules} from '../../../../common/validate-rules-zd'
	import { zdSave } from '../../../../apis/zd'

    export default {
        data() {
            return {
                //form表单校验结果
                valid: true,
                //form 输入项
				zdxj:{},
     //            zdxj: {
     //                ywbh: "",
					// zdxh: "",
     //                zddjdydm: "",
     //                zddm: "",
     //                zdtzm: "",
     //                qhxh: "",
     //                ljx: "咸宁中路",
     //                dz: "鲜明",
     //                xz: "旗帜",
     //                nz: "内转",
					// bz: "备注",
     //                mjdw: "",
     //                zdmj: 1990.89,
     //                tdyt: "商业",
					// tddj: "二级",
					// jzzmj: 9999,
					// rjl: "",
					// jzmd: "",
					// jzxg: "",
					// ysdm: "",
					// tfh: "",
					// zdtyxh: "",
					// zdtybm: "",
					// zl: "",
					// shm: "必特思维"
     //            },
                //form 选择列表
                // qhxhItems: ['高新区','碑林区'],
				qhxhItems: [
					{
					  text: '高新区',
					  value: 1111
					},
					{
					  text: '碑林区',
					  value: 2222
					}
				],
                mjdwItems: ['平方米(㎡)'],
				tdytItems: ['住宅','商业'],
				tddjItems: ['一级','二级'],

                //显示本页面bar
                // isShowBar: true,

                //校验规则
                validateRules: {
                    NOEmpty,
					NUMRules,
					LWXSRules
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
                if (this.valid) {
					console.log(this.zdxj);
                    zdSave({"ywxh": 1311,
					"zd":this.zdxj,
					"token":"yFQA8VoYjjymk9RPkyMyY8iaY7ENzA5kdHwqY4pegpF7SGum_gziDFy8C7XQ93g6"}).then(resp => {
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
