<template>

    <v-tooltip bottom
               v-if="!!tip">
        <template v-slot:activator="{ on, attrs }">
            <v-btn :icon="!!icon"
                   :text="!icon"
                   :style="isActive ? 'background-color:#BDBDBD': ''"
                   class="pa-0"
                   color="primary"
                   v-bind="attrs"
                   v-on="on"
                   @click="$emit('click')"
                   :disabled="disabled">
                <v-icon color="primary"
                        v-if="!!icon">{{ icon }}
                </v-icon>
                {{ !icon ? text : '' }}
            </v-btn>
        </template>
        <span>{{ tip }}</span>
    </v-tooltip>
    <v-btn v-else
           :icon="!!icon"
           :text="!icon"
           :style="isActive ? 'background-color:#BDBDBD': ''"
           class="pa-0"
           color="primary"
           v-bind="attrs"
           v-on="on"
           @click="$emit('click')"
           :disabled="disabled">
        <v-icon color="primary"
                v-if="!!icon">{{ icon }}
        </v-icon>
        {{ !icon ? text : '' }}
    </v-btn>
</template>

<script>
export default {
    name: "toolbarBtn",
    props: {
        icon: String,
        text: String,
        tip: String,
        disabled: Boolean,
        active: Boolean,
    },
    computed: {
        isActive() {
            return this.active
        }
    }
}
</script>

<style scoped>

</style>
