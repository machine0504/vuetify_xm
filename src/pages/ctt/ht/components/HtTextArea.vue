<template>
    <v-textarea
            v-model="val"
            :label="label"
            :disabled="disabled"
            :readonly="readOnly"
            rows="1"
            auto-grow
            clearable
            hide-details
            class="mb-2"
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
            readOnly: Boolean,
            clearOnDisabled: {
                type: Boolean,
                default: true,
            }
        },
        model: {
            prop: 'value',
            event: 'input'
        },
        data() {
            return {}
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
            backgroundColor() {
                if (this.disabled) {
                    return HtComponentColor.disabledColor
                } else if (this.accent) {
                    return HtComponentColor.primaryColor
                } else if (this.readOnly) {
                    return HtComponentColor.readOnlyColor
                } else {
                    return HtComponentColor.defaultColor
                }
            }
        },
        watch: {
            disabled(val) {
                if (val && this.clearOnDisabled) {
                    this.val = ''
                }
            }
        },
        created() {
            if (this.disabled && this.clearOnDisabled) {
                this.val = ''
            }
        }
    }
</script>

<style scoped>
</style>
