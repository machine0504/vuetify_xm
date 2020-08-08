<template>
    <v-row class="mx-8">
        <v-col cols="12">
            <v-text-field v-model="val"
                          outlined
                          clearable
                          type="number"
                          hide-details></v-text-field>
        </v-col>
    </v-row>
</template>

<script>

export default {
    name: "showMoneyNumberUppercase",
    props: {
        value: String,
        history: {
            type: Array,
            default() {
                return []
            }
        },
        useHistory: Boolean,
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
        items() {
            return this.history
        }
    },
    data() {
        return {}
    },
    methods: {
        listItemClick(item) {
            this.val = item
        },
        keyDownEvent(event) {
            if (event.key === 'Enter') {
                this.addItem()
            }
        },
    }

}
</script>

<style scoped>

</style>
