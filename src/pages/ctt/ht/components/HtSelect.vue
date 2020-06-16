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
            sizeSsm :Boolean,
            sizeSm :Boolean,
            sizeMd: Boolean,
            sizeLg: Boolean,
            sizeXl: Boolean,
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
                if (this.sizeSsm) {
                    return this.ssm
                }
                if (this.sizeSm) {
                    return this.sm
                }
                if (this.sizeMd) {
                    return this.md
                }
                if (this.sizeLg) {
                    return this.lg
                }
                if (this.sizeXl) {
                    return this.xl
                }
                return this.default

            }
        },
        data() {
            return {
                ssm: 30,
                sm: 80,
                md: 150,
                lg: 260,
                xl: 320,
                default: 200
            }
        }
    }
</script>

<style scoped>

</style>
