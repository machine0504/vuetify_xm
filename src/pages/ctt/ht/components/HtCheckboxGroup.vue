<template>
    <span class="ml-1 mr-1">
        <ht-checkbox v-model="groupValues[index]" :label="item" :disabled="disabled" v-for="(item,index) in items" :key="index" @input="input(item)"></ht-checkbox>
    </span>
</template>

<script>
    import HtCheckbox from './HtCheckbox'

    export default {
        name: "HtCheckboxGroup",
        components: {
            HtCheckbox
        },
        props: {
            value: String,
            disabled: Boolean,
            items: Array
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
            groupValues: {
                get() {
                    let res = {}, index = 0
                    for (; index < this.items.length; index++) {
                        if (this.val === this.items[index]) {
                            res[index] = true
                        } else {
                            res[index] = false
                        }
                    }
                    return res
                }
            }
        },
        methods: {
            input(item) {
                this.$emit('input', item)
            }
        }
    }
</script>

<style scoped>

</style>
