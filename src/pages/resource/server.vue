<template>
  <v-container fluid>
    <v-card outlined>
      <v-card-text>
        <p class="display-1 text--primary">统一服务器管理</p>
        <v-row>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field prepend-icon="mdi-domain" label="序号" color="#9575cd"></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field
              prepend-icon="mdi-badge-account-horizontal-outline"
              label="类别"
              color="#9575cd"
            ></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field prepend-icon="mdi-book-open-page-variant" label="名称" color="#9575cd"></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field prepend-icon="mdi-map-marker" label="编码" color="#9575cd"></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-select
              prepend-icon="mdi-map-marker"
              item-text="dickey"
              item-value="dicvalue"
              :items="$ctt_computed_lxs(lxObj)"
              v-model="lxObj.lxs"
              label="行政区划-省"
              clearable
            ></v-select>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-select
              prepend-icon="mdi-map-marker"
              item-text="dickey"
              item-value="dicvalue"
              :items="$ctt_computed_lxshi(lxObj)"
              v-model="lxObj.lxshi"
              label="行政区划-市"
              clearable
            ></v-select>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-select
              prepend-icon="mdi-map-marker"
              item-text="dickey"
              item-value="dicvalue"
              :items="$ctt_computed_lxqx(lxObj)"
              v-model="lxObj.lxqx"
              label="行政区划-区县"
              clearable
            ></v-select>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field prepend-icon="mdi-clipboard-list-outline" label="IP" color="#9575cd"></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field prepend-icon="mdi-account" label="别名" color="#9575cd"></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field prepend-icon="mdi-book-open-outline" label="单位序号" color="#9575cd"></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field prepend-icon="mdi-smart-card-outline" label="个人序号" color="#9575cd"></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <bit-date auto-grow date label="服务器生效时间"></bit-date>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <bit-date auto-grow date label="服务器失效时间"></bit-date>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field prepend-icon="mdi-cellphone-iphone" label="被注销记录序号" color="#9575cd"></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field prepend-icon="mdi-cellphone-iphone" label="注销记录号" color="#9575cd"></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field prepend-icon="mdi-cellphone-iphone" label="说明" color="#9575cd"></v-text-field>
          </v-col>
        </v-row>
      </v-card-text>
      <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="error">添加</v-btn>
          <v-btn color="success">保存</v-btn>
      </v-card-actions>
    </v-card>
  </v-container>
</template>
<script>
export default {
    data(){
        return{
            lxObj:{
                lxs:'',
                lxshi:'',
                lxqx:''
            }
        }
    }
};
</script>