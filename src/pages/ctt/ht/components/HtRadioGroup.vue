<template>
    <v-radio-group row style="display: inline-block"
                   dense hide-details v-model="val" :disabled="disabled">
        <v-radio
                v-for="n in radioNum"
                :key="n"
                :label="items[n -1]"
                :value="n +''"
        ></v-radio>
    </v-radio-group>
</template>

<script>
    export default {
        name: "HtRadioGroup",
        props: {
            value: String,
            disabled: Boolean,
            items: {
                type: Array,
                default: () => {
                    return []
                }
            }
        },
        computed: {
            val: {
                get() {
                    let i = 0;
                    for (; i < this.items.length; i++) {
                        if (this.value === this.items[i]) {
                            return i + 1 + '' //转化成字符串
                        }
                    }
                    return this.value
                },
                set(val) {
                    this.$emit('input', val)
                }
            },
            radioNum() {
                return this.items.length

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
