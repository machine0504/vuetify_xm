<template>
    <div style="display: inline-block;width: 120px" >
        <v-menu
                v-model="menu"
                :close-on-content-click="false"
                transition="scale-transition"
                offset-y
        >
            <template v-slot:activator="{ on, attrs }">
                <v-text-field
                        v-model="val"
                        :label="label"
                        readonly
                        v-bind="attrs"
                        v-on="on"
                ></v-text-field>
            </template>
            <v-date-picker v-model="val" @input="menu = false"></v-date-picker>
        </v-menu>
    </div>
</template>

<script>
    export default {
        name: "HtDatePicker",
        props: {
            value: String,
            label: String,
            disabled: Boolean,
            future: Boolean,
            month: Boolean
        },
        model: {
            prop: 'value',
            event: 'input'
        },
        data() {
            return {
                menu: false
            }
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
            type() {
                if (this.month) {
                    return 'month'
                }
                return 'date'
            }
        }
    }
</script>

<style scoped>
</style>
