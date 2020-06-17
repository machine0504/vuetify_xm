<template>
    <v-checkbox v-model="checkbox" :label="label" :disabled="disabled" dense hide-details  style="display: inline-block">
        <template v-slot:label>
            <ht-input v-model="qt"
                      :ssm="iSsm" :sm="iSm" :md="iMd" :lg="iLg" :xl="iXl" :xxl="iXxl" :size="inputSize"
                      :disabled="!checkbox" no-margin/>
            <label>{{iAppend}}</label>
        </template>
    </v-checkbox>
</template>

<script>
    import HtInput from './HtInput'
    export default {
        name: "HtCheckboxInput",
        components:{
            HtInput
        },
        data(){
          return {
              defaultInputWidth: 120
          }
        },
        props: {
            value: Boolean,
            label: String,
            disabled:Boolean,
            //输入框后追加得描述信息
            iAppend: String,
            //输入框大小
            iSsm: Boolean,
            iSm: Boolean,
            iMd: Boolean,
            iLg: Boolean,
            iXl: Boolean,
            iXxl: Boolean,
            iSize: Number
        },
        model: {
            prop: 'value',
            event: 'input'
        },
        computed: {
            checkbox: {
                get() {
                    return this.value
                },
                set(val) {
                    this.$emit('input', val)
                }
            },
        },
        methods:{
            updateLabel(){
                this.$emit('updateLabel', this.newLabel)
            }
        }
    }
</script>

<style scoped>
    label{
        text-indent: 0;
    }
</style>
