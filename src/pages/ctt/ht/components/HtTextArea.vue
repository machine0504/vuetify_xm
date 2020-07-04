<template>
    <v-textarea
            v-model="val"
            :label="label"
            :disabled="disabled"
            rows="1"
            auto-grow
            clearable
            clear-icon="mdi-cancel"
            :class="backgroundColor"
            style="display: inline-block;width: 100%;"
    ></v-textarea>
</template>

<script>
    import {HtComponentColor} from './ht-component-color'

    export default {
        name: "HtTextArea",
        props: {
            accent: Boolean,
            value: String,
            label: String,
            disabled: Boolean,
        },
        model: {
            prop: 'value',
            event: 'input'
        },
        data() {
            return {
                backgroundColor: ''
            }
        },
        computed: {
            val: {
                get() {
                    return this.value
                },
                set(val) {
                    this.$emit('input', val)
                }
            }
        },
        created() {
            if (this.disabled) {
                this.backgroundColor = HtComponentColor.disabledColor
            } else if (this.accent) {
                this.backgroundColor = HtComponentColor.primaryColor
            } else {
                this.backgroundColor = HtComponentColor.defaultColor
            }
        }
    }
</script>

<style scoped>
</style>
