<template>
    <v-radio-group row style="display: inline-block"
                   dense hide-details v-model="index" :disabled="disabled">
        <v-radio
                v-for="n in items.length"
                :key="n"
                :label="items[n -1]"
                :value="n + ''"
        ></v-radio>
        <v-radio :value="(items.length + 1) + ''">
            <template v-slot:label>
                <ht-input v-model="qt"
                        :disabled = " !isInputSelected" :size="120" no-margin/>
            </template>
        </v-radio>
    </v-radio-group>
</template>

<script>
    import HtInput from './HtInput'
    export default {
        name: "HtRadioGroupInput",
        components:{HtInput},
        props: {
            value: {
                type: [Object,String],
                default: () =>{
                    return {
                        index:null,
                        qt:null
                    }
                }

            },
            disabled: Boolean,
            items: {
                type: Array,
                default: () => {
                    return []
                }
            }
        },
        computed: {
            index:{
                get() {
                    if (this.value instanceof Object) {
                        let i = 0;
                        for (; i < this.items.length; i++) {
                            if (this.value.index === this.items[i]) {
                                return i + 1
                            }
                        }
                        return this.value.index
                    } else {
                        let i = 0;
                        for (; i < this.items.length; i++) {
                            if (this.value === this.items[i]) {
                                return i + 1
                            }
                        }
                        return this.value
                    }
                },
                set(val){
                    let qt = ''
                    if(val === (this.items.length + 1)){
                        qt =this.qt
                    }
                    this.$emit('input', {
                        index: val,
                        qt: qt
                    })
                }
            },
            qt:{
                get(){
                    if(this.isInputSelected && this.value instanceof  Object){
                        return  this.value.qt
                    }else{
                        return ''
                    }
                },
                set(val){
                    this.$emit('input', {
                        index: this.index,
                        qt: val
                    })
                }

            },
            isInputSelected(){
                return this.index === (this.items.length + 1)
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
