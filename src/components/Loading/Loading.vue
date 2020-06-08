<template>
    <v-overlay :value="active" absolute>
        <v-progress-circular indeterminate size="64"></v-progress-circular>
    </v-overlay>
</template>

<script>
    export default {
        name: "Loading",
        props: {
            active: Boolean
        }
    }
</script>

<style scoped>

</style>
