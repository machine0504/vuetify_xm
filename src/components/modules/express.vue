<template>
  <v-container fluid>
    <v-card outlined>
      <!-- <v-card-title style="color:#F0AD4E">EMS快递</v-card-title> -->
      <bit-title title="EMS快递" style="margin-left:16px"></bit-title>
      <v-form>
        <v-container>
          <v-row>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="收件人"></bit-input>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="联系电话"></bit-input>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="收件地址"></bit-input>
            </v-col>
          </v-row>
        </v-container>
      </v-form>
    </v-card>
  </v-container>
</template>
<script>
export default {
  data() {
    return {

    };
  },
};
</script>