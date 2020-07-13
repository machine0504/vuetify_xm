<template>
    <v-checkbox :class="dyClass"
                v-model="checkbox"
                :label="label"
                :disabled="disabled"
                :readonly="readOnly"
                dense
                hide-details
                style="display: inline-block">
    </v-checkbox>
</template>

<script>

    import {HtComponentColor} from '@/pages/ctt/ht/components/ht-component-color'

    export default {
        name: "HtCheckbox",
        data() {
            return {
                newLabel: ''
            }
        },
        props: {
            value: Boolean,
            label: String,
            disabled: Boolean,
            readOnly:Boolean,
            noMargin: Boolean,
            accent:Boolean,
            ordinary: Boolean,
            history:Boolean,
            clearOnDisabled:{
                type:Boolean,
                default:true,
            }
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
                    this.$emit('update:history', val)
                }
            },
            dyClass(){
                let res = this.backgroundColor
                if(this.noMargin){
                    res += ' ml-1 mr-1'
                }
                return res
            },
            backgroundColor(){
                if (this.disabled) {
                    return HtComponentColor.disabledColor
                }
                if(this.ordinary){
                    return HtComponentColor.defaultColor
                }
                if (this.accent) {
                    return HtComponentColor.primaryColor
                }
                if (this.readOnly) {
                    return HtComponentColor.readOnlyColor
                }
                if ((this.val === undefined || this.val === null)
                    && (this.history === undefined || this.history === null)) {
                    return HtComponentColor.secondaryColor
                }
                return HtComponentColor.defaultColor
            }
        },
        watch:{
            disabled(val){
                if(this.clearOnDisabled){
                    if(val){
                        this.val = null
                    }else if ((this.val === undefined || this.val === null) && !this.readOnly
                        && (this.history !== undefined && this.history !== null)) {
                        this.val = this.history
                    }
                }
            }
        },
        created() {
            if ((this.val === undefined || this.val === null) && !this.readOnly
                && (this.history !== undefined && this.history !== null) && !this.disabled && !this.$parent.htnr.hasSaved) {
                this.val = this.history
            }
        }
    }
</script>

<style>
    label {
        text-indent: 0;
    }
</style>
