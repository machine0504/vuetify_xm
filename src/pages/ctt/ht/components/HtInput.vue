<template>
    <v-text-field
            v-model="val"
            single-line
            :label="label"
            dense
            hide-details
            :disabled="disabled"
            style="display: inline-block"
            :style="style"
    ></v-text-field>
</template>

<script>
    export default {
        name: "HInput",
        props: {
            value: String,
            label: String,
            minWidth: String,
            maxWidth: {
                type: String,
                default: '130'
            },
            disabled: Boolean
        },
        model: {
            prop: 'value',
            event: 'input'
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
            style() {
                if (this.minWidth) {
                    return {minWidth: this.minWidth + 'px'}
                } else {
                    return {maxWidth: this.maxWidth + 'px'}
                }

            }
        }
    }
</script>

<style scoped>
    .v-text-field{
        margin-top: 0;
    }
</style>
