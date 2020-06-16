<template>
    <v-text-field
            v-model="val"
            single-line
            :label="label"
            dense
            hide-details
            :disabled="disabled"
            style="display: inline-block"
            :style="{width: width + 'px'}"
            :class="noMargin ? '' : 'ml-1 mr-1'"
    ></v-text-field>
</template>

<script>
    export default {
        name: "HInput",
        props: {
            value: String,
            label: String,
            noMargin:Boolean,
            disabled: Boolean,
            sizeSsm :Boolean,
            sizeSm :Boolean,
            sizeMd: Boolean,
            sizeLg: Boolean,
            sizeXl: Boolean,
            size:Number
        },
        model: {
            prop: 'value',
            event: 'input'
        },
        data(){
          return {
              ssm: 30,
              sm: 80,
              md: 150,
              lg: 260,
              xl: 320,
              default: 200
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
            width() {
                if(this.size){
                    return this.size
                }
                if(this.sizeSsm){
                    return this.ssm
                }
                if(this.sizeSm){
                    return this.sm
                }
                if(this.sizeMd){
                    return this.md
                }
                if(this.sizeLg){
                    return this.lg
                }
                if(this.sizeXl){
                    return this.xl
                }
                return this.default

            }
        }
    }
</script>

<style scoped>
    .v-text-field{
        margin-top: 0;
    }
</style>
