<template>
    <div style="display: inline-block;width: 150px"
         :class="accent ? 'light-green lighten-4':''">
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
                        prepend-icon="mdi-calendar"
                        v-on="on"
                        single-line
                        hide-details
                        :disabled="disabled"
                        dense
                ></v-text-field>
            </template>
            <v-date-picker locale="zh-cn"
                           v-model="val"
                           @input="menu = false">
            </v-date-picker>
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
            month: Boolean,
            accent: Boolean,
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

