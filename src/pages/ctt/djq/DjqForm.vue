<template>
    <v-container>
                    <v-row>
                        <!-- 行政区划 -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-autocomplete label="行政区划" :disabled="disabled" v-model="djq.xzqhxh" :items="xzqhItems" :loading="isLoading" item-value="dicvalue" item-text="dickey" no-data-text="未匹配到信息,请切换关键字" :rules="validateRules.testDemo"
                                            clearable  flat cache-items></v-autocomplete>
                        </v-col>

                        <!--          地籍区登记单元代码              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="地籍区登记单元代码" :disabled="disabled" v-model="djq.djqdjdydm" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
                                          maxlength="28" :counter="28" autofocus clearable ></v-text-field>
                        </v-col>

                        <!--          地籍区名称              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="地籍区名称" :disabled="disabled" v-model="djq.djqmc" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
                                     counter    autofocus clearable ></v-text-field>
                        </v-col>

                        <!--          地籍区代码              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="地籍区代码" :disabled="disabled" v-model="djq.djqdm" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
                                          maxlength="50"  autofocus clearable ></v-text-field>
                        </v-col>
                        <!--          街道办/乡镇              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label=" 街道办/乡镇" :disabled="disabled" v-model="djq.jdb" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
                                          maxlength="50"  autofocus clearable ></v-text-field>
                        </v-col>

                        <!--          地籍区面积              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="地籍区面积" :disabled="disabled" v-model="djq.djqmj" hint="必填" persistent-hint :rules="validateRules.mjRules" type="number"
                                           clearable ></v-text-field>
                        </v-col>

                        <!--          地籍区界限（要素代码）              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="地籍区界限（要素代码）" :disabled="disabled" v-model="djq.djqjxdm" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
                                           clearable ></v-text-field>
                        </v-col>

                        <!--          地籍区界限类型              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="地籍区界限类型" :disabled="disabled" v-model="djq.djqjxlx" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
                             clearable ></v-text-field>
                        </v-col>


                        <!--          地籍区界线性质              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="地籍区界线性质" :disabled="disabled" v-model="djq.djqjxxz" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
                                           clearable ></v-text-field>
                        </v-col>

                        <!--          地籍区界线说明              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="地籍区界线说明" :disabled="disabled" v-model="djq.djqjxsm" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
                                           clearable ></v-text-field>
                        </v-col>

                        <!--          地籍区图元序号              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="地籍区图元序号" :disabled="disabled" v-model="djq.djqtyxh" hint="必填" persistent-hint :rules="validateRules.NOEmpty" type="number"
                                           clearable ></v-text-field>
                        </v-col>

                        <!--          地籍区图元编码              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="地籍区图元编码" :disabled="disabled" v-model="djq.djqtybm" hint="必填" persistent-hint :rules="validateRules.NOEmpty" type="number"
                                           clearable ></v-text-field>
                        </v-col>

                        <!--          地籍区文件名称              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="地籍区文件名称" :disabled="disabled" v-model="djq.djqwjmc" hint="必填" persistent-hint :rules="validateRules.NOEmpty"
                                          clearable ></v-text-field>
                        </v-col>

                        <!--          说明              -->
                        <v-col class="py-0" cols="12" sm="6">
                            <v-text-field label="说明" :disabled="disabled" v-model="djq.shm"  persistent-hint
                                           clearable ></v-text-field>
                        </v-col>
                    </v-row>
    </v-container>
</template>

<script>
    import validateRules from '@/common/validate-rules';

    export default {
        name: 'djqForm',
        data: () => ({
            //校验规则
            validateRules,
            //自动补全
            xzqhItems: [],
            isLoading: false,
            search: null,
        }),
        props: {
            value: Object,
            disabled:Boolean
        },
        computed: {
            djq: {
                get() {
                    return this.value
                },
                set(val) {
                    return this.$emit('input', val)
                }
            }
        }
    }
</script>
<style>
    .fab2 {
        bottom: calc(72px + 16px) !important;
    }
</style>
