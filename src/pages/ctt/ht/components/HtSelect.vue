<template>
    <v-select hide-details
              single-line
              dense
              :disabled="disabled"
              :readonly="readOnly"
              :placeholder="disabled || readOnly ? '' : label "
              :items="items"
              v-model="val"
              clearable
              :style="{width: width +''}"
              :class="backgroundColor"
              style="display: inline-block"></v-select>
</template>

<script>
    import {HtComponentColor} from '@/pages/ctt/ht/components/ht-component-color'

    export default {
        name: "HtSelect",
        props: {
            label: String,
            items: Array,
            value: String,
            disabled: Boolean,
            readOnly:Boolean,
            ssm: Boolean,
            sm: Boolean,
            md: Boolean,
            lg: Boolean,
            xl: Boolean,
            size: Number,
            accent:Boolean,
            ordinary: Boolean,
            fullWidth:Boolean,
            history:String,
            clearOnDisabled: {
                type:Boolean,
                default:true,
            }
        },
        computed: {
            val: {
                get() {
                    return this.value
                },
                set(val) {
                    // console.log('setVal',val)
                    this.$emit('input', val)
                    if(val){
                        this.$emit('update:history', val)
                    }

                }
            },
            width() {
                let extendNum = 0
                if(navigator.userAgent.indexOf("Firefox") > 0){
                    extendNum = 50
                }
                if (this.size) {
                    return this.size + 'px'
                }
                if (this.ssm) {

                    return (this.ssmNum + extendNum) + 'px'
                }
                if (this.sm) {
                    return (this.smNum + extendNum) + 'px'
                }
                if (this.md) {
                    return (this.mdNum + extendNum) + 'px'
                }
                if (this.lg) {
                    return (this.lgNum + extendNum) + 'px'
                }
                if (this.xl) {
                    return (this.xlNum + extendNum) + 'px'
                }
                if(this.fullWidth){
                    return '100%'
                }
                return (this.default + extendNum) + 'px'

            },
            backgroundColor() {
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
                if (!this.val && !this.history) {
                    return HtComponentColor.secondaryColor
                }
                return HtComponentColor.defaultColor
            }
        },
        data() {
            return {
                ssmNum: 120,
                smNum: 140,
                mdNum: 160,
                lgNum: 220,
                xlNum: 250,
                default: 180
            }
        },
        watch:{
          disabled(val){
              if(this.clearOnDisabled){
                  if(val){
                      this.val = ''
                  }else if (!this.val && this.history && !this.readOnly) {
                      this.val = this.history
                  }
              }
          }
        },
        created() {
            if (!this.val && this.history && !this.readOnly && !this.disabled && !this.$parent.htnr.hasSaved) {
               this.val = this.history
            }
        }
    }
</script>

<style>

</style>
