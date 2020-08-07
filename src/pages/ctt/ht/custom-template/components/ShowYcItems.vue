<template>
    <v-row class="mx-8">
        <v-col cols="12">
            <v-list-item
                v-for="(item, i) in items"
                :key="i"
                dense
                @click="itemClick(item)">
                <v-list-item-icon class="mr-1">
                    <v-icon color="grey"
                            v-if="val !== item">mdi-radiobox-blank
                    </v-icon>
                    <v-icon color="primary"
                            v-else>mdi-radiobox-marked
                    </v-icon>
                </v-list-item-icon>
                <v-list-item-content>
                    <v-list-item-title v-text="item"></v-list-item-title>
                </v-list-item-content>
            </v-list-item>
            <v-list-item
                dense
                @click="inputClick">
                <v-list-item-icon class="mr-1">
                    <v-icon color="grey"
                            v-if="!isInputSelect">mdi-radiobox-blank
                    </v-icon>
                    <v-icon color="primary"
                            v-else>mdi-radiobox-marked
                    </v-icon>
                </v-list-item-icon>
                <v-list-item-content class="py-0">
                    <v-text-field hide-details
                                  class="py-0"
                                  v-model="inputModel"></v-text-field>
                </v-list-item-content>
            </v-list-item>

        </v-col>
    </v-row>
</template>

<script>

export default {
    name: "showYcItems",
    props: {
        value: [String, Number],
        items: {
            type: Array,
            default() {
                return []
            }
        }
    },
    computed: {
        isInputSelect() {
            for (let item of this.items) {
                if (item == this.value) {
                    return false
                }
            }
            return true
        },
        val() {
            return this.value
        }
    },
    watch: {
        inputModel(val) {
            this.$emit('input', val)
        }
    },
    data() {
        return {
            inputModel: ''
        }
    },
    methods: {
        itemClick(val) {
            console.log('itemClick', val)
            this.inputModel = ''
            this.$emit('input', val)
        },
        inputClick() {
            this.$emit('input', this.inputModel)
        }
    }

}
</script>

<style scoped>

</style>
