<template>
	<v-menu
		v-model="menu"
		:close-on-content-click="false"
		:nudge-right="40"
		transition="scale-transition"
		offset-y
		min-width="290px"
	>
		<template v-slot:activator="{ on, attrs }">
			<v-text-field
				outlined
				v-model="val"
				:label="label"
				color="#9575cd"
				readonly
				v-bind="attrs"
				v-on="on"
				dense
			></v-text-field>
		</template>
		<v-date-picker v-model="val" @input="menu = false"></v-date-picker>
	</v-menu>
</template>

<script>
    export default {
        name: "DatePicker",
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

