<template>
    <v-container>
        <v-card class="">
            <v-form ref="form" v-model="valid">
                <v-container>
                    <v-row>
                        <!-- 行政区划 -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-autocomplete label="行政区划" :disabled="disabled" v-model="djq.xzqhxh" :items="xzqhItems" :loading="isLoading" item-value="dicvalue" item-text="dickey" no-data-text="未匹配到信息,请切换关键字" :rules="validateRules.testDemo"
                                            clearable outlined dense flat cache-items></v-autocomplete>
                        </v-col>

                        <!--          地籍区登记单元代码              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="地籍区登记单元代码" :disabled="disabled" v-model="djq.djqdjdydm" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
                                          maxlength="28" :counter="28" autofocus clearable outlined dense></v-text-field>
                        </v-col>

                        <!--          地籍区名称              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="地籍区名称" :disabled="disabled" v-model="djq.djqmc" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
                                     counter    autofocus clearable outlined dense></v-text-field>
                        </v-col>

                        <!--          地籍区代码              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="地籍区代码" :disabled="disabled" v-model="djq.djqdm" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
                                          maxlength="50"  autofocus clearable outlined dense></v-text-field>
                        </v-col>
                        <!--          街道办/乡镇              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label=" 街道办/乡镇" :disabled="disabled" v-model="djq.jdb" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
                                          maxlength="50"  autofocus clearable outlined dense></v-text-field>
                        </v-col>

                        <!--          地籍区面积              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="地籍区面积" :disabled="disabled" v-model="djq.djqmj" hint="必填" persistent-hint :rules="validateRules.mjRules" type="number"
                                           clearable outlined dense></v-text-field>
                        </v-col>

                        <!--          地籍区界限（要素代码）              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="地籍区界限（要素代码）" :disabled="disabled" v-model="djq.djqjxdm" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
                                           clearable outlined dense></v-text-field>
                        </v-col>

                        <!--          地籍区界限类型              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="地籍区界限类型" :disabled="disabled" v-model="djq.djqjxlx" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
                             clearable outlined dense></v-text-field>
                        </v-col>


                        <!--          地籍区界线性质              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="地籍区界线性质" :disabled="disabled" v-model="djq.djqjxxz" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
                                           clearable outlined dense></v-text-field>
                        </v-col>

                        <!--          地籍区界线说明              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="地籍区界线说明" :disabled="disabled" v-model="djq.djqjxsm" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
                                           clearable outlined dense></v-text-field>
                        </v-col>

                        <!--          地籍区图元序号              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="地籍区图元序号" :disabled="disabled" v-model="djq.djqtyxh" hint="必填" persistent-hint :rules="validateRules.NOEmpty" type="number"
                                           clearable outlined dense></v-text-field>
                        </v-col>

                        <!--          地籍区图元编码              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="地籍区图元编码" :disabled="disabled" v-model="djq.djqtybm" hint="必填" persistent-hint :rules="validateRules.NOEmpty" type="number"
                                           clearable outlined dense></v-text-field>
                        </v-col>

                        <!--          地籍区文件名称              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="地籍区文件名称" :disabled="disabled" v-model="djq.djqwjmc" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
                                          clearable outlined dense></v-text-field>
                        </v-col>

                        <!--          说明              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="说明" :disabled="disabled" v-model="djq.shm"  persistent-hint
                                           clearable outlined dense></v-text-field>
                        </v-col>

                        <!-- 按钮区 -->
                        <v-col v-if="!isCreate" class="py-0 d-flex justify-center" cols="12">
                            <v-btn color="red darken-1 mx-2"  dark @click="cancel()">注销
                            </v-btn>
                            <v-btn  color="blue darken-1 mx-2"  dark @click="change()">变更
                            </v-btn>
                        </v-col>
                        <v-col v-else class="py-0 d-flex justify-center" cols="12">
                            <v-btn  color="blue darken-1 mx-2" dark @click="change()">新建
                            </v-btn>
                        </v-col>
                    </v-row>
                </v-container>
            </v-form>
        </v-card>
    </v-container>
</template>

<script>
    import validateRules from '@/common/validate-rules';

    export default {
        name: 'djqEdit',
        data: () => ({
            //是否新建
            isCreate: true,
            //是否可编辑
            disabled: false,
            //校验规则
            validateRules,
            //自动补全
            xzqhItems: [],
            isLoading: false,
            search: null,
            timer: "",
            //form表单校验结果
            valid: true,
            //form 输入项
            djq: {},
            xzqh: ''
        }),
        created() {
            this.xzqhItems = this.$selectList['njsxzqh']
            if(this.$route.query.djqmc){
                this.isCreate = false
                this.djq = this.$store.getters['CTTYw/djq/getDjq']
                console.log('djq',this.djq)
            }
        },
        methods: {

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
