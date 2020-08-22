<template>
    <v-tooltip bottom>
        <template v-slot:activator="{ on, attrs }">
            <v-btn icon
                   :style="isActive ? 'background-color:#BDBDBD': ''"
                   v-bind="attrs"
                   v-on="on"
                   @click="$emit('click')"
                   :disabled="disabled">
                <v-icon color="primary">{{icon}}</v-icon>
            </v-btn>
        </template>
        <span>{{tip}}</span>
    </v-tooltip>

</template>

<script>
export default {
    name: "toolbarBtn",
    props:{
        icon:String,
        tip:String,
        disabled:Boolean,
        active:Boolean,
    },
    computed:{
        isActive(){
            return this.active
        }
    }
}
</script>

<style scoped>

</style>
