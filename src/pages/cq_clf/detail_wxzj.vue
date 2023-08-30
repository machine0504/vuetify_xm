<template>
    <div class="page">
        <div  class="page-content-two"  >
            <v-tabs
                ref="bitTabs"
                v-model="tab"
                class="bit-tabs"
                dark
                center-active
                :centered="false"
                :grow="false"
                :prev-icon="undefined"
                :next-icon="undefined"
            >
                <v-tab href="#tab_user" key="tab_user">
                    <span>业务</span>
                </v-tab>
                <v-tab-item :eager='false' value="tab_user" key="tab_user">
                    <v-card  outlined>
                        <v-card-text class="pa-1 pb-3 pt-1">
                            <v-row class="pa-0 ma-0">
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
                                    <bit-input 
                                        auto-grow 
                                        uppercase
                                        :label="'业务名称'"  
                                        v-model="ywmc"
                                      
                                        disabled
                                    ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
                                    <bit-input 
                                        auto-grow 
                                        :label="'业务编号'"  
                                        v-model="ywbh"
                                        disabled
                                    ></bit-input>
                                </v-col>
                            </v-row>
                        </v-card-text>
                    </v-card>
                </v-tab-item>

                <v-tab href="#zijin" key="zijin">
                    <span>维修资金付款信息</span>
                </v-tab>
                <v-tab-item :eager='false' value="zijin" key="zijin">
                    <v-card  outlined>
                        <v-card-text class="pa-1 pb-3 pt-1">
                            <v-row class="pa-0 ma-0">
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
                                    <bit-input 
                                        auto-grow 
                                        uppercase
                                        :label="'收款单位全称'"  
                                    ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
                                    <bit-input 
                                        auto-grow 
                                        uppercase
                                        :label="'上期结余维修资金'"  
                                    ></bit-input>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" >
                                    <bit-input 
                                        auto-grow 
                                        uppercase
                                        :label="'本次拨付金额'"  
                                    ></bit-input>
                                </v-col>
                            </v-row>
                        </v-card-text>
                    </v-card>
                    <v-card style="margin-top: 10px;" outlined>
                        <v-data-table
                            :headers="headers"
                            :items="desserts"
                            sort-by="calories"
                            class="elevation-1"
                            hide-default-footer
                        >
                        <template v-slot:item.actions="{ item }">
                            <v-icon
                                small
                                class="mr-2"
                                @click="editItem(item)"
                            >
                                mdi-pencil
                            </v-icon>
                        </template>
                        </v-data-table>
                    </v-card>
                </v-tab-item>
            </v-tabs>
       
        </div>
        <v-dialog
          v-model="dialog"
          max-width="500px"
        >
          <template v-slot:activator="{ on, attrs }">
            <v-btn
              color="primary"
              dark
              class="mb-2"
              v-bind="attrs"
              v-on="on"
            >
              New Item
            </v-btn>
          </template>
          <v-card>
            <v-card-title>
              <span class="text-h5">维修资金使用</span>
            </v-card-title>

            <v-card-text>
              <v-container>
              
                    <v-text-field
                      v-model="editedItem.name"
                      label="是否选择"
                    ></v-text-field>
                    <v-text-field
                      label="本期使用"
                    ></v-text-field>
          
              </v-container>
            </v-card-text>

            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn color="blue darken-1" text @click="close">Cancel</v-btn>
              <v-btn color="blue darken-1" text @click="save">Save</v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
    </div>
</template>

<script>

export default {
    name:'fwfh_xq',
    data(){
        return{
            ywmc:'维修资金付款',
            tab:null,
            ywbh:'2023082800001',
            headers: [
                {text: '是否选择',value: 'name',},
                { text: '幢号', value: 'calories' },
                { text: '单元', value: 'fat' },
                { text: '所在层', value: 'carbs' },
                { text: '房号', value: 'protein' },
                { text: '上期结余资金', },
                { text: '本期使用', },
                { text: '本期结余', },
                { text: 'Actions', value: 'actions', sortable: false },
            ],
            desserts:[{}],
            editedItem:{},
            editedIndex:0,
            dialog:false,

        }
    },
    methods:{
        editItem (item) {
            this.editedIndex = this.desserts.indexOf(item)
            this.editedItem = Object.assign({}, item)
            this.dialog = true
        },
        close(){  
            this.dialog = false
        },
        save () {
            if (this.editedIndex > -1) {
                Object.assign(this.desserts[this.editedIndex], this.editedItem)
            } else {
                this.desserts.push(this.editedItem)
            }
            this.close()
        },
    }
}
</script>

<style lang="scss" scoped>
.page{
	box-sizing: border-box;
	width: 100%;
	position: fixed;
	z-index: 4;
	top: 60px;
	left: 0;
    height: 100%;
}
.page-content-two{
    box-sizing: border-box;
    padding: 0px;
    height: 100%;
    overflow-y: scroll;
    overflow-x: hidden;
}
</style>