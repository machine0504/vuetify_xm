<template>
    <v-select hide-details
              single-line
              dense
              :disabled="disabled"
              :label="label"
              :items="items"
              v-model="val"
              :style="{width: width +''}"
              :class="accent ? 'light-green lighten-4':''"
              style="display: inline-block"></v-select>
</template>

<script>
    export default {
        name: "HtSelect",
        props: {
            label: String,
            items: Array,
            value: String,
            disabled: Boolean,
            ssm: Boolean,
            sm: Boolean,
            md: Boolean,
            lg: Boolean,
            xl: Boolean,
            size: Number,
            accent:Boolean,
            fullWidth:Boolean,
        },
        computed: {
            val: {
                get() {
                    return this.value
                },
                set(val) {
                    this.$emit('input', val)
                }
            },
            width() {
                if (this.size) {
                    return this.size + 'px'
                }
                if (this.ssm) {
                    return this.ssmNum + 'px'
                }
                if (this.sm) {
                    return this.smNum + 'px'
                }
                if (this.md) {
                    return this.mdNum + 'px'
                }
                if (this.lg) {
                    return this.lgNum + 'px'
                }
                if (this.xl) {
                    return this.xlNum + 'px'
                }
                if(this.fullWidth){
                    return '100%'
                }
                return this.default + 'px'

            }
        },
        data() {
            return {
                ssmNum: 80,
                smNum: 100,
                mdNum: 120,
                lgNum: 200,
                xlNum: 230,
                default: 150
            }
        }
    }
</script>

<style>

</style>
