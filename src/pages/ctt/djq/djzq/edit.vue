<template>
    <v-container>
        <v-card class="">
            <v-form ref="form" v-model="valid">
                <v-container>
                    <v-row>
                        <!-- 地籍区名称 -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="地籍区名称" disabled v-model="djq.djqmc" hint="必填" persistent-hint
                                          maxlength="28" :counter="28" autofocus="" clearable outlined dense></v-text-field>
                        </v-col>

                        <!--          地籍子区登记单元代码              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="地籍子区登记单元代码" :disabled="!isEditing" v-model="djzq.djzqdjdydm" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
                                          maxlength="28" :counter="28" autofocus="" clearable outlined dense></v-text-field>
                        </v-col>

                        <!--          地籍子区名称              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="地籍子区名称" :disabled="!isEditing" v-model="djzq.djzqmc" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
                                          maxlength="50" :counter="50" autofocus="" clearable outlined dense></v-text-field>
                        </v-col>

                        <!--          地籍子区代码              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="地籍区代码" :disabled="!isEditing" v-model="djzq.jfcdm" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
                                          maxlength="50" :counter="50" autofocus="" clearable outlined dense></v-text-field>
                        </v-col>
                        <!--          社区（街坊）/村组              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label=" 社区（街坊）/村组" :disabled="!isEditing" v-model="djzq.sq" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
                                          maxlength="50" :counter="50" autofocus="" clearable outlined dense></v-text-field>
                        </v-col>

                        <!--          地籍子区面积              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="地籍子区面积" :disabled="!isEditing" v-model="djzq.jfcmj" hint="必填" persistent-hint :rules="validateRules.NOEmpty" type="number"
                                          :counter="50" clearable outlined dense></v-text-field>
                        </v-col>

                        <!--          地籍子区界限（要素代码）              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="地籍子区界限（要素代码）" :disabled="!isEditing" v-model="djzq.jfcjxdm" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
                                          :counter="50" clearable outlined dense></v-text-field>
                        </v-col>

                        <!--          地籍子区界限类型              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="地籍子区界限类型" :disabled="!isEditing" v-model="djzq.jfcjxlx" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
                            :counter="50" clearable outlined dense></v-text-field>
                        </v-col>


                        <!--          地籍子区界线性质              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="地籍子区界线性质" :disabled="!isEditing" v-model="djzq.jfcjxxz" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
                                          :counter="50" clearable outlined dense></v-text-field>
                        </v-col>

                        <!--          地籍子区界线说明              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="地籍子区界线说明" :disabled="!isEditing" v-model="djzq.jfcjxsm" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
                                          :counter="50" clearable outlined dense></v-text-field>
                        </v-col>

                        <!--          地籍子区图元序号              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="地籍子区图元序号" :disabled="!isEditing" v-model="djzq.jfctyxh" hint="必填" persistent-hint :rules="validateRules.NOEmpty" type="number"
                                          :counter="50" clearable outlined dense></v-text-field>
                        </v-col>

                        <!--          地籍子区图元编码              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="地籍子区图元编码" :disabled="!isEditing" v-model="djzq.jfctybm" hint="必填" persistent-hint :rules="validateRules.NOEmpty" type="number"
                                          :counter="50" clearable outlined dense></v-text-field>
                        </v-col>

                        <!--          地籍子区文件名称              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="地籍子区文件名称" :disabled="!isEditing" v-model="djzq.jfcwjmc" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
                                          :counter="50" clearable outlined dense></v-text-field>
                        </v-col>

                        <!--          说明              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="说明" :disabled="!isEditing" v-model="djzq.shm"  persistent-hint
                                          :counter="50" clearable outlined dense></v-text-field>
                        </v-col>

                        <!-- 按钮区 -->
                        <v-col v-if="!isCreate" class="py-0 d-flex justify-center" cols="12">
                            <v-btn color="red darken-1 mx-2" :disabled="is_success" dark @click="cancel()">注销
                            </v-btn>
                            <v-btn  color="blue darken-1 mx-2" :disabled="is_success" dark @click="change()">变更
                            </v-btn>
                        </v-col>
                        <v-col v-else class="py-0 d-flex justify-center" cols="12">
                            <v-btn  color="blue darken-1 mx-2" :disabled="is_success" dark @click="change()">新建
                            </v-btn>
                        </v-col>
                    </v-row>
                </v-container>
            </v-form>
        </v-card>
    </v-container>
</template>

<script>
    import {
        NOEmpty,
        IDRules,
        nameRules,
        mobileRules,
        pasRules,
        validateCodeRules
    } from '@/common/validate-rules';

    export default {
        name: 'djqEdit',
        data: () => ({
            //是否新建
            isCreate: true,
            //是否正在编辑
            isEditing: true,
            //是否变更成功
            is_success: false,
            //校验规则
            validateRules: {
                NOEmpty,
                IDRules,
                nameRules,
                mobileRules,
                pasRules,
                validateCodeRules
            },
            //自动补全
            items: [],
            isLoading: false,
            search: null,
            timer: "",
            //集中引进数据字典
            selectList: [],
            //form表单校验结果
            valid: true,
            //form 输入项
            djzq: {},
            djq: {}
        }),
        created() {
            if(this.$route.query.djzqmc){
                this.isCreate = false
                let itemName = '_djzq-' + this.$route.query.djzqmc
                console.log('itemName',itemName)
                this.djzq = window[itemName]
                console.log('djzq',this.djzq)
                window[itemName] = undefined
            }
            //获取地籍区信息
            let itemName = '_djzq_djq'
            this.djq = window[itemName]
            console.log('djq',this.djq)
            window[itemName] = undefined


            // // 通过接口获取
            // const postData = {
            //     dwxh: this.$route.query.dwxh
            // };
            // zy_query('dw', postData).then(resp => {
            // 	console.log("created")
            // 	this.dw = resp[0];
            // 	this.lx = this.dw.lx[0] ? this.dw.lx[0] : this.lx;
            // 	//父级单位存在，则初始化自动补全信息
            // 	if (this.dw.fjdwxh) {
            // 		this.items = [{
            // 			item_text: this.dw.fjdwqch,
            // 			item_value: this.dw.fjdwxh
            // 		}]
            // 	}
            // });
        },
        watch: {
            //自动补全检测值
            search(val) {
                console.log("search触发", val, this.items);
                //当前变化值去掉空格有值
                if (val && val.trim()) {
                    for (let i in this.items) {
                        // console.log("选择了上次加载的某个数据项，则不进行加载");
                        if (this.items[i].item_text == val) {
                            return true;
                        }
                    }
                    //触发动态加载数据
                    this.selectUnit(val);
                }
            },
        },
        methods: {
            //动态补全获取父级单位信息
            selectUnit(v) {
                // console.log(v);
                if (this.timer) {
                    clearTimeout(this.timer);
                }
                this.timer = setTimeout(() => {
                    this.$http
                        .post("/organization/query", {
                            dwqch: v
                        })
                        .then(res => {
                            // console.log(res);
                            this.items = [];
                            for (let i in res) {
                                //详情界面时，过滤掉结果集中包含自己的那一条
                                if (this.dw.dwxh != res[i].dwxh) {
                                    //封装显示的下拉数据具体显示值
                                    res[i].item_text = res[i].dwqch + "（" + res[i].zjlb + "-" + res[i].zjhm + "）";
                                    res[i].item_value = res[i].dwxh;
                                    this.items.push(res[i]);
                                }
                            }
                            this.loading = true;
                        });
                    clearTimeout(this.timer);
                }, 2000);
            },

            /**
             * 注销
             */
            cancel() {
                this.$confirm("确认注销?", [{
                    text: "取消",
                    onPress: () => {
                        console.log("取消");
                    }
                },
                    {
                        text: "确认",
                        onPress: () => {
                            console.log(this.dw)
                            //调用注销接口

                        }
                    }
                ]);
            },
            /**
             * 变更
             */
            change() {
                this.$refs.form.validate()
                if (this.valid) {
                    this.$confirm("确认变更?", [{
                        text: "取消",
                        onPress: () => {
                            console.log("取消");
                        }
                    },
                        {
                            text: "确认",
                            onPress: () => {
                                console.log(this.dw)
                                //调用注销接口

                            }
                        }
                    ]);
                }
            },

        },
    }
</script>
<style>
    .fab2 {
        bottom: calc(72px + 16px) !important;
    }
</style>
