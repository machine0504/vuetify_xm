<template>
    <v-checkbox v-model="checkbox" :label="label" :disabled="disabled" dense hide-details  style="display: inline-block"></v-checkbox>
</template>

<script>

    export default {
        name: "HtCheckbox",
        data(){
          return {
              newLabel: ''
          }
        },
        props: {
            value: Boolean,
            label: String,
            disabled:Boolean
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
        },
        methods:{
            updateLabel(){
                this.$emit('updateLabel', this.newLabel)
            }
        }
    }
</script>

<style>
    label{
        text-indent: 0;
    }
    .v-input--selection-controls{
        margin-top: 0;
        padding-top: 0;
    }
</style>
