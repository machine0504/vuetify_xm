<template>
    <v-container>
      <v-row>
        <v-col cols="12">
            <v-form>
                <v-container>
                <v-row>
                    <v-col cols="4" align="center" justify="center" sm="3">
                        <v-card width="60" height="60" color="#ecb620" style="margin-bottom:2px;">
                            <v-icon color="#ffffff" size="60">mdi-castle</v-icon>
                        </v-card>
                        <span>现房买卖并抵押</span>
                    </v-col>

                    <v-col cols="4" align="center" justify="center" sm="3">
                        <v-card width="60" height="60" color="#20c3ec" style="margin-bottom:2px;">
                            <v-icon color="#ffffff" size="60">mdi-bank</v-icon>
                        </v-card>
                        <span>现房买卖</span>
                    </v-col>

                    <v-col cols="4" align="center" justify="center" sm="3">
                        <v-card width="60" height="60" color="#4520ec" style="margin-bottom:2px;">
                            <v-icon color="#ffffff" size="60">mdi-factory</v-icon>
                        </v-card>
                        <span>现房便跟房屋</span>
                    </v-col>

                    <v-col cols="4" align="center" justify="center" sm="3">
                        <v-card width="60" height="60" color="#d42aeb" style="margin-bottom:2px;">
                            <v-icon color="#ffffff" size="60">mdi-office-building</v-icon>
                        </v-card>
                        <span>现房买卖并抵押</span>
                    </v-col>

                    <v-col cols="4" align="center" justify="center" sm="3">
                        <v-card width="60" height="60" color="#eb2a9b" style="margin-bottom:2px;">
                            <v-icon color="#ffffff" size="60">mdi-store</v-icon>
                        </v-card>
                        <span>现房买卖</span>
                    </v-col>

                    <v-col cols="4" align="center" justify="center" sm="3">
                        <v-card width="60" height="60" color="#eb2a34" style="margin-bottom:2px;">
                            <v-icon color="#ffffff" size="60">mdi-warehouse</v-icon>
                        </v-card>
                        <span>现房便跟房屋</span>
                    </v-col>

                    <v-col cols="4" align="center" justify="center" sm="3">
                        <v-card width="60" height="60" color="#f06e23" style="margin-bottom:2px;">
                            <v-icon color="#ffffff" size="60">mdi-water-well</v-icon>
                        </v-card>
                        <span>现房买卖并抵押</span>
                    </v-col>

                    <v-col cols="4" align="center" justify="center" sm="3">
                        <v-card width="60" height="60" color="#23c0f0" style="margin-bottom:2px;">
                            <v-icon color="#ffffff" size="60">mdi-wardrobe-outline</v-icon>
                        </v-card>
                        <span>现房买卖</span>
                    </v-col>

                    <v-col cols="4" align="center" justify="center" sm="3">
                        <v-card width="60" height="60" color="#8623d6" style="margin-bottom:2px;">
                            <v-icon color="#ffffff" size="60">mdi-view-grid-plus</v-icon>
                        </v-card>
                        <span>更多</span>
                    </v-col>
                </v-row>
                </v-container>
            </v-form>
        </v-col>
      </v-row>


    <v-dialog v-model="dialog" fullscreen hide-overlay transition="dialog-bottom-transition">
      <template v-slot:activator="{ on }">
        <v-btn color="primary" dark v-on="on">Open Dialog</v-btn>
      </template>
      <v-card>
        <v-toolbar dark color="primary">
          <v-btn icon dark @click="dialog = false">
            <v-icon>mdi-close</v-icon>
          </v-btn>
          <v-toolbar-title>更多</v-toolbar-title>
          <v-spacer></v-spacer>
          <v-toolbar-items>
            <v-btn dark text @click="dialog = false">确定</v-btn>
          </v-toolbar-items>
        </v-toolbar>
        <v-list three-line subheader>
          <v-subheader>我的业务类型</v-subheader>
          <v-list-item>
          <v-row cols="11">
                <v-chip
                v-if="chip4"
                class="ma-2"
                close
                color="orange"
                label
                outlined
                @click:close="chip4 = false"
                >
                11222
                </v-chip>

                <v-chip
                v-if="chip4"
                class="ma-2"
                close
                color="orange"
                label
                outlined
                @click:close="chip4 = false"
                >
                11333
                </v-chip>

                <v-chip
                v-if="chip4"
                class="ma-2"
                close
                color="orange"
                label
                outlined
                @click:close="chip4 = false"
                >
                11444
                </v-chip>

                <v-chip
                v-if="chip4"
                class="ma-2"
                close
                color="orange"
                label
                outlined
                @click:close="chip4 = false"
                >
                111555511
                </v-chip>


          </v-row>

          </v-list-item>


        </v-list>

        <v-divider></v-divider>

        <v-list three-line subheader>
          <v-subheader>全部</v-subheader>
          <v-list-item>
          <v-row cols="11">
                <v-chip
                v-if="chip4"
                class="ma-2"
                close
                color="green"
                label
                outlined
                @click:close="chip4 = false"
                >
                11222
                </v-chip>

                <v-chip
                v-if="chip4"
                class="ma-2"
                close
                color="green"
                label
                outlined
                @click:close="chip4 = false"
                >
                11333
                </v-chip>

                <v-chip
                v-if="chip4"
                class="ma-2"
                close
                color="green"
                label
                outlined
                @click:close="chip4 = false"
                >
                11444
                </v-chip>

                <v-chip
                v-if="chip5"
                class="ma-2"
                color="green"
                label
                outlined
                @click="chip5 = false"
                >
                aaaaa
                </v-chip>


          </v-row>

          </v-list-item>
        </v-list>
      </v-card>
    </v-dialog>
    </v-container>
</template>
<script>

export default {
    data(){
        return{
            typeArray:[
                {
                    name:'现房买卖并抵押',
                    show: true,
                },
                {
                    name:'现房买卖并抵押',
                    show: true,
                },
                {
                    name:'现房买卖并抵押',
                    show: true,
                },
                {
                    name:'现房买卖并抵押',
                    show: true,
                },
                {
                    name:'现房买卖并抵押',
                    show: true,
                },
                {
                    name:'现房买卖并抵押',
                    show: true,
                },
                {
                    name:'现房买卖并抵押',
                    show: true,
                },
                {
                    name:'现房买卖并抵押',
                    show: true,
                }
            ],
            chip5: true,
            chip4: true,
            dialog: false,
            notifications: false,
            sound: true,
            widgets: false,
        }
    },
    methods:{

    }
}
</script>
<style scoped>
    .aaa{
        color: #8623d6;
    }
</style>