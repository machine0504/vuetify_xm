<template>
    <v-select hide-details single-line dense :disabled="disabled" :label="label" :items="items" v-model="val" :style="{width: width + 'px'}"   style="display: inline-block"></v-select>
</template>

<script>
    export default {
        name: "HtSelect",
        props: {
            label: String,
            items: Array,
            value: String,
            disabled: Boolean,
            ssm :Boolean,
            sm :Boolean,
            md: Boolean,
            lg: Boolean,
            xl: Boolean,
            size:Number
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
                    return this.size
                }
                if (this.ssm) {
                    return this.ssmNum
                }
                if (this.sm) {
                    return this.smNum
                }
                if (this.md) {
                    return this.mdNum
                }
                if (this.lg) {
                    return this.lgNum
                }
                if (this.xl) {
                    return this.xlNum
                }
                return this.default

            }
        },
        data() {
            return {
                ssmNum: 30,
                smNum: 80,
                mdNum: 110,
                lgNum: 200,
                xlNum: 250,
                default: 150
            }
        }
    }
</script>

<style scoped>

</style>
