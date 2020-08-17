<template>
    <v-radio-group row
                   style="display: inline-block"
                   dense
                   hide-details
                   v-model="index"
                   :class="backgroundColor"
                   :disabled="disabled || readOnly"
                   :readonly="readOnly"
    >
        <v-radio
                v-for="n in items.length"
                :key="n"
                :label="items[n -1]"
                :value="n + ''"
                @click="click(n+ '')"
        ></v-radio>
        <v-radio :value="(items.length + 1) + ''"
                 @click="click((items.length + 1)+ '')">
            <template v-slot:label>
                <v-text-field
                        v-model="input"
                        single-line
                        dense
                        hide-details
                        :disabled="!isInputSelected || disabled || readOnly"
                        :style=" {width: iSize ? iSize + 'px' : defaultInputWidth + 'px'}"
                        class="ml-1 mr-1"
                        @input="qt = input"
                ></v-text-field>
                <label>{{iAppend}}</label>
            </template>
        </v-radio>
    </v-radio-group>
</template>

<script>
    import {HtComponentColor} from '@/pages/ctt/ht/components/ht-component-color'

    export default {
        name: "HtRadioGroupInput",
        props: {
            accent: Boolean,
            ordinary: Boolean,
            value: {
                type: [Object, String],
                default: () => {
                    return {
                        index: null,
                        qt: null
                    }
                }
            },
            disabled: Boolean,
            readOnly: Boolean,
            items: {
                type: Array,
                default: () => {
                    return []
                }
            },
            //输入框后追加得描述信息
            iAppend: String,
            //输入框大小
            iSize: [Number, String],
            history: Object,
            clearOnDisabled: {
                type: Boolean,
                default: true,
            }

        },
        data() {
            return {
                defaultInputWidth: 120,
                input: '',
            }
        },
        watch: {

            disabled(val) {
                if (this.clearOnDisabled) {
                    if (val) {
                        this.$emit('input', {
                            index: null,
                            qt: null
                        })
                    } else {
                        if (!this.index && this.history && !this.readOnly) {
                            this.$emit('input', this.history)
                        }
                        if (this.index === (this.items.length + 1 + '')) {
                            if (this.qt) {
                                this.input = this.qt
                            }
                        }
                    }
                }
            }
        },
        computed: {
            index: {
                get() {
                    let res = null
                    if (this.value instanceof Object) {
                        if (this.value.index) {
                            res = this.value.index + ''
                        }
                    } else {
                        let isQt = true
                        res = this.value
                        for (let i = 0; i < this.items.length; i++) {
                            if (res === this.items[i] || +res === i) {
                                res = i + 1 + ''
                                isQt = false
                                break
                            }
                        }
                        if (isQt && res) {
                            res = this.items.length + 1 + ''
                        }
                    }
                    return res
                },
                set(val) {
                    // console.log('setIndex', val)
                    let qt = ''
                    if (val === (this.items.length + 1)) {
                        qt = this.qt
                    } else {
                        this.input = ''
                    }
                    this.$emit('input', {
                        index: val,
                        qt: qt
                    })
                    this.$emit('update:history', {
                        index: val,
                        qt: qt
                    })
                }
            },
            qt: {
                get() {
                    if (this.isInputSelected) {
                        if (
                            this.value instanceof Object) {
                            return this.value.qt
                        } else if ('null' !== this.value && 'undefined' !== this.value) {
                            return this.value
                        } else {
                            return ''
                        }
                    } else {
                        return ''
                    }
                },
                set(val) {
                    // console.log('setQt', val)
                    this.$emit('input', {
                        index: this.items.length + 1,
                        qt: val
                    })
                    this.$emit('update:history', {
                        index: this.items.length + 1,
                        qt: val
                    })
                }

            },
            isInputSelected() {
                return (this.index + '') === (this.items.length + 1 + '')
            },
            backgroundColor() {
                if (this.disabled) {
                    return HtComponentColor.disabledColor
                }
                if (this.ordinary) {
                    return HtComponentColor.defaultColor
                }
                if (this.accent) {
                    return HtComponentColor.primaryColor
                }
                if (this.readOnly) {
                    return HtComponentColor.readOnlyColor
                }
                if (!this.index && !this.history) {
                    return HtComponentColor.secondaryColor
                }
                return HtComponentColor.defaultColor
            },
        },
        methods: {
            click(item) {
                console.log(item)
                if (item === this.index) {
                    this.index = ''
                } else {
                    this.index = item
                }
            },
        },
        created() {
            let useHistory = false
            if (!this.index && this.history && !this.readOnly && !this.disabled && !this.$parent.htnr.hasSaved) {
                this.$emit('input', this.history)
                useHistory = true
            }

            if (useHistory) {
                if (this.history.index == (this.items.length + 1)) {
                    this.input = this.history.qt
                }
            } else if (this.index == (this.items.length + 1)) {
                if (this.qt) {
                    this.input = this.qt
                }
            }
        }
    }
</script>

<style>
    label {
        text-indent: 0;
    }
</style>
