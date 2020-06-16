<template>
    <div class="v-input v-input--dense theme--light  v-input--checkbox"
         :class="{'v-input--is-disabled':disabled,'v-input--is-label-active':checkbox,'v-input--is-dirty':checkbox,'primary--text':checkbox}"
         style="display: inline-block">
        <div class="v-input__control" @click="checkbox = !checkbox">
            <div class="v-input__slot">
                <div class="v-input--selection-controls__input">
                    <i  class="v-icon notranslate v-icon--dense mdi  theme--light"
                       :class="checkbox ? 'mdi-checkbox-marked primary--text' : 'mdi-checkbox-blank-outline ' "
                    ></i>
                    <input  role="checkbox" type="checkbox" v-model="checkbox" :disabled="disabled? 'disabled': ''">
                    <div class="v-input--selection-controls__ripple" :class="checkbox ? 'primary--text' : ''"></div>
                </div>
<!--                <label v-if="!editLabel" class="v-label theme&#45;&#45;light" style="left: 0; right: auto; position: relative;">{{label}}</label>-->
                <ht-input no-margin v-model="newLabel" @input="updateLabel" :disabled="disabled || !editLabel" :size="100" ></ht-input>
            </div>
<!--            <div class="v-messages theme&#45;&#45;light">-->
<!--                <div class="v-messages__wrapper"></div>-->
<!--            </div>-->
        </div>
    </div>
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
