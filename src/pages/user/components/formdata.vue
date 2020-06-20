<template>
  <v-dialog v-model="forms" persistent max-width="800px">
    <v-card>
      <v-card-title>
        <span class="headline">单位信息修改</span>
      </v-card-title>
      <v-card-text>
        <v-container>
          <v-row>
            <v-col cols="12" sm="6">
              <v-text-field
                label="单位名称"
                disabled
                dense
                prepend-icon="mdi-account-outline"
                :value="dwqch"
              ></v-text-field>
            </v-col>
            <v-col cols="12" sm="6">
              <v-text-field
                label="统一社会信用代码"
                disabled
                dense
                prepend-icon="mdi-account-outline"
                :value="zjhm"
              ></v-text-field>
            </v-col>
            <v-col cols="12" sm="6">
              <v-text-field
                label="联系电话"
                dense
                prepend-icon="mdi-account-outline"
                value="18483671490"
              ></v-text-field>
            </v-col>
            <v-col cols="12" sm="6">
              <v-text-field
                label="联系地址"
                dense
                prepend-icon="mdi-account-outline"
                value="西安市火炬路119号"
              ></v-text-field>
            </v-col>
          </v-row>
        </v-container>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="blue darken-1" text @click="close">关闭</v-btn>
        <v-btn color="blue darken-1" text>保存</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
<script>
export default {
  data() {
    return {};
  },
  props: {
    forms: Boolean,
    dwqch:String,
    zjhm:String
  },
  methods: {
    close() {
      this.$emit("close");
    }
  }
};
</script>