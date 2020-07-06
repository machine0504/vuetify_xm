<template>
    <div class="input-container">
        <v-file-input
                class="bit-input-com"
                outlined
                persistent-hint
                hide-details="auto"
                :rules="rules"
                :readonly="readonly"
                :disabled="disabled"
                :error="error"
                :hint="hint"
                :error-messages="errorMessages"
                :suffix="suffix"
                :label="label+' '"
                v-model="inputVal"
                :placeholder="placeholder"
                @input="inputFn"
                @change="changeFn"
                :counter="counter"
                :maxlength="maxlength"
                :clearable="clearable"
                :type="type"
                :show-size="showFileSize"
                prepend-icon=""
        ></v-file-input>
    </div>
</template>
<script>
    export default {
        name: 'bitFileInput',
        props: {
            rules: {
                type: Array,
                default: function () {
                    return []
                }
            },
            showSize: Boolean,
            label: {
                type: String,
                default: ''
            },
            value: {
                default: ''
            },
            placeholder: {
                type: String,
                default: '请输入'
            },
            readonly: {
                type: Boolean,
                default: false
            },
            disabled: {
                type: Boolean,
                default: false
            },
            error: {
                type: Boolean,
                default: false
            },
            hint: {
                type: String,
                default: ''
            },
            errorMessages: {
                type: String,
                default: ''
            },
            suffix: {
                type: String,
                default: ''
            },
            rows: {
                default: 1
            },
            counter: {
                type: [Boolean, Number, String],
                default: undefined
            },
            maxlength: {
                type: [String, Number],
                default: undefined
            },
            clearable: Boolean,
            type: String,
        },
        data() {
            return {
                inputVal: this.value
            };
        },
        watch: {
            value(nVal, oVal) {
                this.inputVal = nVal;
            }
        },
        computed:{
            showFileSize(){
                return  !!this.inputVal && this.showSize
            }
        },
        methods: {
            //inputFn
            inputFn(e) {
                this.$emit('input', this.inputVal);
            },
            //changeFn
            changeFn(e) {
                this.$emit('change', this.inputVal);
            }
        }
    };
</script>
<style lang="scss"
       scoped>
    .input-container {
        position: relative;
        padding: 0;
        margin-top: 5px;
        margin-bottom: 12px;
    }
</style>
