<template>
    <span class="ml-1 mr-1">
        <ht-checkbox v-model="groupValues[index]" :label="item" :disabled="disabled" v-for="(item,index) in items" :key="index" @input="input(item)"></ht-checkbox>
        <ht-checkbox-input v-model="groupValues.qt" :label="groupValues.qt ? val : '其他'"  :disabled="disabled" :edit-label="groupValues.qt" @updateLabel="updateLabel" @input="updateLabel(newLabel)"></ht-checkbox-input>
    </span>
</template>

<script>
    import HtCheckbox from './HtCheckbox'
    import HtCheckboxInput from './HtCheckboxInput'

    export default {
        name: "HtCheckboxGroupQt",
        components: {
            HtCheckbox,
            HtCheckboxInput
        },
        props: {
            value: String,
            disabled: Boolean,
            items: Array
        },
        data(){
          return {
              newLabel:'其他'
          }
        },
        computed: {
            val: {
                get() {
                    return this.value
                }
            },
            groupValues: {
                get() {
                    let res = {}, index = 0,qt =true
                    for (; index < this.items.length; index++) {
                        if (this.val === this.items[index]) {
                            res[index] = true
                            qt = false
                        } else {
                            res[index] = false
                        }
                    }
                    res.qt = qt
                    return res
                }
            }
        },
        methods: {
            input(item) {
                this.$emit('input', item)
            },
            updateLabel(val){
                this.newLabel = val
                this.$emit('input',val)
            }
        }
    }
</script>

<style scoped>

</style>
