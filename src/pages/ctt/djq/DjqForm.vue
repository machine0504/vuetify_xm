<template>
    <v-container>
        <v-row>
            <!-- 行政区划 -->
            <v-col class="py-0"
                   cols="12"
                   sm="6">
                <v-autocomplete
                        label="行政区划"
                        :disabled="disabled"
                        v-model="djq.xzqhxh"
                        :items="xzqhItems"
                        no-data-text="未匹配到信息,请切换关键字"
                        :rules="validateRules.NOEmpty"
                        clearable
                        flat
                        hint="必填"

                        autofocus
                        cache-items />
            </v-col>

            <!--          地籍区登记单元代码              -->
            <v-col class="py-0"
                   cols="12"
                   sm="6">
                <bit-input label="登记单元代码"
                           :disabled="disabled"
                           v-model="djq.djqdjdydm"
                           hint="必填"

                           :rules="validateRules.minLength(7)"
                           maxlength="9"
                           :counter="9"
                           autofocus
                           clearable />
            </v-col>

            <!--          地籍区名称              -->
            <v-col class="py-0"
                   cols="12"
                   sm="6">
                <bit-input label="名称"
                           :disabled="disabled"
                           v-model="djq.djqmc"
                           hint="必填"

                           :rules="validateRules.NOEmpty"
                           counter
                           autofocus
                           clearable />
            </v-col>

            <!--          地籍区代码              -->
            <v-col class="py-0"
                   cols="12"
                   sm="6">
                <bit-input label="代码"
                           :disabled="disabled"
                           v-model="djq.djqdm"
                           hint="必填"

                           :rules="validateRules.NOEmpty"
                           autofocus
                           clearable />
            </v-col>
            <!--          街道办/乡镇              -->
            <v-col class="py-0"
                   cols="12"
                   sm="6">
                <bit-input label="街道办/乡镇"
                           :disabled="disabled"
                           v-model="djq.jdb"
                           hint="必填"

                           :rules="validateRules.NOEmpty"
                           autofocus
                           clearable />
            </v-col>

            <!--          地籍区面积              -->
            <v-col class="py-0"
                   cols="12"
                   sm="6">
                <bit-input label="面积"
                           :disabled="disabled"
                           v-model="djq.djqmj"
                           hint="必填"

                           :rules="validateRules.mjRules"
                           type="number"
                           clearable />
            </v-col>
            <!--          地籍区图元序号              -->
            <v-col class="py-0"
                   cols="12"
                   sm="6">
                <bit-input label="图元序号"
                           :disabled="disabled"
                           v-model="djq.djqtyxh"
                           hint="必填"

                           :rules="validateRules.NOEmpty"
                           type="number"
                           clearable />
            </v-col>

            <!--          地籍区图元编码              -->
            <v-col class="py-0"
                   cols="12"
                   sm="6">
                <bit-input label="图元编码"
                           :disabled="disabled"
                           v-model="djq.djqtybm"
                           hint="必填"

                           :rules="validateRules.NOEmpty"
                           type="number"
                           clearable />
            </v-col>
<!--            &lt;!&ndash;          地籍区矢量图             &ndash;&gt;-->
<!--            <v-col class="py-0"-->
<!--                   cols="12"-->
<!--                   sm="6">-->
<!--                <bit-input label="矢量图"-->
<!--                           :disabled="disabled"-->
<!--                           v-model="djq.djqslt"-->

<!--                         -->

<!--                           type="number"-->
<!--                           clearable />-->
<!--            </v-col>-->

<!--            &lt;!&ndash;          地籍区影像图              &ndash;&gt;-->
<!--            <v-col class="py-0"-->
<!--                   cols="12"-->
<!--                   sm="6">-->
<!--                <bit-input label="影像图"-->
<!--                           :disabled="disabled"-->
<!--                           v-model="djq.djqyxt"-->

<!--                         -->

<!--                           type="number"-->
<!--                           clearable />-->
<!--            </v-col>-->

            <!--          地籍区文件名称              -->
            <v-col class="py-0"
                   cols="12"
                   sm="6">
                <bit-input label="文件名称"
                           :disabled="disabled"
                           v-model="djq.djqwjmc"



                           clearable />
            </v-col>


            <!--          地籍区界限（要素代码）              -->
            <v-col class="py-0"
                   cols="12"
                   sm="6">
                <bit-input label="界限（要素代码）"
                           :disabled="disabled"
                           v-model="djq.djqjxdm"

                           clearable />
            </v-col>

            <!--          地籍区界限类型              -->
            <v-col class="py-0"
                   cols="12"
                   sm="6">
                <bit-input label="界限类型"
                           :disabled="disabled"
                           v-model="djq.djqjxlx"

                           clearable />
            </v-col>


            <!--          地籍区界线性质              -->
            <v-col class="py-0"
                   cols="12"
                   sm="6">
                <bit-input label="界线性质"
                           :disabled="disabled"
                           v-model="djq.djqjxxz"

                           clearable />
            </v-col>

            <!--          地籍区界线说明              -->
            <v-col class="py-0"
                   cols="12"
                   sm="6">
                <bit-input label="界线说明"
                           :disabled="disabled"
                           v-model="djq.djqjxsm"

                           clearable />
            </v-col>


            <!--          说明              -->
            <v-col class="py-0"
                   cols="12"
                   sm="6">
                <bit-input label="地籍区说明"
                           :disabled="disabled"
                           v-model="djq.shm"

                           clearable />
            </v-col>
        </v-row>
    </v-container>
</template>

<script>
    import {queryXzqhList} from '@/apis/ctt-djq'
    import validateRules from '@/common/validate-rules';

    export default {
        name: 'djqForm',
        data: () => ({
            //校验规则
            validateRules,
            search: null,
        }),
        props: {
            value: Object,
            disabled: Boolean,
            xzqhItems:Array,
        },
        computed: {
            djq: {
                get() {
                    return this.value
                },
                set(val) {
                    return this.$emit('input', val)
                }
            },
        }
    }
</script>
<style scoped>
</style>
