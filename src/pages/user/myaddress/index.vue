<template>
  <v-container>
    <v-row>
      <v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
        <v-text-field label="收件人" color="#9575cd"></v-text-field>
      </v-col>
      <v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
        <v-text-field
          label="手机号码"
          type="number"
          color="#9575cd"
        ></v-text-field>
      </v-col>
      <v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
        <v-text-field
          label="省市区"
          color="#9575cd"
          append-icon="mdi-file-find"
        ></v-text-field>
      </v-col>
      <v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
        <v-text-field
          label="乡镇/街道"
          color="#9575cd"
          append-icon="mdi-file-find"
        ></v-text-field>
      </v-col>
      <v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
        <v-text-field
          label="详细地址"
          color="#9575cd"
        ></v-text-field>
      </v-col>
    </v-row>
  </v-container>
</template>
<script>
export default {

};
</script>