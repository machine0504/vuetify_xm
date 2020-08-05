<template>
    <div>
        <content-view v-if="isShowTemplateEdit"
                      :is-edit-mode="true"
                      :template-id="templateId"
                      :htlx="htlx"
                      :htnr="htnr"
                      :input-cfg="inputCfg"></content-view>
        <v-container v-else>

        </v-container>
    </div>
</template>

<script>
import ContentView from './Content'

export default {
    name: "TemplateEdit",
    components: {
        ContentView
    },
    data() {
        return {
            htlx: '',
            templateId: '',
            htnr: '',
            inputCfg: {},
            isShowTemplateEdit: true,
        }
    },
    created() {
        this.htlx = this.$route.query.htlx
        //查询合同模版列表


    }
}
</script>

<style scoped>

</style>
