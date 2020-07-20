<template>
    <v-radio-group row
                   style="display: inline-block"
                   dense
                   hide-details
                   v-model="val"
                   :class="backgroundColor"
                   :disabled="disabled"
                   :readonly="readOnly"
    >
        <v-radio
                v-for="n in radioNum"
                :key="n"
                :label="items[n -1]"
                :value="n +''"
                @click="click(n+'')"

        ></v-radio>
    </v-radio-group>
</template>

<script>
    import {HtComponentColor} from '@/pages/ctt/ht/components/ht-component-color'

    export default {
        name: "HtRadioGroup",
        props: {
            accent:Boolean,
            ordinary: Boolean,
            value: String,
            disabled: Boolean,
            readOnly:Boolean,
            items: {
                type: Array,
                default: () => {
                    return []
                }
            },
            history:String,
            clearOnDisabled:{
                type: Boolean,
                default: true,
            }
        },
        computed: {
            val: {
                get() {
                    let i = 0;
                    if(this.value !== undefined && this.value != null){
                        for (; i < this.items.length; i++) {
                            if (this.value === this.items[i]) {
                                return i + 1 + '' //转化成字符串
                            }
                        }
                    }
                    return this.value
                },
                set(val) {
                    this.$emit('input', val)
                    this.$emit('update:history', val)
                }
            },
            radioNum() {
                return this.items.length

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
                    }else if((this.val === undefined || this.val === null) && !this.readOnly
                        && (this.history !== undefined || this.history != null)){
                        this.val = this.history
                    }
                }
            }
        },
        methods:{
            click(item){
               if(item === this.val){
                   this.val = ''
               }else{
                   this.val = item
               }
            },
        },
        created() {
            if((this.val === undefined || this.val === null && !this.readOnly)
                && (this.history !== undefined || this.history != null) && !this.disabled && !this.$parent.htnr.hasSaved){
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
