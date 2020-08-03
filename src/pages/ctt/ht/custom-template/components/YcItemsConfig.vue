<template>
    <v-row class="mx-8"
           v-show="!disabled">
        <v-col cols="12"
               style="min-height: 60px;">
            <span style="font-size: 16px;height: 36px;line-height: 36px;">可使用的数据: </span>
            <v-chip v-for="(item, i) in selected"
                    :key="i"
                    class="ma-2"
                    color="pink"
                    label
                    small
                    text-color="white"
                    :disabled="disabled"
                    close
                    @click:close="chipClick(i)"
            >
                {{ item }}
            </v-chip>
        </v-col>
        <v-col cols="12" class="pa-0">
            <v-text-field v-model="inputValue"
                          outlined
                          append-icon="mdi-keyboard-return"
                          hide-details
                          @keydown="keyDownEvent"></v-text-field>
        </v-col>

    </v-row>
</template>

<script>

export default {
    name: "YcItems",
    props: {
        value: {
            type: Array,
            default() {
                return []
            }
        },
        disabled: Boolean,
    },
    watch: {
        disabled(val) {
            if (!val) {
                this.selected = []
                this.inputValue = ''
            }
        },
    },
    computed: {
        selected: {
            get(){
                return this.value
            },
            set(val){
                this.$emit('input',val)
            }
        }
    },
    data() {
        return {
            inputValue: ''
        }
    },
    methods: {
        chipClick(index) {
             this.selected.splice(index, 1)
        },
        keyDownEvent(event) {
            if (event.key === 'Enter') {
                this.addItem()
            }
        },
        addItem() {
            let val = this.inputValue.trim()
            if (val) {
                let isHas = false
                for (let selectedItem of this.selected) {
                    if (selectedItem === val) {
                        isHas = true
                        break
                    }
                }
                if (!isHas) {
                    this.selected.push(val)
                }
            }
            this.inputValue = ''
        }
    },
}
</script>

<style scoped>

</style>
