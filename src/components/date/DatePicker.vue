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
				class="bit-input-com bit-date-com"
				hide-details="auto"
				append-icon="mdi-calendar-month"
				:rules="rules"
				:disabled="disabled"
				v-model="val"
				:prefix="label?label+' ':''"
				color="#9575cd"
				readonly
				v-bind="attrs"
				v-on="on"
				:placeholder="placeholder"
				:dense="dense"
			></v-text-field>
		</template>
		<v-date-picker
			class="bit-date-picker"
			v-model="val" 
			:first-day-of-week="0"
			locale="zh-cn" 
			:day-format="val => {return val.split('-')[2]}"
			@input="menu = false"
		></v-date-picker>
	</v-menu>
</template>

<script>
    export default {
        name: "DatePicker",
        props: {
			rules: {
				type: Array,
				default: function() {
					return [];
				}
			},
			label: {
				type: String,
				default: ''
			},
			value: {
				default: ''
			},
			placeholder: {
				type: String,
				default: ''
			},
			disabled: {
				type: Boolean,
				default: false
			},
			dense:{
				type: Boolean,
				default: false
			}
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

