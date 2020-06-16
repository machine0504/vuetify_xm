<template>
    <v-checkbox v-model="checkbox" :label="label" :disabled="disabled" dense hide-details  style="display: inline-block">
        <template v-slot:label>
            <ht-input :size="120"></ht-input>
        </template>
    </v-checkbox>
</template>

<script>
    import HtInput from './HtInput'
    export default {
        name: "HtCheckboxInput",
        components:{
            HtInput
        },
        data(){
          return {
              newLabel: ''
          }
        },
        props: {
            value: Boolean,
            label: String,
            disabled:Boolean,
            editLabel:Boolean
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

<style scoped>
    label{
        text-indent: 0;
    }
</style>
