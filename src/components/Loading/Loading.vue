<template>
	<div @touchmove.prevent>
		<v-overlay :value="active" class="bit-loading" absolute>
		    <v-progress-circular indeterminate size="50"></v-progress-circular>
		</v-overlay>
	</div>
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
