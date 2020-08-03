<template>
    <v-row class="mx-8">
        <v-col cols="12">
            <v-radio-group v-model="selected">
                <v-radio v-for="(item, index) in items"
                         :key="index"
                         :value="item"
                         :label="item">
                </v-radio>
            </v-radio-group>
        </v-col>
    </v-row>
</template>

<script>

export default {
    name: "showYcItmes",
    props: {
        value: String,
        items: {
            type: Array,
            default() {
                return []
            }
        }
    },
    computed: {
        selected: {
            get() {
                return this.value
            },
            set(val) {
                this.$emit('input', val)
            }
        }
    },
    data() {
        return {}
    },

}
</script>

<style scoped>

</style>
