<template>
    <v-textarea
            v-model="val"
            :label="label"
            :disabled="disabled"
            rows="1"
            auto-grow
            clearable
            clear-icon="mdi-cancel"
            style="display: inline-block;width: 100%;"
    ></v-textarea>
</template>

<script>
    export default {
        name: "HtTextArea",
        props: {
            value: String,
            label: String,
            disabled: Boolean,
        },
        model: {
            prop: 'value',
            event: 'input'
        },
        data(){
          return {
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
        }
    }
</script>

<style scoped>
</style>
