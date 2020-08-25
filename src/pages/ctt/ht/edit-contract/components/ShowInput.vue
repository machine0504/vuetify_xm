<template>
    <v-row class="mx-8">
        <v-col cols="12">
            <v-textarea v-model="val"
                        outlined
                        auto-grow
                        single-line
                        clearable
                        @click:clear="$emit('input','')"
                        hide-details></v-textarea>
            <div class="my-2"
                 v-if="useHistory">历史数据：
            </div>
            <v-list v-show="useHistory && items.length "
                    style="max-height: 170px;overflow:auto; border: solid 1px rgba(0,0,0,0.2)">
                <v-list-item
                    v-for="(item, i) in items"
                    :key="i"
                    dense
                    @click="listItemClick(item)"
                >
                    <v-list-item-icon class="mr-1">
                        <v-icon color="green">mdi-bookmark</v-icon>
                    </v-list-item-icon>
                    <v-list-item-content>
                        <v-list-item-title v-text="item"></v-list-item-title>
                    </v-list-item-content>
                </v-list-item>

            </v-list>
        </v-col>
    </v-row>
</template>

<script>

export default {
    name: "showInput",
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
        items(){
            if(this.val){
                return this.history.filter( item => item.indexOf(this.value) !== -1)
            }
            return this.history
        },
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
