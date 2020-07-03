<template>
    <v-checkbox :class="dyClass"
                v-model="checkbox"
                :label="label"
                :disabled="disabled"
                dense
                hide-details
                style="display: inline-block">
    </v-checkbox>
</template>

<script>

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
            noMargin: Boolean,
            accent:Boolean,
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
            dyClass(){
                let res = ''
                if(this.accent){
                    res += 'light-green lighten-4'
                }
                if(this.noMargin){
                    res += 'ml-1 mr-1'
                }
                return res
            }
        }
    }
</script>

<style>
    label {
        text-indent: 0;
    }
</style>
